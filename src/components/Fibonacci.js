import React, { useState, useEffect, useRef } from 'react';
import { site } from '../content';

const ROLES = site.roles.length ? site.roles : [''];

const PHI   = 1.618033988749895;
const FIBS  = [1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233];

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ─────────────────────────────────────────────────
   Fibonacci spiral, drawn like a plate in an old textbook.
   Logical canvas: 680×420 (≈ φ). Spiral eye at (490, 310).
   r(θ) = a · φ^(2θ/π), so r grows by φ every quarter turn.
   Colors come from the page's CSS variables, so it follows the theme.
───────────────────────────────────────────────── */
export function FibSpiral() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return; // canvas unavailable: leave the figure blank rather than crash the page
    const W = 680, H = 420;
    const CX = 490, CY = 310;
    const A = 12;
    const MAX_T = Math.PI * 3.13;

    // [x, y, side, n]
    const SQ = [
      [  0,   0, 420, 21],
      [420,   0, 260, 13],
      [520, 260, 160,  8],
      [420, 320, 100,  5],
      [420, 260,  60,  3],
      [480, 260,  40,  2],
      [500, 300,  20,  1],
      [480, 300,  20,  1],
    ];

    const pt = (th) => {
      const r = A * Math.pow(PHI, (2 * th) / Math.PI);
      return { x: CX + r * Math.cos(th), y: CY - r * Math.sin(th) };
    };

    let colors = {};
    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      colors = {
        rule:  cs.getPropertyValue('--rule-strong').trim(),
        faint: cs.getPropertyValue('--ink-faint').trim(),
        ink:   cs.getPropertyValue('--ink-soft').trim(),
        link:  cs.getPropertyValue('--link').trim(),
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const ease = (x) => 1 - Math.pow(1 - x, 3);

    const draw = (rev, travel) => {
      ctx.clearRect(0, 0, W, H);

      // squares
      ctx.lineWidth = 1;
      SQ.forEach(([x, y, s, n], i) => {
        const a = Math.min(Math.max(rev * SQ.length - i, 0), 1);
        if (!a) return;
        ctx.globalAlpha = a;
        ctx.strokeStyle = colors.rule;
        ctx.strokeRect(x + 0.5, y + 0.5, s - 1, s - 1);
        if (s >= 40) {
          ctx.fillStyle = colors.faint;
          ctx.font = `${Math.min(s * 0.09, 13)}px ui-monospace, Menlo, monospace`;
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
          ctx.fillText(String(n), x + 7, y + 6);
        }
      });
      ctx.globalAlpha = 1;

      // spiral
      const end = MAX_T * ease(rev);
      ctx.beginPath();
      for (let th = 0; th <= end; th += 0.02) {
        const { x, y } = pt(th);
        th === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.strokeStyle = colors.link;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // a single point walking the curve, once drawing is complete
      if (rev >= 1 && travel !== null) {
        const { x, y } = pt(travel);
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = colors.link;
        ctx.fill();
      }

      // caption in the plate corner
      ctx.fillStyle = colors.faint;
      ctx.font = `11px ui-monospace, Menlo, monospace`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';
      ctx.fillText('r(θ) = a·φ^(2θ/π)', W - 10, H - 8);
    };

    readColors();
    resize();

    // re-read colors when the theme changes
    const mo = new MutationObserver(() => {
      readColors();
      if (still) draw(1, null);
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    const still = prefersReducedMotion();
    let raf, t0 = null;

    if (still) {
      draw(1, null);
    } else {
      const frame = (ts) => {
        if (t0 === null) t0 = ts;
        const s = (ts - t0) / 1000;
        const rev = Math.min(s / 2.4, 1);
        // slow, steady walk outward along the curve, looping
        const travel = rev >= 1 ? ((s - 2.4) * 0.6) % MAX_T : null;
        draw(rev, travel);
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    }

    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="fib-canvas"
      role="img"
      aria-label="A golden spiral drawn through a tiling of Fibonacci squares, 1 through 21."
    />
  );
}

/* Fibonacci numbers appear one by one; the ratio of the last two converges to φ. */
export function FibSequence() {
  const [count, setCount] = useState(() => (prefersReducedMotion() ? FIBS.length : 2));

  useEffect(() => {
    if (count >= FIBS.length) return;
    const t = setTimeout(() => setCount((n) => n + 1), 420);
    return () => clearTimeout(t);
  }, [count]);

  const ratio  = FIBS[count - 1] / FIBS[count - 2];
  const isNear = Math.abs(ratio - PHI) < 0.002;

  return (
    <div className="fib-seq" aria-live="off">
      <div>
        {FIBS.slice(0, count).map((n, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span className="sep">, </span>}
            <span className={`n${i === count - 1 && count < FIBS.length ? ' new' : ''}`}>{n}</span>
          </React.Fragment>
        ))}
        {count < FIBS.length && <span className="sep">, …</span>}
      </div>
      <div className="fib-ratio">
        F({count - 1}) / F({count - 2}) ={' '}
        <span className={`val${isNear ? ' is-phi' : ''}`}>{ratio.toFixed(9)}</span>
        {isNear && <span> ≈ φ</span>}
      </div>
    </div>
  );
}

/* Gently types and erases a short list of descriptions. */
export function useTypedRoles() {
  const [roleIdx, setRoleIdx]     = useState(0);
  const [displayed, setDisplayed] = useState(() => (prefersReducedMotion() ? ROLES[0] : ''));
  const [deleting, setDeleting]   = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const full = ROLES[roleIdx];
    let t;
    if (!deleting) {
      if (displayed.length < full.length) {
        t = setTimeout(() => setDisplayed(full.slice(0, displayed.length + 1)), 85);
      } else {
        t = setTimeout(() => setDeleting(true), 2600);
      }
    } else if (displayed.length > 0) {
      t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % ROLES.length);
    }
    return () => clearTimeout(t);
  }, [displayed, deleting, roleIdx]);

  return displayed;
}
