'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    vUv = uv;
  }
`

const FRAGMENT_SHADER = `
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform vec3 uColor3;
  uniform vec3 uColor4;
  uniform vec3 uColor5;
  uniform vec3 uColor6;
  uniform float uSpeed;
  uniform float uIntensity;
  uniform sampler2D uTouchTexture;
  uniform float uGrainIntensity;
  uniform vec3 uDarkBase;
  uniform float uGradientSize;
  uniform float uColor1Weight;
  uniform float uColor2Weight;

  varying vec2 vUv;

  float grain(vec2 uv, float time) {
    vec2 grainUv = uv * uResolution * 0.5;
    float grainValue = fract(sin(dot(grainUv + time, vec2(12.9898, 78.233))) * 43758.5453);
    return grainValue * 2.0 - 1.0;
  }

  vec3 getGradientColor(vec2 uv, float time) {
    float gradientRadius = uGradientSize;

    vec2 center1 = vec2(0.5 + sin(time * uSpeed * 0.4) * 0.4, 0.5 + cos(time * uSpeed * 0.5) * 0.4);
    vec2 center2 = vec2(0.5 + cos(time * uSpeed * 0.6) * 0.5, 0.5 + sin(time * uSpeed * 0.45) * 0.5);
    vec2 center3 = vec2(0.5 + sin(time * uSpeed * 0.35) * 0.45, 0.5 + cos(time * uSpeed * 0.55) * 0.45);
    vec2 center4 = vec2(0.5 + cos(time * uSpeed * 0.5) * 0.4, 0.5 + sin(time * uSpeed * 0.4) * 0.4);
    vec2 center5 = vec2(0.5 + sin(time * uSpeed * 0.7) * 0.35, 0.5 + cos(time * uSpeed * 0.6) * 0.35);
    vec2 center6 = vec2(0.5 + cos(time * uSpeed * 0.45) * 0.5, 0.5 + sin(time * uSpeed * 0.65) * 0.5);
    vec2 center7 = vec2(0.5 + sin(time * uSpeed * 0.55) * 0.38, 0.5 + cos(time * uSpeed * 0.48) * 0.42);
    vec2 center8 = vec2(0.5 + cos(time * uSpeed * 0.65) * 0.36, 0.5 + sin(time * uSpeed * 0.52) * 0.44);
    vec2 center9 = vec2(0.5 + sin(time * uSpeed * 0.42) * 0.41, 0.5 + cos(time * uSpeed * 0.58) * 0.39);
    vec2 center10 = vec2(0.5 + cos(time * uSpeed * 0.48) * 0.37, 0.5 + sin(time * uSpeed * 0.62) * 0.43);
    vec2 center11 = vec2(0.5 + sin(time * uSpeed * 0.68) * 0.33, 0.5 + cos(time * uSpeed * 0.44) * 0.46);
    vec2 center12 = vec2(0.5 + cos(time * uSpeed * 0.38) * 0.39, 0.5 + sin(time * uSpeed * 0.56) * 0.41);

    float influence1 = 1.0 - smoothstep(0.0, gradientRadius, length(uv - center1));
    float influence2 = 1.0 - smoothstep(0.0, gradientRadius, length(uv - center2));
    float influence3 = 1.0 - smoothstep(0.0, gradientRadius, length(uv - center3));
    float influence4 = 1.0 - smoothstep(0.0, gradientRadius, length(uv - center4));
    float influence5 = 1.0 - smoothstep(0.0, gradientRadius, length(uv - center5));
    float influence6 = 1.0 - smoothstep(0.0, gradientRadius, length(uv - center6));
    float influence7 = 1.0 - smoothstep(0.0, gradientRadius, length(uv - center7));
    float influence8 = 1.0 - smoothstep(0.0, gradientRadius, length(uv - center8));
    float influence9 = 1.0 - smoothstep(0.0, gradientRadius, length(uv - center9));
    float influence10 = 1.0 - smoothstep(0.0, gradientRadius, length(uv - center10));
    float influence11 = 1.0 - smoothstep(0.0, gradientRadius, length(uv - center11));
    float influence12 = 1.0 - smoothstep(0.0, gradientRadius, length(uv - center12));

    vec2 rotatedUv1 = uv - 0.5;
    float angle1 = time * uSpeed * 0.15;
    rotatedUv1 = vec2(
      rotatedUv1.x * cos(angle1) - rotatedUv1.y * sin(angle1),
      rotatedUv1.x * sin(angle1) + rotatedUv1.y * cos(angle1)
    );
    rotatedUv1 += 0.5;

    vec2 rotatedUv2 = uv - 0.5;
    float angle2 = -time * uSpeed * 0.12;
    rotatedUv2 = vec2(
      rotatedUv2.x * cos(angle2) - rotatedUv2.y * sin(angle2),
      rotatedUv2.x * sin(angle2) + rotatedUv2.y * cos(angle2)
    );
    rotatedUv2 += 0.5;

    float radialInfluence1 = 1.0 - smoothstep(0.0, 0.8, length(rotatedUv1 - 0.5));
    float radialInfluence2 = 1.0 - smoothstep(0.0, 0.8, length(rotatedUv2 - 0.5));

    vec3 color = vec3(0.0);
    color += uColor1 * influence1 * (0.55 + 0.45 * sin(time * uSpeed)) * uColor1Weight;
    color += uColor2 * influence2 * (0.55 + 0.45 * cos(time * uSpeed * 1.2)) * uColor2Weight;
    color += uColor3 * influence3 * (0.55 + 0.45 * sin(time * uSpeed * 0.8)) * uColor1Weight;
    color += uColor4 * influence4 * (0.55 + 0.45 * cos(time * uSpeed * 1.3)) * uColor2Weight;
    color += uColor5 * influence5 * (0.55 + 0.45 * sin(time * uSpeed * 1.1)) * uColor1Weight;
    color += uColor6 * influence6 * (0.55 + 0.45 * cos(time * uSpeed * 0.9)) * uColor2Weight;

    color += uColor1 * influence7 * (0.55 + 0.45 * sin(time * uSpeed * 1.4)) * uColor1Weight;
    color += uColor2 * influence8 * (0.55 + 0.45 * cos(time * uSpeed * 1.5)) * uColor2Weight;
    color += uColor3 * influence9 * (0.55 + 0.45 * sin(time * uSpeed * 1.6)) * uColor1Weight;
    color += uColor4 * influence10 * (0.55 + 0.45 * cos(time * uSpeed * 1.7)) * uColor2Weight;
    color += uColor5 * influence11 * (0.55 + 0.45 * sin(time * uSpeed * 1.8)) * uColor1Weight;
    color += uColor6 * influence12 * (0.55 + 0.45 * cos(time * uSpeed * 1.9)) * uColor2Weight;

    color += mix(uColor1, uColor3, radialInfluence1) * 0.45 * uColor1Weight;
    color += mix(uColor2, uColor4, radialInfluence2) * 0.4 * uColor2Weight;

    color = clamp(color, vec3(0.0), vec3(1.0)) * uIntensity;

    float luminance = dot(color, vec3(0.299, 0.587, 0.114));
    color = mix(vec3(luminance), color, 1.35);
    color = pow(color, vec3(0.92));

    float brightness1 = length(color);
    float mixFactor1 = max(brightness1 * 1.2, 0.15);
    color = mix(uDarkBase, color, mixFactor1);

    float brightness = length(color);
    if (brightness > 1.0) {
      color = color * (1.0 / brightness);
    }

    return color;
  }

  void main() {
    vec2 uv = vUv;

    vec4 touchTex = texture2D(uTouchTexture, uv);
    float vx = -(touchTex.r * 2.0 - 1.0);
    float vy = -(touchTex.g * 2.0 - 1.0);
    float intensity = touchTex.b;
    uv.x += vx * 0.4 * intensity;
    uv.y += vy * 0.4 * intensity;

    vec2 center = vec2(0.5);
    float dist = length(uv - center);
    float ripple = sin(dist * 20.0 - uTime * 3.0) * 0.02 * intensity;
    float wave = sin(dist * 15.0 - uTime * 2.0) * 0.015 * intensity;
    uv += vec2(ripple + wave);

    vec3 color = getGradientColor(uv, uTime);

    float grainValue = grain(uv, uTime);
    color += grainValue * uGrainIntensity;

    float timeShift = uTime * 0.5;
    color.r += sin(timeShift) * 0.02;
    color.g += cos(timeShift * 1.4) * 0.02;
    color.b += sin(timeShift * 1.2) * 0.02;

    float brightness2 = length(color);
    float mixFactor2 = max(brightness2 * 1.2, 0.15);
    color = mix(uDarkBase, color, mixFactor2);

    color = clamp(color, vec3(0.0), vec3(1.0));

    float brightness = length(color);
    if (brightness > 1.0) {
      color = color * (1.0 / brightness);
    }

    gl_FragColor = vec4(color, 1.0);
  }
