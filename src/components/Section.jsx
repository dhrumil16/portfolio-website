import React from 'react';
import { motion as Motion } from 'framer-motion';

const reveal = {
    initial: { opacity: 0, y: 32 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-40px' },
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
};

export const Section = ({ id, title, children }) => (
    <section id={id} className="px-6 py-12 md:py-16">
        <div className="mx-auto max-w-6xl">
            <Motion.h2 {...reveal} className="mb-8 text-3xl font-medium tracking-tight">{title}</Motion.h2>
            {children}
        </div>
    </section>
);

// One ledger line: a hairline rule, a mono column for dates or labels, then the entry
export const Row = ({ label, children }) => (
    <Motion.div {...reveal} className="grid gap-3 border-t border-line py-8 md:grid-cols-[14rem_1fr] md:gap-8">
        <div className="font-mono text-sm leading-6 text-muted tabular-nums">{label}</div>
        <div>{children}</div>
    </Motion.div>
);
