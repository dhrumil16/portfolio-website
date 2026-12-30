import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import profileImage from '../assets/profile.jpg';
import resume from '../assets/Dhrumil_Patel_Resume.pdf';

const Hero = () => (
    <section id="home" className="px-6 py-12 md:py-24">
        <div className="enter mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            <div>
                <p className="mb-4 font-mono text-sm text-accent">Dhrumil Patel</p>
                <h1 className="mb-6 text-4xl font-medium leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl">
                    I build frontends for trading and finance products
                </h1>
                <p className="mb-8 max-w-xl text-lg leading-8 text-sub">
                    Freelance frontend developer and M.Sc IT in Fintech graduate in Ahmedabad, working with React, Python and MySQL
                </p>
                <div className="flex flex-wrap gap-3">
                    <a href="#projects" className="inline-flex h-12 items-center gap-2 rounded-lg bg-accent px-5 font-medium text-on-accent transition-[background-color,transform] hover:bg-accent/90 active:scale-[0.98]">
                        View projects
                        <ArrowRight size={18} strokeWidth={1.5} />
                    </a>
                    <a href={resume} download="Dhrumil_Patel_Resume.pdf" className="inline-flex h-12 items-center gap-2 rounded-lg border border-line bg-raised px-5 font-medium transition-[border-color,transform] hover:border-muted active:scale-[0.98]">
                        Download CV
                        <Download size={18} strokeWidth={1.5} />
                    </a>
                </div>
            </div>

            <img src={profileImage} alt="Dhrumil Patel" width="682" height="1024"
                className="aspect-[4/5] w-full max-w-sm rounded-2xl object-cover object-top lg:justify-self-end" />
        </div>
    </section>
);

export default Hero;
