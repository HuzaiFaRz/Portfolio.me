uniform vec3 uGlowColor;
uniform float uIntensity;

void main() {
  vec3 color = uGlowColor * uIntensity;

  gl_FragColor = vec4(color, 1.0);
}
