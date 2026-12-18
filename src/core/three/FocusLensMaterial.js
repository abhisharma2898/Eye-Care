import * as THREE from 'three'

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0); // full-screen quad, camera-independent
  }
`

const fragmentShader = /* glsl */ `
  precision highp float;
  uniform sampler2D uTex;
  uniform vec2 uRes;      // canvas size (px)
  uniform vec2 uImg;      // image size (px)
  uniform vec2 uFocal;    // object-position (0..1)
  uniform vec2 uLens;     // lens centre in uv (y up)
  uniform float uRadius;  // in height units
  uniform float uMagnify;
  uniform float uAberr;
  uniform float uBlur;    // blur radius in uv units
  uniform float uFrost;
  varying vec2 vUv;

  // object-fit: cover with a focal point
  vec2 coverUv(vec2 uv) {
    float ra = uRes.x / uRes.y;
    float ri = uImg.x / uImg.y;
    vec2 s = ra > ri ? vec2(1.0, ri / ra) : vec2(ra / ri, 1.0);
    return uFocal + (uv - uFocal) * s;
  }
  vec3 tex(vec2 uv) { return texture2D(uTex, coverUv(uv)).rgb; }

  // golden-angle disc blur (round kernel in pixels)
  vec3 blurred(vec2 uv, float r) {
    vec3 acc = vec3(0.0);
    vec2 asp = vec2(uRes.y / uRes.x, 1.0);
    for (int i = 0; i < TAPS; i++) {
      float a = float(i) * 2.39996323;
      float d = sqrt((float(i) + 0.5) / float(TAPS));
      acc += tex(uv + vec2(cos(a), sin(a)) * d * r * asp);
    }
    return acc / float(TAPS);
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uRes.x / uRes.y;
    vec2 p = (uv - uLens) * vec2(aspect, 1.0);
    float d = length(p);
    float R = uRadius;
    float hasLens = step(0.015, R);

    // the unfocused world: soft, slightly washed out
    vec3 world = uBlur > 0.0004 ? blurred(uv, uBlur) : tex(uv);
    float luma = dot(world, vec3(0.299, 0.587, 0.114));
    float haze = smoothstep(0.0, 0.05, uBlur) * uFrost;
    world = mix(world, vec3(luma), 0.28 * haze);
    world = mix(world, vec3(0.90, 0.95, 1.0), 0.20 * haze);

    // inside the lens: magnified, sharp, with dispersion toward the rim
    float t = clamp(d / max(R, 0.0001), 0.0, 1.0);
    vec2 dir = d > 0.0001 ? p / d : vec2(0.0);
    vec2 magUv = uLens + (uv - uLens) / (uMagnify + 0.10 * t * t); // gentle barrel
    vec2 off = dir * pow(t, 4.0) * uAberr * vec2(1.0 / aspect, 1.0);
    vec3 sharp = vec3(tex(magUv + off).r, tex(magUv).g, tex(magUv - off).b);

    float inside = (1.0 - smoothstep(R - 0.003, R + 0.003, d)) * hasLens;
    vec3 col = mix(world, sharp, inside);

    // glass: bright rim with a specular sweep, faint inner sheen, soft contact shadow
    float rim = smoothstep(R - 0.014, R - 0.001, d) * (1.0 - smoothstep(R - 0.001, R + 0.004, d)) * hasLens;
    float spec = pow(max(dot(dir, normalize(vec2(-0.55, 0.83))), 0.0), 5.0);
    col += rim * (0.30 + 0.70 * spec);
    col += inside * 0.06 * smoothstep(-0.2, 1.0, dot(p / max(R, 0.0001), normalize(vec2(-0.5, 0.8))));
    col *= 1.0 - smoothstep(R + 0.07, R, d) * (1.0 - inside) * 0.16 * hasLens;

    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`

/** Full-screen shader: blurred "world" + a lens that shows it sharp, magnified and dispersed. */
export class FocusLensMaterial extends THREE.ShaderMaterial {
  constructor({ taps = 16, focal = [0.5, 0.5] } = {}) {
    super({
      vertexShader,
      fragmentShader,
      defines: { TAPS: taps },
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uTex: { value: null },
        uRes: { value: new THREE.Vector2(1, 1) },
        uImg: { value: new THREE.Vector2(1, 1) },
        uFocal: { value: new THREE.Vector2(focal[0], 1 - focal[1]) }, // CSS object-position y is top-down; uv is bottom-up
        uLens: { value: new THREE.Vector2(0.5, 0.5) },
        uRadius: { value: 0 },
        uMagnify: { value: 1.2 },
        uAberr: { value: 0.015 },
        uBlur: { value: 0.05 },
        uFrost: { value: 0.5 },
      },
    })
  }

  setTexture(texture) {
    texture.colorSpace = THREE.SRGBColorSpace
    texture.minFilter = THREE.LinearFilter // no mips needed: we sample at native scale
    texture.generateMipmaps = false
    this.uniforms.uTex.value = texture
    this.uniforms.uImg.value.set(texture.image.width, texture.image.height)
  }

  setSize(w, h) {
    this.uniforms.uRes.value.set(w, h)
  }

  dispose() {
    this.uniforms.uTex.value?.dispose()
    this.uniforms.uTex.value = null
    super.dispose()
  }
}
