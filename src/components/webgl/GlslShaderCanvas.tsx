import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { WAVE_FRAGMENT_SHADER } from './shaders/wave.frag';
import { WAVE_VERTEX_SHADER } from './shaders/wave.vert';
import {
  createShaderPipeline,
  disposeWebGLResources,
  type WebGLResources,
} from './webglUtils';

interface GlslShaderCanvasProps {
  className?: string;
  intensity?: number;
}

interface UniformLocations {
  time: WebGLUniformLocation | null;
  mouse: WebGLUniformLocation | null;
  resolution: WebGLUniformLocation | null;
}

// Normalized RGB values matching #050506, #0E0C0A, #E5C39C, #B8895A, #FFF8EE
const COLOR_BASE: [number, number, number] = [0.020, 0.020, 0.024];
const COLOR_FOLD: [number, number, number] = [0.055, 0.047, 0.039];
const COLOR_PRIMARY: [number, number, number] = [0.898, 0.765, 0.612];
const COLOR_ACCENT: [number, number, number] = [0.722, 0.537, 0.353];
const COLOR_STARLIGHT: [number, number, number] = [1.000, 0.973, 0.933];

export function GlslShaderCanvas({
  className = '',
  intensity = 1.0,
}: GlslShaderCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();
  const [webglUnsupported, setWebglUnsupported] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      powerPreference: 'high-performance',
    });

    if (!gl) {
      setWebglUnsupported(true);
      return;
    }

    let resources: WebGLResources | null = null;
    let uniforms: UniformLocations = { time: null, mouse: null, resolution: null };
    let rafId = 0;
    let isContextLost = false;

    const targetMouse = { x: 0.62, y: 0.52 };
    const currentMouse = { x: 0.62, y: 0.52 };
    const startTime = performance.now();

    const initPipeline = () => {
      try {
        resources = createShaderPipeline(gl, WAVE_VERTEX_SHADER, WAVE_FRAGMENT_SHADER);
        gl.useProgram(resources.program);

        gl.uniform3fv(gl.getUniformLocation(resources.program, 'u_color_base'), COLOR_BASE);
        gl.uniform3fv(gl.getUniformLocation(resources.program, 'u_color_fold'), COLOR_FOLD);
        gl.uniform3fv(gl.getUniformLocation(resources.program, 'u_color_primary'), COLOR_PRIMARY);
        gl.uniform3fv(gl.getUniformLocation(resources.program, 'u_color_accent'), COLOR_ACCENT);
        gl.uniform3fv(gl.getUniformLocation(resources.program, 'u_color_starlight'), COLOR_STARLIGHT);
        gl.uniform1f(gl.getUniformLocation(resources.program, 'u_intensity'), intensity);

        uniforms = {
          time: gl.getUniformLocation(resources.program, 'u_time'),
          mouse: gl.getUniformLocation(resources.program, 'u_mouse'),
          resolution: gl.getUniformLocation(resources.program, 'u_resolution'),
        };
      } catch {
        setWebglUnsupported(true);
      }
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
    };

    const renderFrame = (timestamp: number) => {
      if (isContextLost || !resources) return;

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;

      const elapsedSeconds = (timestamp - startTime) * 0.001;

      gl.useProgram(resources.program);
      gl.uniform1f(uniforms.time, reducedMotion ? 1.8 : elapsedSeconds);
      gl.uniform2f(uniforms.mouse, currentMouse.x, currentMouse.y);
      gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const normX = (event.clientX - rect.left) / rect.width;
      const normY = 1.0 - (event.clientY - rect.top) / rect.height;

      targetMouse.x = Math.min(1, Math.max(0, normX));
      targetMouse.y = Math.min(1, Math.max(0, normY));
    };

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      isContextLost = true;
      window.cancelAnimationFrame(rafId);
    };

    const handleContextRestored = () => {
      isContextLost = false;
      initPipeline();
      resizeCanvas();
      renderFrame(performance.now());
    };

    initPipeline();
    resizeCanvas();
    renderFrame(performance.now());

    window.addEventListener('resize', resizeCanvas, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);
      disposeWebGLResources(gl, resources);
      resources = null;
    };
  }, [intensity, reducedMotion]);

  if (webglUnsupported) {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_62%_35%,rgba(229,195,156,0.14),transparent_60%),linear-gradient(180deg,#050506_0%,#0E0C0A_100%)] ${className}`}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
