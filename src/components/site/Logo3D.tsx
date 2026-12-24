/* O símbolo da MAXEASE em 3D (WebGL, sem biblioteca): as duas peças chegam e se encaixam,
   acompanham o cursor e se abrem em camadas quando o mouse passa por cima ou a página rola. */
import { useEffect, useRef, useState } from "react";
import { MARK_ARROW, MARK_BAR } from "./Logo";

type P = [number, number];

const points = (d: string): P[] => {
  const n = d.match(/[\d.]+/g)!.map(Number);
  const out: P[] = [];
  for (let i = 0; i < n.length; i += 2) out.push([(n[i] - 316.5) / 180, (199.5 - n[i + 1]) / 180]);
  return out;
};

const cross = (a: P, b: P, c: P) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);

/* corta o polígono em triângulos (ear clipping) */
function triangulate(p: P[]): P[] {
  const area = p.reduce(
    (s, a, i) => s + a[0] * p[(i + 1) % p.length][1] - p[(i + 1) % p.length][0] * a[1],
    0,
  );
  const v = area < 0 ? [...p].reverse() : [...p];
  const tris: P[] = [];
  let guard = 500;
  while (v.length > 3 && guard--) {
    for (let i = 0; i < v.length; i++) {
      const a = v[(i + v.length - 1) % v.length];
      const b = v[i];
      const c = v[(i + 1) % v.length];
      if (cross(a, b, c) <= 0) continue;
      const inside = v.some(
        (q) =>
          q !== a &&
          q !== b &&
          q !== c &&
          cross(a, b, q) >= 0 &&
          cross(b, c, q) >= 0 &&
          cross(c, a, q) >= 0,
      );
      if (inside) continue;
      tris.push(a, b, c);
      v.splice(i, 1);
      break;
    }
  }
  tris.push(v[0], v[1], v[2]);
  return tris;
}

const VS = `
attribute vec3 p; attribute vec3 n;
uniform vec2 rot; uniform vec3 off; uniform float depth, scale, aspect, zoom;
varying vec3 vn; varying vec3 vp;
mat3 R(){ float cy=cos(rot.y), sy=sin(rot.y), cx=cos(rot.x), sx=sin(rot.x);
  return mat3(1.,0.,0., 0.,cx,sx, 0.,-sx,cx) * mat3(cy,0.,-sy, 0.,1.,0., sy,0.,cy); }
void main(){
  vec3 q = vec3(p.xy*scale, p.z*depth) + off;
  vec3 w = R()*q; vn = R()*n; vp = q;
  float k = zoom/(4.0 - w.z);
  gl_Position = vec4(w.x*k/aspect, w.y*k, -w.z*.2, 1.);
}`;

const FS = `
precision mediump float;
varying vec3 vn; varying vec3 vp;
uniform float t, alpha, mode;
void main(){
  if (mode > 1.5) { gl_FragColor = vec4(vec3(.31,.49,1.)*alpha, alpha); return; }
  vec3 N = normalize(vn);
  vec3 L = normalize(vec3(-.5,.7,.8));
  float d = max(dot(N,L), 0.);
  float spec = pow(max(dot(reflect(-L,N), vec3(0.,0.,1.)),0.), 18.);
  float face = step(.5, abs(N.z));
  float sweep = smoothstep(.22, 0., abs(vp.x + vp.y*.6 - (mod(t*.55, 5.0) - 2.5)));
  vec3 front = mix(vec3(.55,.68,1.), vec3(.98,.99,1.), clamp(vp.y*.45+.62,0.,1.)) * (.78+.22*d);
  vec3 side  = mix(vec3(.03,.09,.42), vec3(.16,.42,1.), d) + spec*.5;
  vec3 core  = mix(vec3(.05,.18,.75), vec3(.25,.48,1.), clamp(vp.x*.5+.5,0.,1.));
  vec3 c = mix(side, mode > .5 ? core*(.8+.2*d) : front, face);
  c += sweep * vec3(.35,.5,1.) * (mode > .5 ? .7 : .45) + spec*.18;
  gl_FragColor = vec4(c*alpha, alpha);
}`;

