"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * 「從混亂到系統」：一團散亂的粒子，載入後收斂成三層有秩序的格點（資料層 / 服務層 / 介面層），
 * 光脈衝在層與層之間流動，象徵資料在系統中運轉。
 *
 * 互動：
 * - 滑鼠移動 → 整體視差旋轉，游標附近的粒子被「撥起」並發亮
 * - 在主視覺任意空白處點擊 → 從點擊位置擴散出一圈資料脈衝
 */

const LAYERS = 3;
const LAYER_GAP = 0.85;
const MORPH_DURATION = 2.6; // 秒
/** 系統平面的邊長（世界座標），不論格點多寡都維持一樣大 */
const PLANE_SIZE = 21 * 0.17;

/**
 * 效能分級：觸控 / 窄螢幕裝置用較少的點、較低解析度、30fps，
 * 桌機維持完整效果。
 */
function getQuality() {
  const lowPower = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;
  return lowPower
    ? { grid: 15, pixelRatio: 1, antialias: false, fps: 30, size: 52 }
    : { grid: 22, pixelRatio: Math.min(window.devicePixelRatio, 2), antialias: true, fps: 60, size: 44 };
}

const vertexShader = /* glsl */ `
  uniform float uProgress;
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform vec2 uMouse;      // NDC
  uniform float uHover;     // 0..1 游標是否在主視覺內
  uniform vec3 uRipple;     // xy: NDC, z: 開始時間
  uniform float uAspect;

  attribute vec3 aChaos;
  attribute vec3 aOrder;
  attribute float aRandom;
  attribute float aLayer;

  varying float vAlpha;
  varying float vMix;
  varying float vPulse;

  void main() {
    float delay = aRandom * 0.45;
    float p = smoothstep(delay, delay + 0.55, uProgress);

    vec3 drift = vec3(
      sin(uTime * 0.35 + aRandom * 40.0),
      cos(uTime * 0.30 + aRandom * 25.0),
      sin(uTime * 0.25 + aRandom * 60.0)
    ) * 0.12 * (1.0 - p);

    vec3 pos = mix(aChaos, aOrder, p) + drift;
    pos.y += sin(aOrder.x * 1.6 + aOrder.z * 1.2 + uTime * 0.9) * 0.035 * p;

    // 先投影一次，算出粒子在螢幕上與游標 / 漣漪的距離
    vec4 clip = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    vec2 ndc = clip.xy / clip.w;
    vec2 ratio = vec2(uAspect, 1.0);

    float hover = (1.0 - smoothstep(0.0, 0.32, length((ndc - uMouse) * ratio))) * uHover * p;

    float rt = uTime - uRipple.z;
    float rd = length((ndc - uRipple.xy) * ratio);
    float ring = (1.0 - smoothstep(0.0, 0.09, abs(rd - rt * 1.3)))
      * (1.0 - smoothstep(0.2, 1.8, rt)) * step(0.0, rt) * p;

    pos.y += hover * 0.32 + ring * 0.22;

    float wave = sin(aOrder.x * 1.8 - uTime * 1.6 + aLayer * 2.1);
    vPulse = max(smoothstep(0.92, 1.0, wave) * p, max(hover * 0.85, ring));

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = uSize * uPixelRatio * (1.0 + vPulse * 1.6) * (1.0 / -mvPosition.z);

    vMix = aLayer / ${(LAYERS - 1).toFixed(1)};
    vAlpha = mix(0.35, 0.85, p) * (0.55 + aRandom * 0.45);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorPulse;

  varying float vAlpha;
  varying float vMix;
  varying float vPulse;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float strength = pow(1.0 - d * 2.0, 1.6);

    vec3 color = mix(uColorA, uColorB, vMix);
    color = mix(color, uColorPulse, vPulse);

    gl_FragColor = vec4(color, strength * (vAlpha + vPulse * 0.6));
  }
`;

function readTokenColor(name: string, fallback: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  try {
    return new THREE.Color(value || fallback);
  } catch {
    return new THREE.Color(fallback);
  }
}

function buildGeometry(GRID: number) {
  const SPACING = PLANE_SIZE / (GRID - 1);
  const COUNT = GRID * GRID * LAYERS;
  const chaos = new Float32Array(COUNT * 3);
  const order = new Float32Array(COUNT * 3);
  const random = new Float32Array(COUNT);
  const layer = new Float32Array(COUNT);
  const half = ((GRID - 1) * SPACING) / 2;

  let i = 0;
  for (let l = 0; l < LAYERS; l++) {
    for (let x = 0; x < GRID; x++) {
      for (let z = 0; z < GRID; z++) {
        order[i * 3] = x * SPACING - half;
        order[i * 3 + 1] = (l - (LAYERS - 1) / 2) * LAYER_GAP;
        order[i * 3 + 2] = z * SPACING - half;

        const r = 2.6 * Math.cbrt(Math.random());
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        chaos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        chaos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        chaos[i * 3 + 2] = r * Math.cos(phi);

        random[i] = Math.random();
        layer[i] = l;
        i++;
      }
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(order.slice(), 3));
  geometry.setAttribute("aOrder", new THREE.BufferAttribute(order, 3));
  geometry.setAttribute("aChaos", new THREE.BufferAttribute(chaos, 3));
  geometry.setAttribute("aRandom", new THREE.BufferAttribute(random, 1));
  geometry.setAttribute("aLayer", new THREE.BufferAttribute(layer, 1));
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 4);
  return geometry;
}

