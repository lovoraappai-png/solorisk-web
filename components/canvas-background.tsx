'use client';

import React, { useEffect, useRef } from 'react';

export function CanvasBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let f: any;
    let lines: any[] = [];
    let pos = { x: 0, y: 0 };
    const E = {
      debug: true,
      friction: 0.5,
      trails: 80,
      size: 50,
      dampening: 0.025,
      tension: 0.99,
    };

    function Node() {
      // @ts-ignore
      this.x = 0;
      // @ts-ignore
      this.y = 0;
      // @ts-ignore
      this.vy = 0;
      // @ts-ignore
      this.vx = 0;
    }

    // @ts-ignore
    function Oscillator(e) {
      // @ts-ignore
      this.init(e || {});
    }

    Oscillator.prototype = {
      init: function (e: any) {
        this.phase = e.phase || 0;
        this.offset = e.offset || 0;
        this.frequency = e.frequency || 0.001;
        this.amplitude = e.amplitude || 1;
        this.value = 0;
      },
      update: function () {
        this.phase += this.frequency;
        this.value = this.offset + Math.sin(this.phase) * this.amplitude;
        return this.value;
      },
    };

    // @ts-ignore
    function Line(e) {
      // @ts-ignore
      this.init(e || {});
    }

    Line.prototype = {
      init: function (e: any) {
        this.spring = e.spring + 0.1 * Math.random() - 0.05;
        this.friction = E.friction + 0.01 * Math.random() - 0.005;
        this.nodes = [];
        for (let t, n = 0; n < E.size; n++) {
          t = new (Node as any)();
          t.x = pos.x;
          t.y = pos.y;
          this.nodes.push(t);
        }
      },
      update: function () {
        let e = this.spring;
        let t = this.nodes[0];
        t.vx += (pos.x - t.x) * e;
        t.vy += (pos.y - t.y) * e;
        for (let n, i = 0, a = this.nodes.length; i < a; i++) {
          t = this.nodes[i];
          if (0 < i) {
            n = this.nodes[i - 1];
            t.vx += (n.x - t.x) * e;
            t.vy += (n.y - t.y) * e;
            t.vx += n.vx * E.dampening;
            t.vy += n.vy * E.dampening;
          }
          t.vx *= this.friction;
          t.vy *= this.friction;
          t.x += t.vx;
          t.y += t.vy;
          e *= E.tension;
        }
      },
      draw: function () {
        let e, t, n = this.nodes[0].x, i = this.nodes[0].y;
        ctx!.beginPath();
        ctx!.moveTo(n, i);
        let a;
        for (a = 1; a < this.nodes.length - 2; a++) {
          e = this.nodes[a];
          t = this.nodes[a + 1];
          n = 0.5 * (e.x + t.x);
          i = 0.5 * (e.y + t.y);
          ctx!.quadraticCurveTo(e.x, e.y, n, i);
        }
        e = this.nodes[a];
        t = this.nodes[a + 1];
        ctx!.quadraticCurveTo(e.x, e.y, t.x, t.y);
        ctx!.stroke();
        ctx!.closePath();
      },
    };

    function onMousemove(e: any) {
      function o() {
        lines = [];
        for (let e = 0; e < E.trails; e++) {
          lines.push(new (Line as any)({ spring: 0.45 + (e / E.trails) * 0.025 }));
        }
      }
      function c(e: any) {
        if (e.touches) {
          pos.x = e.touches[0].pageX;
          pos.y = e.touches[0].pageY;
        } else {
          pos.x = e.clientX;
          pos.y = e.clientY;
        }
        // e.preventDefault(); // Removed to avoid blocking scroll
      }
      function l(e: any) {
        if (e.touches.length === 1) {
          pos.x = e.touches[0].pageX;
          pos.y = e.touches[0].pageY;
        }
      }

      window.removeEventListener('mousemove', onMousemove);
      window.removeEventListener('touchstart', onMousemove);
      window.addEventListener('mousemove', c);
      window.addEventListener('touchmove', c);
      window.addEventListener('touchstart', l);
      
      c(e);
      o();
      render();
    }

    let running = true;
    let frame = 1;

    function render() {
      if (running) {
        ctx!.globalCompositeOperation = 'source-over';
        ctx!.clearRect(0, 0, canvas.width, canvas.height);
        ctx!.globalCompositeOperation = 'lighter';
        ctx!.strokeStyle = 'hsla(' + Math.round(f.update()) + ',100%,50%,0.025)';
        ctx!.lineWidth = 10;
        for (let e, t = 0; t < E.trails; t++) {
          e = lines[t];
          if (e) {
            e.update();
            e.draw();
          }
        }
        frame++;
        window.requestAnimationFrame(render);
      }
    }

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    f = new (Oscillator as any)({
      phase: Math.random() * 2 * Math.PI,
      amplitude: 85,
      frequency: 0.0015,
      offset: 285,
    });

    window.addEventListener('mousemove', onMousemove);
    window.addEventListener('touchstart', onMousemove);
    window.addEventListener('resize', resizeCanvas);
    
    resizeCanvas();

    return () => {
      running = false;
      window.removeEventListener('mousemove', onMousemove);
      window.removeEventListener('touchstart', onMousemove);
      window.removeEventListener('resize', resizeCanvas);
      // Clean up other added listeners if any
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 w-full h-full pointer-events-none -z-10 opacity-50"
    />
  );
}
