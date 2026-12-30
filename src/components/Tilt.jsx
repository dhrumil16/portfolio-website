import React, { useRef } from 'react';

// Leans its content toward the mouse in 3D. Touch and reduced motion stay flat.
const Tilt = ({ children, className = '', strength = 12 }) => {
    const card = useRef(null);

    const move = (event) => {
        if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const box = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        card.current.style.transform = `rotateX(${-y * strength}deg) rotateY(${x * strength}deg) scale(1.02)`;
    };

    const reset = () => {
        card.current.style.transform = '';
    };

    return (
        <div className={`[perspective:900px] ${className}`} onPointerMove={move} onPointerLeave={reset}>
            <div ref={card} className="transition-transform duration-200 ease-out">{children}</div>
        </div>
    );
};

export default Tilt;
