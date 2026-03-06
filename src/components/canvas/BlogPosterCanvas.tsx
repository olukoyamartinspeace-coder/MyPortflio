"use client";

import React, { useEffect, useRef } from "react";

interface BlogPosterCanvasProps {
    title: string;
    tag: string;
    palette: [string, string];
    className?: string;
}

function hexToRgb(hex: string): [number, number, number] {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
        ? [parseInt(result[1], 16), parseInt(result[2], 16), parseInt(result[3], 16)]
        : [0, 240, 255];
}

export const BlogPosterCanvas: React.FC<BlogPosterCanvasProps> = ({
    title,
    tag,
    palette,
    className = "",
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const W = canvas.width;
        const H = canvas.height;
        const [r1, g1, b1] = hexToRgb(palette[0]);
        const [r2, g2, b2] = hexToRgb(palette[1]);

        // ── Background ──────────────────────────────────────────────────────────
        const bg = ctx.createLinearGradient(0, 0, W, H);
        bg.addColorStop(0, "#070a12");
        bg.addColorStop(1, "#0a0010");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        // ── Fine grid ────────────────────────────────────────────────────────────
        ctx.strokeStyle = `rgba(${r1},${g1},${b1},0.06)`;
        ctx.lineWidth = 0.5;
        const gridSize = 28;
        for (let x = 0; x <= W; x += gridSize) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
        }
        for (let y = 0; y <= H; y += gridSize) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
        }

        // ── Radial burst from centre ─────────────────────────────────────────────
        const cx = W * 0.5;
        const cy = H * 0.42;
        const radial = ctx.createRadialGradient(cx, cy, 0, cx, cy, W * 0.7);
        radial.addColorStop(0, `rgba(${r1},${g1},${b1},0.18)`);
        radial.addColorStop(0.5, `rgba(${r2},${g2},${b2},0.07)`);
        radial.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = radial;
        ctx.fillRect(0, 0, W, H);

        // ── Signal lines (diagonal data lines) ───────────────────────────────────
        ctx.save();
        ctx.globalAlpha = 0.35;
        for (let i = 0; i < 8; i++) {
            const y = H * 0.15 + i * H * 0.1;
            const len = W * (0.3 + Math.random() * 0.5);
            const startX = Math.random() * W * 0.3;
            const grad = ctx.createLinearGradient(startX, y, startX + len, y);
            grad.addColorStop(0, "rgba(0,0,0,0)");
            grad.addColorStop(0.4, `rgba(${r1},${g1},${b1},0.8)`);
            grad.addColorStop(1, "rgba(0,0,0,0)");
            ctx.strokeStyle = grad;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(startX, y);
            ctx.lineTo(startX + len, y);
            ctx.stroke();
        }
        ctx.restore();

        // ── Colour field box ─────────────────────────────────────────────────────
        ctx.save();
        ctx.globalAlpha = 0.12;
        ctx.fillStyle = `rgb(${r1},${g1},${b1})`;
        ctx.fillRect(W * 0.06, H * 0.18, W * 0.42, H * 0.48);
        ctx.globalAlpha = 0.08;
        ctx.fillStyle = `rgb(${r2},${g2},${b2})`;
        ctx.fillRect(W * 0.52, H * 0.28, W * 0.38, H * 0.38);
        ctx.restore();

        // ── Corner registration marks ─────────────────────────────────────────────
        const markLen = 14;
        const markPad = 12;
        ctx.strokeStyle = `rgba(${r1},${g1},${b1},0.55)`;
        ctx.lineWidth = 1;
        // TL
        ctx.beginPath(); ctx.moveTo(markPad + markLen, markPad); ctx.lineTo(markPad, markPad); ctx.lineTo(markPad, markPad + markLen); ctx.stroke();
        // TR
        ctx.beginPath(); ctx.moveTo(W - markPad - markLen, markPad); ctx.lineTo(W - markPad, markPad); ctx.lineTo(W - markPad, markPad + markLen); ctx.stroke();
        // BL
        ctx.beginPath(); ctx.moveTo(markPad + markLen, H - markPad); ctx.lineTo(markPad, H - markPad); ctx.lineTo(markPad, H - markPad - markLen); ctx.stroke();
        // BR
        ctx.beginPath(); ctx.moveTo(W - markPad - markLen, H - markPad); ctx.lineTo(W - markPad, H - markPad); ctx.lineTo(W - markPad, H - markPad - markLen); ctx.stroke();

        // ── Title keyword (large, bold, low opacity — art gesture) ───────────────
        const keyword = title.split(" ")[0].toUpperCase();
        ctx.save();
        ctx.globalAlpha = 0.08;
        ctx.fillStyle = `rgb(${r1},${g1},${b1})`;
        ctx.font = `bold ${H * 0.44}px "Michroma", monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(keyword, W / 2, H / 2);
        ctx.restore();

        // ── Tag label (sparse monospaced, clinical) ───────────────────────────────
        ctx.save();
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = `rgb(${r1},${g1},${b1})`;
        ctx.font = `500 11px "Courier New", monospace`;
        ctx.textAlign = "left";
        ctx.letterSpacing = "0.2em";
        ctx.fillText(`[ ${tag.toUpperCase()} ]`, markPad + 4, H - markPad - 32);
        ctx.restore();

        // ── Title text (clean, readable) ─────────────────────────────────────────
        ctx.save();
        ctx.globalAlpha = 0.92;
        ctx.fillStyle = "#e8eaf0";
        ctx.font = `700 ${Math.min(W / 14, 20)}px "Michroma", monospace`;
        ctx.textAlign = "left";
        // Word-wrap
        const words = title.split(" ");
        const maxW = W - markPad * 2 - 8;
        const lineH = 26;
        let line = "";
        let lineY = H - markPad - 14;
        const lines: string[] = [];
        for (const word of [...words].reverse()) {
            const test = word + (line ? " " + line : "");
            if (ctx.measureText(test).width > maxW && line) {
                lines.unshift(line);
                line = word;
            } else {
                line = test;
            }
        }
        if (line) lines.unshift(line);
        for (let i = lines.length - 1; i >= 0; i--) {
            ctx.fillText(lines[i], markPad + 4, lineY);
            lineY -= lineH;
        }
        ctx.restore();

        // ── Neon scan line (bottom) ──────────────────────────────────────────────
        const scanGrad = ctx.createLinearGradient(0, 0, W, 0);
        scanGrad.addColorStop(0, "rgba(0,0,0,0)");
        scanGrad.addColorStop(0.5, `rgba(${r1},${g1},${b1},0.6)`);
        scanGrad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.strokeStyle = scanGrad;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, H * 0.75);
        ctx.lineTo(W, H * 0.75);
        ctx.stroke();

    }, [title, tag, palette]);

    return (
        <canvas
            ref={canvasRef}
            width={560}
            height={320}
            className={`w-full h-full object-cover ${className}`}
            style={{ display: "block" }}
        />
    );
};
