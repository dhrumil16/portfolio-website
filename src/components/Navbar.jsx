import React, { useState } from 'react';
import { motion as Motion, useScroll } from 'framer-motion';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';

const navLinks = ['About', 'Skills', 'Experience', 'Projects', 'Contact'];

const socials = [
    { label: 'GitHub', href: 'https://github.com/dhrumil16', Icon: Github },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dhrumil-patel-627178268', Icon: Linkedin },
    { label: 'Email', href: 'mailto:dhrumildk16127@gmail.com', Icon: Mail },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const { scrollYProgress } = useScroll();

    const icons = socials.map((social) => (
        <a key={social.label} href={social.href} aria-label={social.label} target="_blank" rel="noopener noreferrer"
            className="grid size-9 place-items-center rounded-lg text-sub transition-colors hover:bg-raised hover:text-ink">
            <social.Icon size={18} strokeWidth={1.5} />
        </a>
    ));

    return (
        <header className="sticky top-0 z-50 border-b border-line bg-page px-6">
            <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between">
                <a href="#home" className="text-base font-semibold">Dhrumil Patel</a>

                <div className="hidden items-center gap-1 md:flex">
                    {navLinks.map((name) => (
                        <a key={name} href={`#${name.toLowerCase()}`}
                            className="rounded-lg px-3 py-2 text-sm text-sub transition-colors hover:bg-raised hover:text-ink">
                            {name}
                        </a>
                    ))}
                    <div className="ml-3 flex gap-1 border-l border-line pl-3">{icons}</div>
                </div>

                <button type="button" aria-label="Menu" aria-expanded={isOpen}
                    className="grid size-11 place-items-center rounded-lg text-sub hover:bg-raised md:hidden"
                    onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
                </button>
            </nav>

            {isOpen && (
                <div className="border-t border-line py-3 md:hidden">
                    {navLinks.map((name) => (
                        <a key={name} href={`#${name.toLowerCase()}`} onClick={() => setIsOpen(false)}
                            className="flex h-11 items-center rounded-lg text-sub hover:text-ink">
                            {name}
                        </a>
                    ))}
                    <div className="mt-2 flex gap-2 border-t border-line pt-3">{icons}</div>
                </div>
            )}
            <Motion.div aria-hidden="true" className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-accent" style={{ scaleX: scrollYProgress }} />
        </header>
    );
};

export default Navbar;
