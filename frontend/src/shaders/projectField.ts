export const projectFieldVertexShader = /* glsl */ `
  precision mediump float;

  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export const projectFieldFragmentShader = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uHover;
  uniform float uVariant; // 0.0 = regression ridge, 1.0 = api lattice, 2.0 = normal density
  uniform vec3 uSurfaceColor;
  uniform vec3 uLineColor;
  uniform vec3 uAccentColor;

  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    vec2 p = (uv - 0.5) * vec2(2.6, 1.4);
    vec2 m = (uMouse - 0.5) * vec2(2.6, 1.4);

    float mouseDist = length(p - m);
    float pointerPulse = exp(-mouseDist * mouseDist * 3.2) * uHover;

    float field = 0.0;
    float highlight = 0.0;

    if (uVariant < 0.5) {
      // FireWatch: Ridge thermal contour lines
      float f = sin(p.x * 2.4 + uTime * 0.45) * cos(p.y * 2.1 - uTime * 0.35);
      f += exp(-dot(p - vec2(0.35, 0.05), p - vec2(0.35, 0.05)) * 1.4) * 0.85;
      f += pointerPulse * 0.55;
      float band = fract(f * 4.2);
      field = 1.0 - smoothstep(0.0, 0.08, min(band, 1.0 - band));
      highlight = smoothstep(0.3, 1.1, f) * 0.65 + pointerPulse * 0.55;
    } else if (uVariant < 1.5) {
      // Stockroom: FastAPI request/throughput coordinate lattice
      vec2 grid = fract(uv * vec2(14.0, 6.0));
      float gx = 1.0 - smoothstep(0.0, 0.06, min(grid.x, 1.0 - grid.x));
      float gy = 1.0 - smoothstep(0.0, 0.09, min(grid.y, 1.0 - grid.y));
      float pulse = sin(uv.x * 10.0 - uTime * 2.2) * 0.5 + 0.5;
      field = max(gx, gy) * (0.45 + 0.45 * pulse);
      highlight = pointerPulse * 0.8 + pow(pulse, 4.0) * gx * 0.65;
    } else {
      // Student Performance: Multivariate normal density rings
      float d1 = length(p - vec2(-0.35, 0.08));
      float d2 = length(p - vec2(0.45, -0.1));
      float density = exp(-d1 * d1 * 1.6) + 0.75 * exp(-d2 * d2 * 1.9) + pointerPulse * 0.45;
      float rings = fract(density * 5.0 - uTime * 0.16);
      field = 1.0 - smoothstep(0.0, 0.085, min(rings, 1.0 - rings));
      highlight = smoothstep(0.35, 1.15, density) * 0.6 + pointerPulse * 0.55;
    }

    vec3 lineMix = mix(uLineColor, uAccentColor, clamp(highlight, 0.0, 1.0));
    float mask = smoothstep(0.0, 0.15, uv.x) * (1.0 - smoothstep(0.85, 1.0, uv.x));
    vec3 color = mix(uSurfaceColor, lineMix, clamp(field * (0.55 + uHover * 0.45) * mask, 0.0, 1.0));

    gl_FragColor = vec4(color, 1.0);
  }
`;

