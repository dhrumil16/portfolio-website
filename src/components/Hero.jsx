import React, { Component, Suspense, lazy } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import profileImage from '../assets/profile.jpg';
import resume from '../assets/Dhrumil_Patel_Resume.pdf';
import Tilt from './Tilt';

// Three.js loads after the text, so the headline is never waiting on it
const MarketScene = lazy(() => import('./MarketScene'));

// Without WebGL the hero keeps its text and photo, minus the chart
class SceneBoundary extends Component {
    state = { failed: false };

    static getDerivedStateFromError() {
        return { failed: true };
    }

    render() {
        return this.state.failed ? null : this.props.children;
    }
}

const Hero = () => (
    <section id="home" className="overflow-hidden px-6 py-12 md:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:min-h-[36rem] lg:grid-cols-[1fr_1.15fr]">
            <div className="enter relative z-10">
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

            <div className="relative h-[19rem] sm:h-[30rem] lg:h-[36rem]">
                <SceneBoundary>
                    <Suspense fallback={null}>
                        <MarketScene />
                    </Suspense>
                </SceneBoundary>
                <Tilt className="absolute bottom-0 right-0 w-24 sm:w-44" strength={24}>
                    <img src={profileImage} alt="Dhrumil Patel" width="682" height="1024"
                        className="aspect-[4/5] w-full rounded-2xl border border-line object-cover object-top shadow-2xl" />
                </Tilt>
            </div>
        </div>
    </section>
);

export default Hero;
