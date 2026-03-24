'use client';

import { useEffect, useRef, useCallback } from 'react';
import { useTheme } from './ThemeProvider';

interface Star {
    x: number;
    y: number;
    size: number;
    opacity: number;
    twinkleSpeed: number;
    twinkleOffset: number;
    driftX: number;
    driftY: number;
}

type StreakType = 'comet' | 'shootingStar' | 'satellite';

interface Streak {
    type: StreakType;
    x: number;
    y: number;
    speed: number;
    length: number;
    opacity: number;
    angle: number;          // radians — same general direction as stars
    size: number;
    life: number;           // frames remaining
    maxLife: number;
    tailColor: string;
}

export function StarField() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const starsRef = useRef<Star[]>([]);
    const streaksRef = useRef<Streak[]>([]);
    const animFrameRef = useRef<number>(0);
    const { theme } = useTheme();

    /* ── Initialise stars ──────────────────────────────────────────── */
    const initStars = useCallback((width: number, height: number) => {
        const count = 65;
        const stars: Star[] = [];
        for (let i = 0; i < count; i++) {
            stars.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size: Math.random() * 2 + 0.5,
                opacity: Math.random() * 0.6 + 0.2,
                twinkleSpeed: Math.random() * 0.015 + 0.005,
                twinkleOffset: Math.random() * Math.PI * 2,
                // drift: top-right → bottom-left
                driftX: -(Math.random() * 0.15 + 0.05),
                driftY: Math.random() * 0.1 + 0.03,
            });
        }
        starsRef.current = stars;
    }, []);

    /* ── Spawn a random streak ─────────────────────────────────────── */
    const spawnStreak = useCallback((w: number, h: number) => {
        const types: StreakType[] = ['comet', 'shootingStar', 'satellite'];
        const type = types[Math.floor(Math.random() * types.length)];

        // Same general direction as stars (top-right → bottom-left)
        // Angle range: roughly 200°-230° (π+20° to π+50°)
        const angle = Math.PI + (Math.random() * 0.5 + 0.35);

        let speed: number, length: number, size: number, maxLife: number, tailColor: string;

        switch (type) {
            case 'shootingStar':
                speed = 4 + Math.random() * 4;
                length = 60 + Math.random() * 60;
                size = 1.5 + Math.random();
                maxLife = 40 + Math.random() * 30;
                tailColor = 'rgba(255,255,255,';
                break;
            case 'comet':
                speed = 2 + Math.random() * 2;
                length = 80 + Math.random() * 80;
                size = 2.5 + Math.random();
                maxLife = 80 + Math.random() * 60;
                tailColor = 'rgba(222,15,102,';  // accent / magenta
                break;
            case 'satellite':
                speed = 1 + Math.random() * 1.5;
                length = 15 + Math.random() * 10;
                size = 1.2 + Math.random() * 0.5;
                maxLife = 200 + Math.random() * 150;
                tailColor = 'rgba(200,200,255,';
                break;
        }

        // Start from the top or right edge
        let x: number, y: number;
        if (Math.random() > 0.5) {
            // top edge
            x = Math.random() * w;
            y = -20;
        } else {
            // right edge
            x = w + 20;
            y = Math.random() * h * 0.5;
        }

        streaksRef.current.push({
            type,
            x,
            y,
            speed,
            length,
            opacity: 0.8 + Math.random() * 0.2,
            angle,
            size,
            life: maxLife,
            maxLife,
            tailColor,
        });
    }, []);

    useEffect(() => {
        if (theme !== 'dark') {
            const canvas = canvasRef.current;
            if (canvas) {
                const ctx = canvas.getContext('2d');
                if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
            cancelAnimationFrame(animFrameRef.current);
            return;
        }

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const resize = () => {
            const dpr = window.devicePixelRatio;
            const rect = canvas.getBoundingClientRect();
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            if (starsRef.current.length === 0) {
                initStars(rect.width, rect.height);
            }
        };
        resize();

        if (starsRef.current.length === 0) {
            initStars(canvas.getBoundingClientRect().width, canvas.getBoundingClientRect().height);
        }

        window.addEventListener('resize', resize);

        let time = 0;
        const animate = () => {
            time += 1;
            const rect = canvas.getBoundingClientRect();
            const w = rect.width;
            const h = rect.height;
            ctx.clearRect(0, 0, w, h);

            /* ── Draw stars ────────────────────────────────────────── */
            starsRef.current.forEach((star) => {
                star.x += star.driftX;
                star.y += star.driftY;

                if (star.x < -10) star.x = w + 10;
                if (star.y > h + 10) star.y = -10;
                if (star.x > w + 10) star.x = -10;
                if (star.y < -10) star.y = h + 10;

                const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset);
                const alpha = star.opacity + twinkle * 0.3;

                ctx.beginPath();
                ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0, Math.min(1, alpha))})`;
                ctx.fill();

                // Glow for larger stars
                if (star.size > 1.2) {
                    ctx.beginPath();
                    ctx.arc(star.x, star.y, star.size * 2.5, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0, alpha * 0.12)})`;
                    ctx.fill();
                }
            });

            /* ── Randomly spawn streaks ────────────────────────────── */
            if (Math.random() < 0.008) {
                spawnStreak(w, h);
            }

            /* ── Draw & update streaks ─────────────────────────────── */
            streaksRef.current = streaksRef.current.filter((s) => {
                s.x += Math.cos(s.angle) * s.speed;
                s.y += Math.sin(s.angle) * s.speed;
                s.life -= 1;

                // Fade in/out
                const lifeRatio = s.life / s.maxLife;
                const fadeOpacity = lifeRatio > 0.8
                    ? (1 - lifeRatio) / 0.2     // fade in first 20%
                    : lifeRatio < 0.2
                        ? lifeRatio / 0.2          // fade out last 20%
                        : 1;
                const alpha = s.opacity * fadeOpacity;

                if (s.type === 'satellite') {
                    // Satellite: steady dot with short faint trail
                    ctx.beginPath();
                    ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(200, 200, 255, ${alpha * 0.9})`;
                    ctx.fill();

                    // short trail
                    const tailX = s.x - Math.cos(s.angle) * s.length;
                    const tailY = s.y - Math.sin(s.angle) * s.length;
                    const grad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
                    grad.addColorStop(0, `${s.tailColor}${alpha * 0.4})`);
                    grad.addColorStop(1, `${s.tailColor}0)`);
                    ctx.beginPath();
                    ctx.moveTo(s.x, s.y);
                    ctx.lineTo(tailX, tailY);
                    ctx.strokeStyle = grad;
                    ctx.lineWidth = s.size * 0.6;
                    ctx.stroke();

                    // occasional blink
                    if (Math.sin(time * 0.15) > 0.7) {
                        ctx.beginPath();
                        ctx.arc(s.x, s.y, s.size * 2, 0, Math.PI * 2);
                        ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.3})`;
                        ctx.fill();
                    }
                } else {
                    // Shooting star / comet: bright head + tail
                    const tailX = s.x - Math.cos(s.angle) * s.length;
                    const tailY = s.y - Math.sin(s.angle) * s.length;

                    // Tail gradient
                    const grad = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
                    grad.addColorStop(0, `${s.tailColor}${alpha * 0.8})`);
                    grad.addColorStop(0.4, `${s.tailColor}${alpha * 0.3})`);
                    grad.addColorStop(1, `${s.tailColor}0)`);

                    ctx.beginPath();
                    ctx.moveTo(s.x, s.y);
                    ctx.lineTo(tailX, tailY);
                    ctx.strokeStyle = grad;
                    ctx.lineWidth = s.size;
                    ctx.lineCap = 'round';
                    ctx.stroke();

                    // Bright head
                    ctx.beginPath();
                    ctx.arc(s.x, s.y, s.size * 1.2, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
                    ctx.fill();

                    // Head glow
                    ctx.beginPath();
                    ctx.arc(s.x, s.y, s.size * 3, 0, Math.PI * 2);
                    ctx.fillStyle = `${s.tailColor}${alpha * 0.2})`;
                    ctx.fill();
                }

                // Remove if off screen or expired
                return s.life > 0 && s.x > -200 && s.x < w + 200 && s.y > -200 && s.y < h + 200;
            });

            animFrameRef.current = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            cancelAnimationFrame(animFrameRef.current);
            window.removeEventListener('resize', resize);
        };
    }, [theme, initStars, spawnStreak]);

    if (theme !== 'dark') return null;

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 w-full h-full pointer-events-none z-0"
            aria-hidden="true"
        />
    );
}
