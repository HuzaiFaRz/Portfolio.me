uniform vec3 uGlowColor;
uniform float uIntensity;

varying vec2 vUv;

void main() {
  vec2 uv = vUv * 2.0 - 1.0;

  float dist = length(uv);

  float alpha = exp(-dist * .0);

  vec3 color = uGlowColor * uIntensity;

  gl_FragColor = vec4(color, alpha);
}