function buildLayerFrames(colorA: THREE.Color, colorB: THREE.Color) {
  const group = new THREE.Group();
  const size = PLANE_SIZE + 0.24;
  for (let l = 0; l < LAYERS; l++) {
    const plane = new THREE.PlaneGeometry(size, size);
    const edges = new THREE.EdgesGeometry(plane);
    const material = new THREE.LineBasicMaterial({
      color: colorA.clone().lerp(colorB, l / (LAYERS - 1)),
      transparent: true,
      opacity: 0,
    });
    const frame = new THREE.LineSegments(edges, material);
    frame.rotation.x = -Math.PI / 2;
    frame.position.y = (l - (LAYERS - 1) / 2) * LAYER_GAP;
    plane.dispose();
    group.add(frame);
  }
  return group;
}

/** 點擊這些元素時不觸發漣漪 */
const NO_RIPPLE = "a, button, input, textarea, select, [role='button'], [data-no-ripple]";

export default function HeroScene({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    // 互動範圍：整個主視覺區塊（canvas 本身在文字底下）
    const area = container.parentElement ?? container;

    const quality = getQuality();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: quality.antialias, alpha: true, powerPreference: "low-power" });
    } catch {
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pixelRatio = quality.pixelRatio;
    renderer.setPixelRatio(pixelRatio);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.setAttribute("aria-hidden", "true");
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
    camera.position.set(0, 0.4, 8.2);

    const colorA = readTokenColor("--color-primary", "#5e6ad2");
    const colorB = readTokenColor("--color-accent", "#7170ff");
    const colorPulse = readTokenColor("--color-gray-900", "#d0d6e0");

    const geometry = buildGeometry(quality.grid);
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uProgress: { value: reduceMotion ? 1 : 0 },
        uTime: { value: 0 },
        uSize: { value: quality.size },
        uPixelRatio: { value: pixelRatio },
        uColorA: { value: colorA },
        uColorB: { value: colorB },
        uColorPulse: { value: colorPulse },
        uMouse: { value: new THREE.Vector2(10, 10) },
        uHover: { value: 0 },
        uRipple: { value: new THREE.Vector3(0, 0, -100) },
        uAspect: { value: 1 },
      },
    });
    const uniforms = material.uniforms;
    const points = new THREE.Points(geometry, material);

    const frames = buildLayerFrames(colorA, colorB);
    const system = new THREE.Group();
    system.add(points, frames);
    system.rotation.set(0.78, -0.7, 0);
    system.scale.setScalar(0.82);
    scene.add(system);

    let elapsed = 0;
    let frameId = 0;

    const render = () => {
      const progress = uniforms.uProgress.value as number;
      frames.children.forEach((child) => {
        const m = (child as THREE.LineSegments).material as THREE.LineBasicMaterial;
        m.opacity = THREE.MathUtils.smoothstep(progress, 0.7, 1) * 0.4;
      });
      renderer.render(scene, camera);
    };

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = container;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      uniforms.uAspect.value = camera.aspect;
      const wide = camera.aspect > 1.2;
      system.position.x = wide ? 2.1 : 0;
      system.position.y = wide ? 0 : -1.6;
      camera.position.z = wide ? 8.2 : 10;
      camera.updateProjectionMatrix();
      if (reduceMotion) render();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();

    // ---- 滑鼠 ----
    const pointer = { x: 0, y: 0 };
    let hoverTarget = 0;
    const toNdc = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      return {
        x: ((clientX - rect.left) / rect.width) * 2 - 1,
        y: -(((clientY - rect.top) / rect.height) * 2 - 1),
        inside: clientY >= rect.top && clientY <= rect.bottom && clientX >= rect.left && clientX <= rect.right,
      };
    };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
      const n = toNdc(e.clientX, e.clientY);
      (uniforms.uMouse.value as THREE.Vector2).set(n.x, n.y);
      hoverTarget = n.inside ? 1 : 0;
    };
    const onPointerDown = (e: PointerEvent) => {
      if ((e.target as Element).closest(NO_RIPPLE)) return;
      const n = toNdc(e.clientX, e.clientY);
      (uniforms.uRipple.value as THREE.Vector3).set(n.x, n.y, elapsed);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    area.addEventListener("pointerdown", onPointerDown);

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(container);

    let last = performance.now();
    const frameInterval = 1000 / quality.fps;
    const tick = () => {
      frameId = requestAnimationFrame(tick);
      const now = performance.now();
      if (now - last < frameInterval - 1) return;
      const delta = Math.min((now - last) / 1000, 0.1);
      last = now;
      if (!visible) return;
      elapsed += delta;

      uniforms.uTime.value = elapsed;
      const t = Math.min(elapsed / MORPH_DURATION, 1);
      uniforms.uProgress.value = 1 - Math.pow(1 - t, 3);
      uniforms.uHover.value += (hoverTarget - (uniforms.uHover.value as number)) * 0.08;

      const targetY = -0.7 + elapsed * 0.04 + pointer.x * 0.25;
      const targetX = 0.78 + pointer.y * 0.1;
      system.rotation.y += (targetY - system.rotation.y) * 0.04;
      system.rotation.x += (targetX - system.rotation.x) * 0.04;

      render();
    };

    if (reduceMotion) render();
    else tick();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      area.removeEventListener("pointerdown", onPointerDown);
      geometry.dispose();
      material.dispose();
      frames.children.forEach((child) => {
        const line = child as THREE.LineSegments;
        line.geometry.dispose();
        (line.material as THREE.Material).dispose();
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={containerRef} className={className} />;
}
