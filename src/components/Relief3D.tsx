"use client";

import { useEffect, useRef, useState } from "react";
import type {
  MouseEvent as ReactMouseEvent,
  PointerEvent as ReactPointerEvent,
  KeyboardEvent as ReactKeyboardEvent,
} from "react";
import Image from "next/image";
import * as THREE from "three";

interface Relief3DProps {
  /** Foto tampak depan (PNG transparan paling bagus, latar putih juga bisa). */
  src: string;
  alt: string;
  /** Opsional: foto asli tampak belakang. Jika kosong, dibuat tekstur kayu polos. */
  backSrc?: string;
  /** Masih diterima agar pemanggil lama tidak error; rasio kini dibaca otomatis. */
  ratio?: number;
  className?: string;
}

const THICKNESS = 0.11; // ketebalan papan (lebar karya = 2)
const MAX_TILT = 0.6; // batas miring atas-bawah (radian)
const FOV = 26;
const FIT = 1.03; // ruang kosong di sekeliling karya: makin besar, karya makin kecil
const RETURN_AFTER = 6000; // ms tanpa sentuhan sebelum kembali menghadap depan
const DRAG_THRESHOLD = 3; // px
const SPEED = 2.6; // putaran (x PI radian) saat digeser selebar area; makin besar, makin cepat

type Point = { x: number; y: number };
type Controls = {
  rotY: number;
  rotX: number;
  goalY: number;
  goalX: number;
  velocity: number;
  releasedAt: number;
  idle: boolean; // ayunan halus sebelum pengguna menyentuh
  dragging: boolean;
};

