export interface WebGLResources {
  program: WebGLProgram;
  vertexShader: WebGLShader;
  fragmentShader: WebGLShader;
  positionBuffer: WebGLBuffer;
}

export function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) {
    throw new Error('Unable to allocate WebGLShader instance.');
  }

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader) ?? 'Unknown shader compile error';
    gl.deleteShader(shader);
    throw new Error(`WebGL shader compilation failed: ${log}`);
  }

  return shader;
}

export function createShaderPipeline(
  gl: WebGLRenderingContext,
  vertexSource: string,
  fragmentSource: string,
): WebGLResources {
  const vertexShader = compileShader(gl, gl.VERTEX_SHADER, vertexSource);
  const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource);

  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    throw new Error('Unable to allocate WebGLProgram.');
  }

  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(program) ?? 'Unknown program link error';
    gl.deleteProgram(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    throw new Error(`WebGL program link failed: ${log}`);
  }

  const positionBuffer = gl.createBuffer();
  if (!positionBuffer) {
    gl.deleteProgram(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    throw new Error('Unable to allocate screen-space vertex buffer.');
  }

  gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
  const quadVertices = new Float32Array([
    -1, -1,
     1, -1,
    -1,  1,
    -1,  1,
     1, -1,
     1,  1,
  ]);
  gl.bufferData(gl.ARRAY_BUFFER, quadVertices, gl.STATIC_DRAW);

  const positionLocation = gl.getAttribLocation(program, 'a_position');
  gl.enableVertexAttribArray(positionLocation);
  gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

  return {
    program,
    vertexShader,
    fragmentShader,
    positionBuffer,
  };
}

export function disposeWebGLResources(
  gl: WebGLRenderingContext,
  resources: WebGLResources | null,
): void {
  if (!resources) return;
  gl.bindBuffer(gl.ARRAY_BUFFER, null);
  gl.deleteBuffer(resources.positionBuffer);
  gl.detachShader(resources.program, resources.vertexShader);
  gl.detachShader(resources.program, resources.fragmentShader);
  gl.deleteShader(resources.vertexShader);
  gl.deleteShader(resources.fragmentShader);
  gl.deleteProgram(resources.program);
}