export function Logo3D({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl", { antialias: true, premultipliedAlpha: true });
    if (!gl) return setFallback(true);
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const prog = gl.createProgram()!;
    for (const [type, src] of [
      [gl.VERTEX_SHADER, VS],
      [gl.FRAGMENT_SHADER, FS],
    ] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(prog, s);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return setFallback(true);
    gl.useProgram(prog);

    const buffer = (data: number[]) => {
      const b = gl.createBuffer()!;
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
      return { b, count: data.length / 6 };
    };
    const pieces = [MARK_BAR, MARK_ARROW].map((d) => {
      const poly = points(d);
      const solid: number[] = [];
      const tris = triangulate(poly);
      for (const [x, y] of tris) solid.push(x, y, 1, 0, 0, 1);
      for (const [x, y] of tris) solid.push(x, y, -1, 0, 0, -1);
      const sign = Math.sign(
        poly.reduce(
          (s, a, i) =>
            s + a[0] * poly[(i + 1) % poly.length][1] - poly[(i + 1) % poly.length][0] * a[1],
          0,
        ),
      );
      poly.forEach((a, i) => {
        const b = poly[(i + 1) % poly.length];
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        const nx = (sign * (b[1] - a[1])) / len;
        const ny = (-sign * (b[0] - a[0])) / len;
        const v = (q: P, z: number) => solid.push(q[0], q[1], z, nx, ny, 0);
        v(a, 1);
        v(b, 1);
        v(b, -1);
        v(a, 1);
        v(b, -1);
        v(a, -1);
      });
      const line: number[] = [];
      for (const [x, y] of poly) line.push(x, y, 0, 0, 0, 1);
      return { solid: buffer(solid), line: buffer(line) };
    });

    const aP = gl.getAttribLocation(prog, "p");
    const aN = gl.getAttribLocation(prog, "n");
    gl.enableVertexAttribArray(aP);
    gl.enableVertexAttribArray(aN);
    const bind = (b: WebGLBuffer) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.vertexAttribPointer(aP, 3, gl.FLOAT, false, 24, 0);
      gl.vertexAttribPointer(aN, 3, gl.FLOAT, false, 24, 12);
    };
    const U = (n: string) => gl.getUniformLocation(prog, n);
    const u = {
      rot: U("rot"),
      off: U("off"),
      depth: U("depth"),
      scale: U("scale"),
      aspect: U("aspect"),
      zoom: U("zoom"),
      t: U("t"),
      alpha: U("alpha"),
      mode: U("mode"),
    };
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    let mx = 0,
      my = 0,
      over = false,
      open = 0,
      rx = 0,
      ry = 0;
    let visible = true,
      raf = 0,
      start = performance.now();

    const draw = (now: number) => {
      const t = calm ? 6 : (now - start) / 1000;
      const dpr = Math.min(devicePixelRatio || 1, 1.75);
      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      const aspect = w / h || 1;
      const scrolled = Math.min(1, Math.max(0, scrollY / (innerHeight * 0.8)));
      open += (Math.max(over ? 1 : 0, scrolled) - open) * 0.07;
      ry += (mx * 0.55 + Math.sin(t * 0.45) * 0.22 + open * 0.55 - ry) * 0.06;
      rx += (-my * 0.3 + Math.sin(t * 0.33) * 0.07 - rx) * 0.06;
      const intro = calm ? 0 : Math.pow(1 - Math.min(1, t / 2.2), 3);

      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(u.aspect, aspect);
      gl.uniform1f(u.zoom, 2.55 * Math.min(1, aspect * 1.05));
      gl.uniform1f(u.t, t);

      // contornos que saem do símbolo, como ondas
      gl.disable(gl.DEPTH_TEST);
      gl.uniform1f(u.mode, 2);
      gl.uniform1f(u.depth, 0);
      gl.uniform2f(u.rot, rx * 0.6, ry * 0.6);
      for (let i = 0; i < 6; i++) {
        const k = (i / 6 + t * 0.055) % 1;
        gl.uniform1f(u.scale, 1 + k * 1.15);
        gl.uniform1f(u.alpha, Math.sin(k * Math.PI) * 0.34 * (1 - intro));
        gl.uniform3f(u.off, 0, 0, -0.5 - k * 0.5);
        for (const p of pieces) {
          bind(p.line.b);
          gl.drawArrays(gl.LINE_LOOP, 0, p.line.count);
        }
      }

      gl.enable(gl.DEPTH_TEST);
      gl.uniform2f(u.rot, rx, ry);
      const layers =
        open > 0.02
          ? [
              { z: -0.62 * open, depth: 0.04, mode: 1, alpha: 0.55 },
              { z: 0, depth: 0.16 - open * 0.11, mode: 1, alpha: 0.96 },
              { z: 0.62 * open, depth: 0.04, mode: 0, alpha: 0.96 },
            ]
          : [{ z: 0, depth: 0.17, mode: 0, alpha: 1 }];
      for (const layer of layers) {
        pieces.forEach((p, i) => {
          const dir = i === 0 ? 1 : -1;
          gl.uniform1f(u.mode, layer.mode);
          gl.uniform1f(u.alpha, layer.alpha * (1 - intro));
          gl.uniform1f(u.depth, layer.depth);
          gl.uniform1f(u.scale, 1);
          gl.uniform3f(
            u.off,
            dir * (intro * 1.8 + open * 0.05),
            dir * (intro * 1.1 + open * 0.05),
            layer.z + dir * intro * 1.2,
          );
          bind(p.solid.b);
          gl.drawArrays(gl.TRIANGLES, 0, p.solid.count);
        });
      }
    };

    const loop = (now: number) => {
      draw(now);
      if (visible && !calm) raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX / innerWidth - 0.5;
      my = e.clientY / innerHeight - 0.5;
      const r = canvas.getBoundingClientRect();
      over =
        Math.abs(e.clientX - r.left - r.width / 2) < r.width * 0.28 &&
        Math.abs(e.clientY - r.top - r.height / 2) < r.height * 0.3;
    };
    addEventListener("pointermove", move, { passive: true });
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener("pointermove", move);
    };
  }, []);

  if (fallback)
    return (
      <svg className={className} viewBox="120 0 395 400" aria-hidden="true">
        <path fill="#fff" d={MARK_BAR} />
        <path fill="#fff" d={MARK_ARROW} />
      </svg>
    );
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
