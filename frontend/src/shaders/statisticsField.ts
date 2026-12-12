export const densityCurveVertexShader = /* glsl */ `
  precision highp float;

  attribute float aCurveIndex;
  attribute float aMu;
  attribute float aSigma;

  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uHover;
  uniform float uScroll;

  varying float vDensity;
  varying float vDepth;
  varying float vFocus;
  varying float vEdgeFade;

  void main() {
    vec3 pos = position;

    // Gentle, calm breathing of mean & spread over time (model convergence drift)
    float mu = aMu + sin(uTime * 0.28 + aCurveIndex * 3.14159) * 0.22;
    float sigma = max(0.45, aSigma + cos(uTime * 0.22 + aCurveIndex * 2.4) * 0.08);

    // Interactive cursor acts as an interactive conditioning observation (mu_mouse)
    float mouseX = uMouse.x * 4.2;
    float mouseZ = -uMouse.y * 2.2;
    float sliceProximity = exp(-pow((pos.z - mouseZ) * 0.9, 2.0)) * uHover;

    // Conditioned distribution shifts gently toward cursor & sharpens variance
    mu = mix(mu, mouseX, sliceProximity * 0.42);
    sigma = mix(sigma, max(0.48, sigma * 0.72), sliceProximity * 0.65);

    float zScore = (pos.x - mu) / sigma;
    float bell = exp(-0.5 * zScore * zScore);
    float amplitude = mix(0.75, 1.55, aCurveIndex) + sliceProximity * 0.35;

    pos.y += (bell / (sigma * 0.78)) * amplitude * 0.52;
    pos.y -= uScroll * 0.45;

    vDensity = bell;
    vDepth = aCurveIndex;
    vFocus = sliceProximity * bell;
    vEdgeFade = 1.0 - smoothstep(4.2, 6.4, abs(pos.x));

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

export const densityCurveFragmentShader = /* glsl */ `
  precision highp float;

  uniform vec3 uBaseColor;
  uniform vec3 uAccentColor;
  uniform float uTheme;
  uniform float uOpacity;

  varying float vDensity;
  varying float vDepth;
  varying float vFocus;
  varying float vEdgeFade;

  void main() {
    if (vEdgeFade <= 0.005) discard;

    float crest = smoothstep(0.58, 0.98, vDensity);
    float accentMix = clamp(crest * (0.45 + vDepth * 0.45) + vFocus * 0.8, 0.0, 1.0);

    vec3 color = mix(uBaseColor, uAccentColor, accentMix);

    float depthAlpha = mix(0.14, 0.56, vDepth);
    float tailAlpha = mix(0.22, 1.0, vDensity);
    float themeBoost = mix(1.0, 1.25, uTheme);
    float alpha = depthAlpha * tailAlpha * vEdgeFade * uOpacity * themeBoost;
    alpha += vFocus * 0.28 * vEdgeFade * uOpacity;

    gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.85));
  }
`;

export const regressionPointsVertexShader = /* glsl */ `
  precision highp float;

  attribute float aResidual;
  attribute float aPhase;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uMouse;
  uniform float uHover;
  uniform float uScroll;

  varying float vAlpha;
  varying float vInlier;

  void main() {
    vec3 pos = position;

    // Subtle stochastic sampling drift
    pos.y += sin(uTime * 0.6 + aPhase) * 0.05 - uScroll * 0.35;
    pos.x += cos(uTime * 0.4 + aPhase * 1.3) * 0.03;

    vec2 mouseWorld = vec2(uMouse.x * 4.5, uMouse.y * 2.2);
    float dist = length(pos.xy - mouseWorld);
    float proximity = exp(-dist * dist * 0.45) * uHover;
    pos.y += proximity * 0.22;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float size = (mix(2.2, 3.8, 1.0 - aResidual) + proximity * 2.4) * uPixelRatio;
    gl_PointSize = clamp(size * (6.2 / max(-mvPosition.z, 1.0)), 1.2, 12.0);
    gl_Position = projectionMatrix * mvPosition;

    float edge = 1.0 - smoothstep(4.2, 6.2, abs(pos.x));
    vAlpha = edge * (0.25 + (1.0 - aResidual) * 0.42 + proximity * 0.35);
    vInlier = clamp((1.0 - aResidual) * 0.85 + proximity * 0.7, 0.0, 1.0);
  }
`;

export const regressionPointsFragmentShader = /* glsl */ `
  precision highp float;

  uniform vec3 uBaseColor;
  uniform vec3 uAccentColor;
  uniform float uOpacity;

  varying float vAlpha;
  varying float vInlier;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float disc = 1.0 - smoothstep(0.22, 0.5, d);
    vec3 color = mix(uBaseColor, uAccentColor, vInlier);
    gl_FragColor = vec4(color, disc * vAlpha * uOpacity);
  }
`;

