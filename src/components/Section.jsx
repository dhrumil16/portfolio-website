import React from 'react';

export const Section = ({ id, title, children }) => (
    <section id={id} className="px-6 py-12 md:py-16">
        <div className="mx-auto max-w-6xl">
            <h2 className="mb-8 text-3xl font-medium tracking-tight">{title}</h2>
            {children}
        </div>
    </section>
);

// One ledger line: a hairline rule, a mono column for dates or labels, then the entry
export const Row = ({ label, children }) => (
    <div className="grid gap-3 border-t border-line py-8 md:grid-cols-[14rem_1fr] md:gap-8">
        <div className="font-mono text-sm leading-6 text-muted tabular-nums">{label}</div>
        <div>{children}</div>
    </div>
);
