"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { categoryLines, filterable, groups } from "@/lib/data";
import { useFilter } from "./FilterContext";

const cats = Object.keys(groups);

type Tile = {
  s: string;
  cv: HTMLCanvasElement;
  tex: THREE.CanvasTexture;
  mesh: THREE.Mesh;
  y: number;
  base: number;
  born: number;
  ph: number;
};
type Api = { setCat: (i: number) => void; redraw: () => void };

/** A low-poly presenter standing next to floating skill tiles. Pointer-reactive, theme-aware, reduced-motion safe. */
export default function SkillsScene({ onFail }: { onFail: () => void }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [cur, setCur] = useState(0);
  const { active, toggle } = useFilter();
  const activeRef = useRef(active);
  const toggleRef = useRef(toggle);
  const failRef = useRef(onFail);
  const api = useRef<Api>({ setCat: () => {}, redraw: () => {} });

  useEffect(() => {
    activeRef.current = active;
    toggleRef.current = toggle;
    failRef.current = onFail;
    api.current.redraw();
  }, [active, toggle, onFail]);

  useEffect(() => {
    const stage = stageRef.current;
    const cv = canvasRef.current;
    if (!stage || !cv) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    } catch {
      failRef.current();
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setClearColor(0, 0);

    const css = (n: string) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
    const now = () => performance.now() / 1000;
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8a8a, 2.8));
    const sun = new THREE.DirectionalLight(0xffffff, 2.2);
    sun.position.set(3, 6, 6);
    scene.add(sun);

    /* ---- presenter ---- */
    const mat = (color: number, rough = 0.7) => new THREE.MeshStandardMaterial({ color, roughness: rough });
    const skin = mat(0x8a5a3c), shirt = mat(0xe0a020, 0.85), pants = mat(0x23262f, 0.85);
    const hairM = mat(0x14110e, 0.9), shoe = mat(0xf4f4ef, 0.6), ink = mat(0x15130f, 0.5);
    const figure = new THREE.Group();
    scene.add(figure);
    const add = (g: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D = figure) => {
      const o = new THREE.Mesh(g, m);
      o.position.set(x, y, z);
      parent.add(o);
      return o;
    };
    [-0.2, 0.2].forEach((x) => {
      add(new THREE.CylinderGeometry(0.17, 0.15, 1.1, 16), pants, x, 0.7, 0);
      add(new THREE.BoxGeometry(0.36, 0.16, 0.56), shoe, x, 0.1, 0.09);
    });
    add(new THREE.CylinderGeometry(0.46, 0.4, 1.15, 24), shirt, 0, 1.78, 0);
    add(new THREE.CylinderGeometry(0.14, 0.14, 0.22, 14), skin, 0, 2.42, 0);
    add(new THREE.TorusGeometry(0.15, 0.04, 8, 20), shirt, 0, 2.36, 0).rotation.x = Math.PI / 2;
    const head = new THREE.Group();
    head.position.set(0, 2.85, 0);
    figure.add(head);
    add(new THREE.SphereGeometry(0.38, 32, 24), skin, 0, 0, 0, head).scale.y = 1.1;
    add(new THREE.SphereGeometry(0.4, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.46), hairM, 0, 0.04, -0.02, head).scale.y = 1.05;
    [-1, 1].forEach((s) => {
      add(new THREE.SphereGeometry(0.07, 12, 10), skin, s * 0.38, 0, 0, head);
      add(new THREE.SphereGeometry(0.045, 12, 10), ink, s * 0.14, 0.04, 0.35, head);
      add(new THREE.TorusGeometry(0.105, 0.014, 8, 24), ink, s * 0.14, 0.04, 0.365, head);
    });
    add(new THREE.BoxGeometry(0.07, 0.015, 0.015), ink, 0, 0.05, 0.37, head);
    add(new THREE.SphereGeometry(0.04, 12, 10), skin, 0, -0.03, 0.385, head);
    add(new THREE.TorusGeometry(0.075, 0.014, 8, 16, Math.PI), ink, 0, -0.12, 0.355, head).rotation.z = Math.PI;
    const makeArm = (side: number) => {
      const a = new THREE.Group();
      a.position.set(side * 0.56, 2.24, 0);
      figure.add(a);
      add(new THREE.SphereGeometry(0.17, 16, 12), shirt, 0, 0, 0, a);
      add(new THREE.CylinderGeometry(0.13, 0.115, 0.62, 14), shirt, 0, -0.33, 0, a);
      const f = new THREE.Group();
      f.position.set(0, -0.64, 0);
      a.add(f);
      add(new THREE.CylinderGeometry(0.1, 0.085, 0.58, 14), skin, 0, -0.28, 0, f);
      add(new THREE.SphereGeometry(0.105, 14, 12), skin, 0, -0.6, 0, f);
      return { a, f };
    };
    const armL = makeArm(-1), armR = makeArm(1);
    armL.a.rotation.z = -0.25;
    armL.f.rotation.z = 1.1;
    const plat = add(new THREE.CylinderGeometry(1.6, 1.7, 0.16, 48), mat(0xcccccc, 0.8), 0, -0.08, 0) as THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
    const ring = add(new THREE.TorusGeometry(1.62, 0.025, 8, 72), new THREE.MeshBasicMaterial({ color: 0x888888 }), 0, 0.01, 0) as THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
    ring.rotation.x = Math.PI / 2;

    /* ---- skill tiles ---- */
    const group = new THREE.Group();
    scene.add(group);
    const plane = new THREE.PlaneGeometry(1, 0.3125);
    let tiles: Tile[] = [];
    let idx = 0, auto = !calm, wave = 0, vis = false, seen = false, raf = 0;
    let mobile = false, px = 0, py = 0, inside = false, hov: Tile | null = null, ly = 2, last = now();

    const draw = (t: Tile) => {
      const x = t.cv.getContext("2d");
      if (!x) return;
      const on = activeRef.current === t.s, ok = filterable.includes(t.s);
      const w = 512, h = 160, p = 6, r = 40;
      const family = css("--f-display") || "Impact";
      x.clearRect(0, 0, w, h);
      x.beginPath();
      x.moveTo(p + r, p);
      x.arcTo(w - p, p, w - p, h - p, r);
      x.arcTo(w - p, h - p, p, h - p, r);
      x.arcTo(p, h - p, p, p, r);
      x.arcTo(p, p, w - p, p, r);
      x.closePath();
      x.fillStyle = on ? css("--accent") : css("--surface");
      x.fill();
      x.lineWidth = 4;
      x.strokeStyle = on ? css("--accent") : css("--line");
      x.stroke();
      let fs = 66;
      x.textBaseline = "middle";
      do {
        x.font = `400 ${fs}px ${family}, Impact, sans-serif`;
        fs -= 2;
      } while (x.measureText(t.s).width > (ok ? 360 : 410) && fs > 24);
      x.fillStyle = on ? css("--accent-ink") : css("--ink");
      x.fillText(t.s, 40, 84);
      if (ok) {
        x.beginPath();
        x.arc(456, 80, 10, 0, 7);
        x.fillStyle = css("--ok");
        x.fill();
      }
      t.tex.needsUpdate = true;
    };

    const buildTiles = () => {
      tiles.forEach((t) => {
        t.tex.dispose();
        (t.mesh.material as THREE.Material).dispose();
        group.remove(t.mesh);
      });
      tiles = [];
      const names = groups[cats[idx]];
      const n = names.length, cols = mobile ? 2 : 3, rows = Math.ceil(n / cols);
      const sw = mobile ? 2.05 : 2.5, sh = mobile ? 0.82 : 0.98, tw = mobile ? 1.9 : 2.3;
      names.forEach((s, i) => {
        const r = Math.floor(i / cols), c = i % cols, inRow = Math.min(cols, n - r * cols);
        const cvs = document.createElement("canvas");
        cvs.width = 512;
        cvs.height = 160;
        const tex = new THREE.CanvasTexture(cvs);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        const mesh = new THREE.Mesh(plane, new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
        const x = (c - (inRow - 1) / 2) * sw + (mobile ? 0 : 2.3);
        const y = (mobile ? 4.6 : 2.2) + ((rows - 1) / 2 - r) * sh;
        mesh.position.set(x, y, 0);
        group.add(mesh);
        const t: Tile = { s, cv: cvs, tex, mesh, y, base: tw, born: now() + 0.05 + i * 0.07, ph: Math.random() * 6 };
        draw(t);
        tiles.push(t);
      });
    };

    const fit = () => {
      const w = stage.clientWidth, h = stage.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      const m = w < 700, flip = m !== mobile;
      mobile = m;
      const needW = m ? 5.8 : 12.2, needH = m ? 8.4 : 6.2;
      ly = m ? 2.6 : 2.0;
      const tn = Math.tan((cam.fov * Math.PI) / 360);
      cam.position.set(0, ly, Math.max(needH / (2 * tn), needW / (2 * tn * cam.aspect)));
      cam.updateProjectionMatrix();
      figure.position.x = m ? -1.3 : -3.7;
      figure.scale.setScalar(m ? 0.8 : 1);
      if (flip || !tiles.length) buildTiles();
    };

    const refresh = () => {
      plat.material.color.set(css("--soft"));
      ring.material.color.set(css("--accent"));
      tiles.forEach(draw);
    };

    const setCat = (i: number) => {
      idx = i;
      setCur(i);
      if (!calm) wave = 1;
      buildTiles();
    };

    const ease = (p: number) => {
      const c1 = 1.70158, c3 = c1 + 1;
      return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2);
    };
    const rc = new THREE.Raycaster();
    const mv = new THREE.Vector2();

    const frame = () => {
      if (!vis) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(frame);
      const t = now(), dt = Math.min(t - last, 0.05), k = calm ? 0 : 1;
      last = t;
      wave = Math.max(0, wave - dt * 1.1);
      figure.position.y = Math.sin(t * 1.6) * 0.025 * k;
      armR.a.rotation.z = (mobile ? 2 : 1.35) + Math.sin(t * 2.2) * 0.1 * k + wave * 0.7;
      armR.f.rotation.z = 0.5 + Math.sin(t * 2.2 + 1) * 0.12 * k + wave * 0.3;
      figure.rotation.y += ((mobile ? 0.25 : 0.45) + px * 0.15 - figure.rotation.y) * 0.08;
      head.rotation.y += (px * 0.35 - head.rotation.y) * 0.1;
      head.rotation.x += (-py * 0.2 - head.rotation.x) * 0.1;
      cam.position.x += (px * 0.5 - cam.position.x) * 0.05;
      cam.lookAt(0, ly, 0);
      let h: Tile | null = null;
      if (inside) {
        rc.setFromCamera(mv, cam);
        const hit = rc.intersectObjects(tiles.map((o) => o.mesh))[0];
        if (hit) h = tiles.find((o) => o.mesh === hit.object) ?? null;
      }
      if (h !== hov) {
        hov = h;
        stage.style.cursor = h ? "pointer" : "";
      }
      tiles.forEach((o) => {
        const p = Math.min(Math.max((t - o.born) / 0.6, 0), 1);
        const s = calm ? 1 : ease(p);
        const sc = Math.max(o.base * s * (o === hov ? 1.08 : 1), 0.001);
        o.mesh.scale.set(sc, sc, 1);
        o.mesh.position.y = o.y + Math.sin(t * 1.2 + o.ph) * 0.05 * k;
        o.mesh.rotation.y = Math.sin(t * 0.8 + o.ph) * 0.06 * k;
      });
      renderer.render(scene, cam);
    };

    /* ---- events ---- */
    const onMove = (e: PointerEvent) => {
      const b = cv.getBoundingClientRect();
      mv.set(((e.clientX - b.left) / b.width) * 2 - 1, -(((e.clientY - b.top) / b.height) * 2 - 1));
      px = mv.x;
      py = mv.y;
      inside = true;
    };
    const onLeave = () => {
      inside = false;
      px = py = 0;
    };
    const onClick = () => {
      if (!hov) return;
      auto = false;
      if (filterable.includes(hov.s)) toggleRef.current(hov.s);
    };
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    cv.addEventListener("click", onClick);

    const themeTimer = () => window.setTimeout(refresh, 60);
    const mo = new MutationObserver(themeTimer);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const mq = matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", themeTimer);
    const family = css("--f-display");
    if (document.fonts && family) document.fonts.load(`400 40px ${family}`).then(refresh).catch(() => {});

    const ro = new ResizeObserver(fit);
    ro.observe(stage);
    const io = new IntersectionObserver(
      (es) => {
        vis = es[0].isIntersecting;
        if (!vis) return;
        if (!seen) {
          seen = true;
          wave = calm ? 0 : 1;
          buildTiles();
        }
        last = now();
        if (!raf) frame();
      },
      { threshold: 0.1 },
    );
    io.observe(stage);
    const timer = window.setInterval(() => {
      if (auto && vis) setCat((idx + 1) % cats.length);
    }, 6500);

    api.current = {
      setCat: (i) => {
        auto = false;
        setCat(i);
      },
      redraw: () => tiles.forEach(draw),
    };
    fit();
    refresh();

    return () => {
      cancelAnimationFrame(raf);
      clearInterval(timer);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      mq.removeEventListener("change", themeTimer);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      cv.removeEventListener("click", onClick);
      tiles.forEach((t) => t.tex.dispose());
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const material = m.material as THREE.Material | THREE.Material[] | undefined;
        (Array.isArray(material) ? material : material ? [material] : []).forEach((x) => x.dispose());
      });
      renderer.dispose();
      api.current = { setCat: () => {}, redraw: () => {} };
    };
  }, []);

  return (
    <div className="stage3d" ref={stageRef}>
      <canvas ref={canvasRef} aria-hidden="true" />
      <div className="bubble pop mb-15" key={cur} aria-live="polite">{categoryLines[cats[cur]]}</div>
      <div className="cats" role="group" aria-label="Skill categories">
        {cats.map((c, i) => (
          <button key={c} className="chip" aria-pressed={cur === i} onClick={() => api.current.setCat(i)}>{c}</button>
        ))}
      </div>
    </div>
  );
}
