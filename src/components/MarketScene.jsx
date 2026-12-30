import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Simulated prices from a fixed seed, so the chart looks the same on every visit
const COUNT = 26;
const GAP = 0.46;
const UP = '#4cb782';
const DOWN = '#e5484d';

const buildCandles = () => {
    let seed = 11;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    let price = -1.4;
    return Array.from({ length: COUNT }, (_, i) => {
        const open = price;
        const close = open + (random() - 0.4) * 0.9;
        price = close;
        return {
            x: (i - (COUNT - 1) / 2) * GAP,
            z: Math.sin(i * 0.45) * 0.7,
            open,
            close,
            high: Math.max(open, close) + random() * 0.45,
            low: Math.min(open, close) - random() * 0.45,
        };
    });
};

const candles = buildCandles();
const last = candles[COUNT - 1];
const ease = (t) => 1 - Math.pow(1 - t, 3);

const Candle = ({ candle, index, live, still }) => {
    const group = useRef();
    const body = useRef();
    const wick = useRef();
    const material = useRef();
    const wickMaterial = useRef();
    const price = useRef(candle.close);

    useFrame(({ clock }) => {
        const t = clock.elapsedTime;
        const grow = still ? 1 : ease(Math.min(Math.max((t - index * 0.05) / 0.8, 0), 1));
        group.current.scale.y = Math.max(grow, 0.001);
        if (live && !still) {
            // The newest candle keeps trading
            price.current = candle.close + Math.sin(t * 1.3) * 0.35 + Math.sin(t * 3.7) * 0.12;
        }
        const close = price.current;
        const high = Math.max(candle.high, close);
        const low = Math.min(candle.low, close);
        body.current.scale.y = Math.max(Math.abs(close - candle.open), 0.06);
        body.current.position.y = (close + candle.open) / 2;
        wick.current.scale.y = high - low;
        wick.current.position.y = (high + low) / 2;
        const color = close >= candle.open ? UP : DOWN;
        material.current.color.set(color);
        material.current.emissive.set(color);
        wickMaterial.current.color.set(color);
    });

    return (
        <group ref={group} position={[candle.x, 0, candle.z]}>
            <mesh ref={body}>
                <boxGeometry args={[0.28, 1, 0.28]} />
                <meshStandardMaterial ref={material} roughness={0.3} metalness={0.2} emissiveIntensity={live ? 0.6 : 0.18} />
            </mesh>
            <mesh ref={wick}>
                <boxGeometry args={[0.04, 1, 0.04]} />
                <meshBasicMaterial ref={wickMaterial} />
            </mesh>
        </group>
    );
};

// Moving average drawn as a tube that sweeps in after the candles
const Average = ({ still }) => {
    const mesh = useRef();
    const geometry = useMemo(() => {
        const points = candles.map((c, i) => {
            const window = candles.slice(Math.max(0, i - 4), i + 1);
            const mean = window.reduce((sum, item) => sum + item.close, 0) / window.length;
            return new THREE.Vector3(c.x, mean + 0.9, c.z);
        });
        return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 160, 0.025, 8);
    }, []);

    useFrame(({ clock }) => {
        const progress = still ? 1 : ease(Math.min(Math.max((clock.elapsedTime - 0.9) / 1.4, 0), 1));
        mesh.current.geometry.setDrawRange(0, Math.floor(progress * 160) * 8 * 6);
    });

    return (
        <mesh ref={mesh} geometry={geometry}>
            <meshBasicMaterial color="#ededec" />
        </mesh>
    );
};

const Chart = ({ pointer, still }) => {
    const group = useRef();

    useFrame(({ clock, viewport }, delta) => {
        const sway = still ? 0 : Math.sin(clock.elapsedTime * 0.25) * 0.18;
        const { rotation, scale } = group.current;
        rotation.y = THREE.MathUtils.damp(rotation.y, -0.45 + sway + pointer.current.x * 0.5, 3, delta);
        rotation.x = THREE.MathUtils.damp(rotation.x, pointer.current.y * 0.15, 3, delta);
        scale.setScalar(Math.min(1, viewport.width / 12.5));
    });

    return (
        <group ref={group} rotation={[0, -0.45, 0]}>
            {candles.map((candle, i) => (
                <Candle key={candle.x} candle={candle} index={i} live={candle === last} still={still} />
            ))}
            <Average still={still} />
            <gridHelper args={[14, 28, '#2c2d30', '#222326']} position={[0, -2.6, 0]} />
        </group>
    );
};

const MarketScene = () => {
    const wrapper = useRef();
    const pointer = useRef({ x: 0, y: 0 });
    const [visible, setVisible] = useState(true);
    const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    useEffect(() => {
        const move = (event) => {
            if (still) return;
            pointer.current = {
                x: event.clientX / window.innerWidth - 0.5,
                y: event.clientY / window.innerHeight - 0.5,
            };
        };
        const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
        observer.observe(wrapper.current);
        window.addEventListener('pointermove', move);
        return () => {
            observer.disconnect();
            window.removeEventListener('pointermove', move);
        };
    }, [still]);

    return (
        <div ref={wrapper} className="size-full" aria-hidden="true">
            <Canvas dpr={[1, 2]} camera={{ position: [0, 2.2, 12.5], fov: 36 }} frameloop={visible ? 'always' : 'never'}>
                <fog attach="fog" args={['#111213', 11, 19]} />
                <ambientLight intensity={0.7} />
                <directionalLight position={[4, 6, 8]} intensity={2.2} />
                <pointLight position={[-6, 2, 3]} intensity={25} color={UP} />
                <Chart pointer={pointer} still={still} />
            </Canvas>
        </div>
    );
};

export default MarketScene;
