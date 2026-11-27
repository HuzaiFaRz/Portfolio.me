varying vec2 vUv;
uniform float uTime;
uniform sampler2D uTexture;
varying float vNoise;

uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;

float random(in vec2 st) {
  return fract(sin(dot(st.xy,
        vec2(12.9898, 78.233))) *
      43758.5453123);
}

// Based on Morgan McGuire @morgan3d
// https://www.shadertoy.com/view/4dS3Wd
float noise(in vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);

  // Four corners in 2D of a tile
  float a = random(i);
  float b = random(i + vec2(1.0, 0.0));
  float c = random(i + vec2(0.0, 1.0));
  float d = random(i + vec2(1.0, 1.0));

  vec2 u = f * f * (3.0 - 2.0 * f);

  return mix(a, b, u.x) +
    (c - a) * u.y * (1.0 - u.x) +
    (d - b) * u.x * u.y;
}

#define OCTAVES 6
float fbm(in vec2 st) {
  // Initial values
  float value = 0.0;
  float amplitude = .5;
  float frequency = 0.;
  //
  // Loop of octaves
  for (int i = 0; i < OCTAVES; i++) {
    value += amplitude * noise(st);
    st *= 2.;
    amplitude *= .5;
  }
  return value;
}

void main() {
  // vec4 c1 = vec4(1., 0., 0., 1.);
  // vec4 c2 = vec4(0.9, 0.9, 0.9, 1.);
  // vec4 c3 = vec4(0.1, 0.96, 0.58, 1.);
  // vec4 c4 = vec4(0.1, 0.44, 0.76, 1.);
  // vec4 mixc1c3 = mix(c1, c3, vUv.y * sin(uTime - 1.));
  // vec4 mixc2c4 = mix(c2, c4, vUv.x * sin(uTime - 1.));
  // vec4 mixing = mix(c2, c1, final);
  // // float final =
  // //   smoothstep(0.7, 0.3, vUv.x);
  // // vec4 finalmixs = mix(c1, c2, final);
  // gl_FragColor = banner;
  // float n = noise;
  // c1.rgb = vec3(n);

  vec4 banner = texture2D(uTexture, vUv);

  gl_FragColor *= 1.1;

  banner.rgb += vNoise * 0.1 - fbm(vUv * 2.);
  gl_FragColor = banner;
}
