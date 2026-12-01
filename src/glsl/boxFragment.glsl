varying vec2 vUv;

uniform vec3 uGlowColor;
uniform float uIntensity;
uniform float uTime;

void main() {

  // Distance from rectangle edges
  vec2 uv = vUv * 2.0 - 1.0;

  float edgeX = abs(uv.x);
  float edgeY = abs(uv.y);

  float boxShape = max(edgeX, edgeY);

  // Glow outside rectangular boundary
  float glow = exp(-max(boxShape - 0.85, 0.0) * 8.0);

  // Smooth fade
  glow *= smoothstep(1.0, 0.85, boxShape);

  gl_FragColor = vec4(
      uGlowColor * uIntensity,
      glow * uIntensity
    );
}
