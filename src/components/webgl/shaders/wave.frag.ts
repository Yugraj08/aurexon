export const WAVE_FRAGMENT_SHADER = /* glsl */ `
precision highp float;

varying vec2 v_uv;

uniform float u_time;
uniform vec2 u_mouse;
uniform vec2 u_resolution;
uniform vec3 u_color_base;
uniform vec3 u_color_fold;
uniform vec3 u_color_primary;
uniform vec3 u_color_accent;
uniform vec3 u_color_starlight;
uniform float u_intensity;

vec3 mod289(vec3 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec2 mod289(vec2 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec3 permute(vec3 x) {
  return mod289(((x * 34.0) + 1.0) * x);
}

float snoise(vec2 v) {
  const vec4 C = vec4(
    0.211324865405187,
    0.366025403784439,
    -0.577350269189626,
    0.024390243902439
  );
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;

  i = mod289(i);
  vec3 p = permute(
    permute(i.y + vec3(0.0, i1.y, 1.0)) +
    i.x + vec3(0.0, i1.x, 1.0)
  );

  vec3 m = max(
    0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)),
    0.0
  );
  m = m * m;
  m = m * m;

  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;

  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);

  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  mat2 rotation = mat2(0.8, 0.6, -0.6, 0.8);

  for (int i = 0; i < 4; i++) {
    value += amplitude * snoise(p);
    p = rotation * p * 2.02;
    amplitude *= 0.5;
  }
  return value;
}

float randomGrain(vec2 coords) {
  return fract(sin(dot(coords, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
  vec2 resolution = max(u_resolution, vec2(1.0));
  float aspect = resolution.x / resolution.y;

  vec2 uv = v_uv;
  vec2 centered = (uv - 0.5) * vec2(aspect, 1.0);
  vec2 mouseCentered = (u_mouse - 0.5) * vec2(aspect, 1.0);

  float mouseDist = length(centered - mouseCentered);
  float mouseInfluence = exp(-mouseDist * 2.3) * u_intensity;

  float t = u_time * 0.14;
  vec2 warp = vec2(
    fbm(centered * 1.35 + vec2(t, -t * 0.65)),
    fbm(centered * 1.35 + vec2(-t * 0.55, t * 0.85) + 4.2)
  );

  // Diagonal silk-fold orientation mirroring the orbital swoosh geometry
  vec2 cursorVector = normalize(centered - mouseCentered + vec2(0.0001));
  vec2 fieldCoord = centered * 1.55 + warp * 0.82 + cursorVector * mouseInfluence * 0.18;

  float silkFold = fbm(fieldCoord + vec2(t * 0.48, -t * 0.32));
  float secondaryRibbon = fbm(fieldCoord * 1.85 - warp * 0.58 + vec2(-t * 0.35, t * 0.45));

  float foldDensity = smoothstep(-0.35, 0.72, silkFold * 0.65 + secondaryRibbon * 0.35);
  float causticFilament = pow(1.0 - abs(silkFold - secondaryRibbon), 5.0);
  float specularGlint = pow(causticFilament, 2.2);

  vec3 color = mix(u_color_base, u_color_fold, foldDensity * 0.92);
  color += u_color_accent * causticFilament * (0.24 + mouseInfluence * 0.22);
  color += u_color_primary * causticFilament * (0.14 + mouseInfluence * 0.24);
  color += u_color_starlight * specularGlint * (0.09 + mouseInfluence * 0.16);
  color += u_color_primary * mouseInfluence * 0.08;

  // Radial obsidian vignette preserving crisp typography contrast
  float vignette = smoothstep(1.32, 0.2, length((uv - 0.5) * vec2(aspect * 0.82, 1.0)));
  color = mix(u_color_base, color, vignette);

  // Subtle film grain dither prevents 8-bit banding across dark silk gradients
  float grain = (randomGrain(gl_FragCoord.xy + fract(u_time)) - 0.5) * 0.016;
  color = clamp(color + grain, 0.0, 1.0);

  gl_FragColor = vec4(color, 1.0);
}
`;