`

export type GradientScheme = 'purple' | 'blue' | 'green' | 'rose' | 'amber' | 'indigo'

const SCHEMES: Record<GradientScheme, {
  color1: [number, number, number]; color2: [number, number, number]; color3: [number, number, number];
  color4: [number, number, number]; color5: [number, number, number]; color6: [number, number, number];
  darkBase: [number, number, number]; fallback: string;
}> = {
  purple: {
    color1: [0.482, 0.380, 1.0], color2: [0.180, 0.165, 0.255], color3: [0.255, 0.859, 0.714],
    color4: [0.180, 0.165, 0.255], color5: [0.655, 0.545, 0.980], color6: [0.180, 0.165, 0.255],
    darkBase: [0.180, 0.165, 0.255],
    fallback: 'radial-gradient(ellipse at 30% 0%, rgba(123,97,255,0.4), transparent 60%), radial-gradient(ellipse at 80% 100%, rgba(65,219,182,0.2), transparent 50%), #2e2a41',
  },
  blue: {
    color1: [0.235, 0.478, 1.0], color2: [0.118, 0.165, 0.290], color3: [0.290, 0.757, 0.918],
    color4: [0.118, 0.165, 0.290], color5: [0.471, 0.600, 1.0], color6: [0.118, 0.165, 0.290],
    darkBase: [0.118, 0.165, 0.290],
    fallback: 'radial-gradient(ellipse at 30% 0%, rgba(60,122,255,0.4), transparent 60%), radial-gradient(ellipse at 80% 100%, rgba(74,193,234,0.2), transparent 50%), #1e2a4a',
  },
  green: {
    color1: [0.180, 0.780, 0.545], color2: [0.133, 0.200, 0.180], color3: [0.380, 0.900, 0.700],
    color4: [0.133, 0.200, 0.180], color5: [0.255, 0.859, 0.620], color6: [0.133, 0.200, 0.180],
    darkBase: [0.133, 0.200, 0.180],
    fallback: 'radial-gradient(ellipse at 30% 0%, rgba(46,199,139,0.4), transparent 60%), radial-gradient(ellipse at 80% 100%, rgba(97,230,179,0.2), transparent 50%), #22332e',
  },
  rose: {
    color1: [0.918, 0.345, 0.545], color2: [0.255, 0.153, 0.200], color3: [1.0, 0.545, 0.690],
    color4: [0.255, 0.153, 0.200], color5: [0.780, 0.380, 0.620], color6: [0.255, 0.153, 0.200],
    darkBase: [0.255, 0.153, 0.200],
    fallback: 'radial-gradient(ellipse at 30% 0%, rgba(234,88,139,0.4), transparent 60%), radial-gradient(ellipse at 80% 100%, rgba(255,139,176,0.2), transparent 50%), #41272e',
  },
  amber: {
    color1: [1.0, 0.686, 0.255], color2: [0.255, 0.200, 0.118], color3: [1.0, 0.808, 0.435],
    color4: [0.255, 0.200, 0.118], color5: [0.918, 0.600, 0.290], color6: [0.255, 0.200, 0.118],
    darkBase: [0.255, 0.200, 0.118],
    fallback: 'radial-gradient(ellipse at 30% 0%, rgba(255,175,65,0.4), transparent 60%), radial-gradient(ellipse at 80% 100%, rgba(255,206,111,0.2), transparent 50%), #41331e',
  },
  indigo: {
    color1: [0.380, 0.290, 0.918], color2: [0.153, 0.133, 0.290], color3: [0.545, 0.435, 1.0],
    color4: [0.153, 0.133, 0.290], color5: [0.290, 0.200, 0.780], color6: [0.153, 0.133, 0.290],
    darkBase: [0.153, 0.133, 0.290],
    fallback: 'radial-gradient(ellipse at 30% 0%, rgba(97,74,234,0.4), transparent 60%), radial-gradient(ellipse at 80% 100%, rgba(139,111,255,0.2), transparent 50%), #27224a',
  },
}

class TouchTexture {
  size = 64
  maxAge = 64
  radius: number
  speed: number
  trail: { x: number; y: number; age: number; force: number; vx: number; vy: number }[] = []
  last: { x: number; y: number } | null = null
  canvas: HTMLCanvasElement
  ctx: CanvasRenderingContext2D
  texture: THREE.Texture

  constructor() {
    this.radius = 0.25 * this.size
    this.speed = 1 / this.maxAge
    this.canvas = document.createElement('canvas')
    this.canvas.width = this.size
    this.canvas.height = this.size
    this.ctx = this.canvas.getContext('2d')!
    this.ctx.fillStyle = 'black'
    this.ctx.fillRect(0, 0, this.size, this.size)
    this.texture = new THREE.Texture(this.canvas)
  }

  update() {
    this.ctx.fillStyle = 'black'
    this.ctx.fillRect(0, 0, this.size, this.size)
    for (let i = this.trail.length - 1; i >= 0; i--) {
      const point = this.trail[i]
      const f = point.force * this.speed * (1 - point.age / this.maxAge)
      point.x += point.vx * f
      point.y += point.vy * f
      point.age++
      if (point.age > this.maxAge) {
        this.trail.splice(i, 1)
      } else {
        this.drawPoint(point)
      }
    }
    this.texture.needsUpdate = true
  }

  addTouch(point: { x: number; y: number }) {
    let force = 0, vx = 0, vy = 0
    if (this.last) {
      const dx = point.x - this.last.x
      const dy = point.y - this.last.y
      if (dx === 0 && dy === 0) return
      const dd = dx * dx + dy * dy
      const d = Math.sqrt(dd)
      vx = dx / d
      vy = dy / d
      force = Math.min(dd * 10000, 1.0)
    }
    this.last = { x: point.x, y: point.y }
    this.trail.push({ x: point.x, y: point.y, age: 0, force, vx, vy })
  }

  private drawPoint(point: { x: number; y: number; age: number; force: number; vx: number; vy: number }) {
    const pos = { x: point.x * this.size, y: (1 - point.y) * this.size }
    let intensity: number
    if (point.age < this.maxAge * 0.3) {
      intensity = Math.sin((point.age / (this.maxAge * 0.3)) * (Math.PI / 2))
    } else {
      const t = 1 - (point.age - this.maxAge * 0.3) / (this.maxAge * 0.7)
      intensity = -t * (t - 2)
    }
    intensity *= point.force
    const color = `${((point.vx + 1) / 2) * 255}, ${((point.vy + 1) / 2) * 255}, ${intensity * 255}`
    const offset = this.size * 5
    this.ctx.shadowOffsetX = offset
    this.ctx.shadowOffsetY = offset
    this.ctx.shadowBlur = this.radius
    this.ctx.shadowColor = `rgba(${color},${0.2 * intensity})`
    this.ctx.beginPath()
    this.ctx.fillStyle = 'rgba(255,0,0,1)'
    this.ctx.arc(pos.x - offset, pos.y - offset, this.radius, 0, Math.PI * 2)
    this.ctx.fill()
  }
}

export function LiquidGradient({ scheme = 'purple' }: { scheme?: GradientScheme }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const s = SCHEMES[scheme]

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        stencil: false,
        depth: false,
        powerPreference: 'high-performance',
      })
    } catch {
      container.style.background = s.fallback
      return
    }
    const rect = container.getBoundingClientRect()
    renderer.setSize(rect.width, rect.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.domElement.style.borderRadius = 'inherit'
    container.appendChild(renderer.domElement)

    const camera = new THREE.PerspectiveCamera(45, rect.width / rect.height, 0.1, 10000)
    camera.position.z = 50
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(...s.darkBase)

    const touchTexture = new TouchTexture()

    const fovRad = (camera.fov * Math.PI) / 180
    const viewHeight = Math.abs(camera.position.z * Math.tan(fovRad / 2) * 2)
    const viewWidth = viewHeight * camera.aspect

    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(rect.width, rect.height) },
      uColor1: { value: new THREE.Vector3(...s.color1) },
      uColor2: { value: new THREE.Vector3(...s.color2) },
      uColor3: { value: new THREE.Vector3(...s.color3) },
      uColor4: { value: new THREE.Vector3(...s.color4) },
      uColor5: { value: new THREE.Vector3(...s.color5) },
      uColor6: { value: new THREE.Vector3(...s.color6) },
      uSpeed: { value: 1.5 },
      uIntensity: { value: 1.8 },
      uTouchTexture: { value: touchTexture.texture },
      uGrainIntensity: { value: 0.06 },
      uDarkBase: { value: new THREE.Vector3(...s.darkBase) },
      uGradientSize: { value: 0.45 },
      uColor1Weight: { value: 0.5 },
      uColor2Weight: { value: 1.8 },
    }

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
    })
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(viewWidth, viewHeight, 1, 1), material)
    scene.add(mesh)

    const clock = new THREE.Clock()
    let animId: number

    function tick() {
      const delta = Math.min(clock.getDelta(), 0.1)
      touchTexture.update()
      uniforms.uTime.value += delta
      renderer.render(scene, camera)
      animId = requestAnimationFrame(tick)
    }
    tick()

    function onMouseMove(ev: MouseEvent) {
      const r = container!.getBoundingClientRect()
      if (ev.clientY > r.bottom || ev.clientY < r.top) return
      touchTexture.addTouch({
        x: (ev.clientX - r.left) / r.width,
        y: 1 - (ev.clientY - r.top) / r.height,
      })
    }

    function onResize() {
      const r = container!.getBoundingClientRect()
      camera.aspect = r.width / r.height
      camera.updateProjectionMatrix()
      renderer.setSize(r.width, r.height)
      uniforms.uResolution.value.set(r.width, r.height)
      const fov = (camera.fov * Math.PI) / 180
      const h = Math.abs(camera.position.z * Math.tan(fov / 2) * 2)
      const w = h * camera.aspect
      mesh.geometry.dispose()
      mesh.geometry = new THREE.PlaneGeometry(w, h, 1, 1)
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      material.dispose()
      mesh.geometry.dispose()
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [scheme])

  return (
    <div
      ref={containerRef}
      style={{ position: 'absolute', inset: 0, zIndex: 0, opacity: 0.4, borderRadius: 'inherit', overflow: 'hidden' }}
    />
  )
}