function loadImage(url: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new window.Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Gagal memuat ${url}`));
    img.src = url;
  });
}

/** Menghapus latar putih (jika ada), memotong ruang kosong, dan mencari garis tepi karya. */
function prepare(img: HTMLImageElement) {
  const k = Math.min(1, 2048 / Math.max(img.naturalWidth, img.naturalHeight));
  const W = Math.round(img.naturalWidth * k);
  const H = Math.round(img.naturalHeight * k);
  const source = document.createElement("canvas");
  source.width = W;
  source.height = H;
  const ctx = source.getContext("2d", { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0, W, H);
  const data = ctx.getImageData(0, 0, W, H);
  const px = data.data;

  // Latar putih polos: hapus mulai dari tepi gambar agar putih di dalam karya tetap ada.
  if (px[3] > 250 && px[0] > 240 && px[1] > 240 && px[2] > 240) {
    const seen = new Uint8Array(W * H);
    const stack: number[] = [];
    const push = (i: number) => {
      if (seen[i]) return;
      seen[i] = 1;
      const o = i * 4;
      if (px[o] > 232 && px[o + 1] > 232 && px[o + 2] > 232) {
        px[o + 3] = 0;
        stack.push(i);
      }
    };
    for (let x = 0; x < W; x++) {
      push(x);
      push((H - 1) * W + x);
    }
    for (let y = 0; y < H; y++) {
      push(y * W);
      push(y * W + W - 1);
    }
    while (stack.length) {
      const i = stack.pop()!;
      const x = i % W;
      if (x > 0) push(i - 1);
      if (x < W - 1) push(i + 1);
      if (i >= W) push(i - W);
      if (i < W * (H - 1)) push(i + W);
    }
    ctx.putImageData(data, 0, 0);
  }

  const solid = (x: number, y: number) => px[(y * W + x) * 4 + 3] > 128;
  let minX = W, maxX = 0, minY = H, maxY = 0;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      if (!solid(x, y)) continue;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
  if (maxX <= minX || maxY <= minY) throw new Error("Gambar kosong");

  const w = maxX - minX + 1;
  const h = maxY - minY + 1;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  canvas.getContext("2d")!.drawImage(source, minX, minY, w, h, 0, 0, w, h);

  // Garis tepi: titik teratas & terbawah pada tiap kolom.
  const columns = Math.min(240, w);
  const top: Point[] = [];
  const bottom: Point[] = [];
  for (let i = 0; i < columns; i++) {
    const x = minX + Math.round((i / (columns - 1)) * (w - 1));
    let a = minY;
    let b = maxY;
    while (a <= maxY && !solid(x, a)) a++;
    while (b >= minY && !solid(x, b)) b--;
    if (a > b) continue;
    top.push({ x: x - minX, y: a - minY });
    bottom.push({ x: x - minX, y: b - minY + 1 });
  }

  return { canvas, outline: [...top, ...bottom.reverse()], w, h };
}

/** Tekstur papan kayu untuk sisi belakang. */
function woodCanvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = Math.max(2, Math.round((1024 * h) / w));
  const g = c.getContext("2d")!;
  g.fillStyle = "#7a4224";
  g.fillRect(0, 0, c.width, c.height);

  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  for (let i = 0; i < 240; i++) {
    const y = rand() * c.height;
    const amp = 2 + rand() * 7;
    const phase = rand() * 6;
    g.strokeStyle = rand() > 0.45 ? "rgba(48,20,8,0.22)" : "rgba(190,124,76,0.18)";
    g.lineWidth = 0.6 + rand() * 2.6;
    g.beginPath();
    for (let x = 0; x <= c.width; x += 16) {
      const yy = y + Math.sin(x / 150 + phase) * amp;
      if (x === 0) g.moveTo(x, yy);
      else g.lineTo(x, yy);
    }
    g.stroke();
  }

  // Sambungan antar papan
  g.fillStyle = "rgba(35,14,5,0.45)";
  for (let i = 1; i < 4; i++) g.fillRect(0, (c.height * i) / 4, c.width, 3);
  return c;
}

export default function Relief3D({
  src,
  alt,
  backSrc,
  className = "",
}: Relief3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const controls = useRef<Controls>({
    rotY: 0,
    rotX: 0,
    goalY: 0,
    goalX: 0,
    velocity: 0,
    releasedAt: 0,
    idle: true,
    dragging: false,
  });
  const pointer = useRef<{ id: number; x: number; y: number; lastX: number; lastY: number } | null>(null);
  const moved = useRef(false);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  // Jika komponen berada di dalam <Link>, matikan "seret link" bawaan browser.
  // Tanpa ini muncul bayangan alamat URL dan putaran jadi tersendat.
  useEffect(() => {
    const link = mountRef.current?.closest("a");
    if (!link) return;
    const stop = (e: Event) => e.preventDefault();
    link.addEventListener("dragstart", stop);
    return () => link.removeEventListener("dragstart", stop);
  }, []);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let disposed = false;
    let frame = 0;
    let cleanup = () => {};
    setStatus("loading");

    (async () => {
      const [frontImg, backImg] = await Promise.all([
        loadImage(src),
        backSrc ? loadImage(backSrc) : Promise.resolve(null),
      ]);
      if (disposed) return;

      const { canvas, outline, w, h } = prepare(frontImg);
      const width = 2;
      const height = (2 * h) / w;
      const half = THICKNESS / 2;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.domElement.setAttribute("aria-hidden", "true");
      renderer.domElement.style.display = "block";
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 50);
      const group = new THREE.Group();
      scene.add(group);

      const texture = (image: HTMLCanvasElement | HTMLImageElement) => {
        const t = new THREE.Texture(image);
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = renderer.capabilities.getMaxAnisotropy();
        t.needsUpdate = true;
        return t;
      };

      const points = outline.map(
        (p) => new THREE.Vector2((p.x / w - 0.5) * width, (0.5 - p.y / h) * height),
      );

      // Muka depan & belakang. MeshBasicMaterial = warna asli foto, tanpa cahaya.
      const face = (mirrorUv = false) => {
        const geo = new THREE.ShapeGeometry(new THREE.Shape(points));
        const pos = geo.attributes.position;
        const uv = geo.attributes.uv;
        for (let i = 0; i < pos.count; i++) {
          const u = pos.getX(i) / width + 0.5;
          uv.setXY(i, mirrorUv ? 1 - u : u, pos.getY(i) / height + 0.5);
        }
        return geo;
      };

      const frontTex = texture(canvas);
      const front = new THREE.Mesh(
        face(),
        new THREE.MeshBasicMaterial({ map: frontTex, transparent: true, alphaTest: 0.5 }),
      );
      front.position.z = half;

      const backTex = texture(backImg ? prepare(backImg).canvas : woodCanvas(w, h));
      const back = new THREE.Mesh(face(true), new THREE.MeshBasicMaterial({ map: backTex }));
      back.rotation.y = Math.PI;
      // Cerminkan bentuk supaya tepinya pas dengan muka depan setelah diputar.
      back.geometry.scale(-1, 1, 1);
      (back.material as THREE.MeshBasicMaterial).side = THREE.DoubleSide;
      back.position.z = -half;

      // Sisi tebal papan, warnanya dibedakan per arah agar bentuknya terbaca.
      const positions: number[] = [];
      const colors: number[] = [];
      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        const b = points[(i + 1) % points.length];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const horizontal = Math.abs(dx) / (Math.hypot(dx, dy) || 1);
        const grain = 1 + Math.sin(i * 2.3) * 0.07;
        const color = new THREE.Color("#5a2e18")
          .lerp(new THREE.Color("#8a4c2a"), horizontal)
          .multiplyScalar(grain);
        const quad = [
          [a.x, a.y, half], [a.x, a.y, -half], [b.x, b.y, -half],
          [a.x, a.y, half], [b.x, b.y, -half], [b.x, b.y, half],
        ];
        for (const v of quad) {
          positions.push(...v);
          colors.push(color.r, color.g, color.b);
        }
      }
      const sideGeo = new THREE.BufferGeometry();
      sideGeo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      sideGeo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
      const sides = new THREE.Mesh(
        sideGeo,
        new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }),
      );

      group.add(front, back, sides);

      const resize = () => {
        const cw = mount.clientWidth;
        const ch = mount.clientHeight;
        if (!cw || !ch) return;
        renderer.setSize(cw, ch);
        camera.aspect = cw / ch;
        // Jarak kamera dihitung agar karya tidak terpotong pada sudut putar mana pun.
        const tan = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
        const byWidth = (width / 2) * Math.sqrt(1 + 1 / (tan * camera.aspect) ** 2);
        const byHeight = height / 2 / tan + width / 2;
        camera.position.z = Math.max(byWidth, byHeight) * FIT;
        camera.updateProjectionMatrix();
      };
      resize();
      const sizeObserver = new ResizeObserver(resize);
      sizeObserver.observe(mount);

      let visible = true;
      const viewObserver = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      viewObserver.observe(mount);

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let last = performance.now();

      const tick = (now: number) => {
        frame = requestAnimationFrame(tick);
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        if (!visible) return;

        const c = controls.current;
        if (!c.dragging) {
          if (c.releasedAt && now - c.releasedAt > RETURN_AFTER) {
            // Kembali ke tampak depan lewat jalan terpendek.
            const turn = Math.PI * 2;
            c.goalY = Math.round(c.rotY / turn) * turn;
            c.goalX = 0;
            c.velocity = 0;
            c.releasedAt = 0;
          } else if (c.idle && !reduced) c.goalY = Math.sin(now / 1800) * 0.28;
          else {
            c.goalY += c.velocity;
            c.velocity *= Math.pow(0.9, dt * 60);
          }
        }
        // Saat digeser, karya langsung mengikuti kursor.
        const ease = c.dragging ? 1 : 1 - Math.exp(-dt * 10);
        c.rotY += (c.goalY - c.rotY) * ease;
        c.rotX += (c.goalX - c.rotX) * ease;
        group.rotation.set(c.rotX, c.rotY, 0);
        renderer.render(scene, camera);

        // Bayangan lantai: menempel di bawah karya dan menyempit saat diputar.
        const shadow = shadowRef.current;
        if (shadow) {
          const view = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(FOV / 2));
          const wide = Math.abs(Math.cos(c.rotY)) * width + Math.abs(Math.sin(c.rotY)) * THICKNESS * 3;
          shadow.style.top = `${(0.5 + height / 2 / view) * 100}%`;
          shadow.style.width = `${(wide / (view * camera.aspect)) * 100}%`;
          shadow.style.opacity = "1";
        }
      };
      frame = requestAnimationFrame(tick);
      setStatus("ready");

      cleanup = () => {
        sizeObserver.disconnect();
        viewObserver.disconnect();
        for (const mesh of [front, back, sides]) {
          mesh.geometry.dispose();
          (mesh.material as THREE.Material).dispose();
        }
        frontTex.dispose();
        backTex.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })().catch((err) => {
      console.error(err);
      if (!disposed) setStatus("error");
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      cleanup();
    };
  }, [src, backSrc]);

  const takeOver = () => {
    const c = controls.current;
    c.idle = false;
    c.releasedAt = 0;
    c.velocity = 0;
    c.goalY = c.rotY;
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    moved.current = false;
    if (e.pointerType === "mouse") e.preventDefault(); // cegah seleksi & seret bawaan
    pointer.current = { id: e.pointerId, x: e.clientX, y: e.clientY, lastX: e.clientX, lastY: e.clientY };
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const p = pointer.current;
    if (!p || p.id !== e.pointerId) return;
    const c = controls.current;
    if (!moved.current) {
      const totalX = Math.abs(e.clientX - p.x);
      const totalY = Math.abs(e.clientY - p.y);
      if (Math.hypot(totalX, totalY) < DRAG_THRESHOLD) return;
      if (e.pointerType === "touch" && totalY > totalX) return; // sedang menggulir
      moved.current = true;
      takeOver();
      c.dragging = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const unit = (Math.PI * SPEED) / e.currentTarget.clientWidth;
    const dx = (e.clientX - p.lastX) * unit;
    c.goalY += dx;
    c.velocity = dx * 0.6;
    // Di HP, geser vertikal dipakai untuk menggulir halaman.
    if (e.pointerType !== "touch") {
      c.goalX = THREE.MathUtils.clamp(c.goalX + (e.clientY - p.lastY) * unit * 0.5, -MAX_TILT, MAX_TILT);
    }
    p.lastX = e.clientX;
    p.lastY = e.clientY;
  };

  const onPointerEnd = () => {
    pointer.current = null;
    const c = controls.current;
    if (c.dragging) c.releasedAt = performance.now();
    c.dragging = false;
  };

  // Cegah link pembungkus terbuka setelah karya digeser.
  const guardClick = (e: ReactMouseEvent) => {
    if (!moved.current) return;
    e.preventDefault();
    e.stopPropagation();
    moved.current = false;
  };

  const onKeyDown = (e: ReactKeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    takeOver();
    controls.current.goalY += e.key === "ArrowLeft" ? -0.35 : 0.35;
    controls.current.releasedAt = performance.now();
  };

  return (
    <div className={`w-full select-none overflow-hidden rounded-2xl bg-sand ${className}`} onDragStart={(e) => e.preventDefault()}>
      <div
        role="group"
        tabIndex={0}
        aria-label={`${alt}. Geser atau gunakan tombol panah keyboard untuk memutar.`}
        className="relative aspect-[4/3] max-h-[440px] w-full cursor-grab sm:aspect-[16/10] lg:max-h-[min(440px,56vh)] overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#7a3410] active:cursor-grabbing"
        style={{ touchAction: "pan-y" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onPointerLeave={() => !controls.current.dragging && onPointerEnd()}
        onLostPointerCapture={onPointerEnd}
        onClickCapture={guardClick}
        onKeyDown={onKeyDown}
      >
        {status !== "ready" && (
          <Image
            src={src}
            alt={alt}
            fill
            priority
            sizes="(min-width: 1024px) 58vw, 100vw"
            draggable={false}
            className="object-contain p-[12%]"
          />
        )}
        <div
          ref={shadowRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 h-[11%] -translate-x-1/2 -translate-y-[35%] rounded-[50%] opacity-0 blur-md"
          style={{
            background:
              "radial-gradient(closest-side, rgba(58,32,14,0.48), rgba(58,32,14,0.22) 60%, rgba(58,32,14,0))",
          }}
        />
        <div ref={mountRef} className="absolute inset-0" />
      </div>

    </div>
  );
}