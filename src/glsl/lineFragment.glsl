varying vec2 vUv;
varying float vNoise;

uniform float uTime;

void main() {
  vec2 grid = fract(vUv * 100.0);

  float lineX = step(0.96, grid.x);
  float lineY = step(0.96, grid.y);

  float lines = max(lineX, lineY);

  vec3 color = vec3(0.131, 0., 0.);

  gl_FragColor = vec4(color, lines);
}
