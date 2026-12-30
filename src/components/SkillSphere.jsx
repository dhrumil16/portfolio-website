import React, { useEffect, useRef } from 'react';

// Skill names spread evenly over a sphere that spins and can be dragged
const SkillSphere = ({ items }) => {
    const sphere = useRef(null);
    const labels = useRef([]);

    useEffect(() => {
        const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const points = items.map((_, i) => {
            const y = 1 - ((i + 0.5) / items.length) * 2;
            const radius = Math.sqrt(1 - y * y);
            const angle = i * Math.PI * (3 - Math.sqrt(5));
            return [Math.cos(angle) * radius, y, Math.sin(angle) * radius];
        });
        const node = sphere.current;
        let angleX = -0.3;
        let angleY = 0;
        let drag = null;
        let frame = 0;

        const draw = () => {
            const size = node.clientWidth * 0.38;
            points.forEach(([x, y, z], i) => {
                const x1 = x * Math.cos(angleY) + z * Math.sin(angleY);
                const z1 = z * Math.cos(angleY) - x * Math.sin(angleY);
                const y2 = y * Math.cos(angleX) - z1 * Math.sin(angleX);
                const z2 = y * Math.sin(angleX) + z1 * Math.cos(angleX);
                const depth = (z2 + 1) / 2;
                const label = labels.current[i];
                label.style.transform = `translate(-50%, -50%) translate(${x1 * size}px, ${y2 * size}px) scale(${0.7 + depth * 0.5})`;
                label.style.opacity = 0.25 + depth * 0.75;
                label.style.zIndex = Math.round(depth * 100);
            });
        };

        const tick = () => {
            if (!drag) angleY += 0.004;
            draw();
            frame = requestAnimationFrame(tick);
        };

        const down = (event) => {
            drag = { x: event.clientX, y: event.clientY };
            node.setPointerCapture(event.pointerId);
        };
        const move = (event) => {
            if (!drag) return;
            angleY += (event.clientX - drag.x) * 0.008;
            angleX -= (event.clientY - drag.y) * 0.008;
            drag = { x: event.clientX, y: event.clientY };
            draw();
        };
        const up = () => {
            drag = null;
        };

        const observer = new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(frame);
            if (entry.isIntersecting && !still) tick();
            else draw();
        });
        observer.observe(node);
        node.addEventListener('pointerdown', down);
        node.addEventListener('pointermove', move);
        node.addEventListener('pointerup', up);
        node.addEventListener('pointercancel', up);

        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            node.removeEventListener('pointerdown', down);
            node.removeEventListener('pointermove', move);
            node.removeEventListener('pointerup', up);
            node.removeEventListener('pointercancel', up);
        };
    }, [items]);

    return (
        <div ref={sphere} aria-hidden="true"
            className="relative mx-auto aspect-square w-full max-w-md cursor-grab touch-pan-y select-none active:cursor-grabbing">
            {items.map((item, i) => (
                <span key={item} ref={(el) => (labels.current[i] = el)}
                    className="absolute left-1/2 top-1/2 whitespace-nowrap rounded-lg border border-line bg-raised px-3 py-2 font-mono text-sm">
                    {item}
                </span>
            ))}
        </div>
    );
};

export default SkillSphere;
