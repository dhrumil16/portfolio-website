import React from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { motion as Motion } from 'framer-motion';
import { Section } from './Section';
import Tilt from './Tilt';
import urbanSync from '../assets/projects/urbansync.png';
import tickets from '../assets/projects/tickets.png';
import employees from '../assets/projects/ems.png';

const projects = [
    {
        title: 'UrbanSync',
        date: 'Jun 2026',
        tech: ['React.js', 'Tailwind CSS', 'Firebase'],
        description: 'A platform for residential societies that replaces WhatsApp groups and manual ledgers',
        image: urbanSync,
        github: 'https://github.com/dhrumil16/soc-mngment-clgproject',
        live: 'https://soc-mngment-clgproject-68a39.web.app/',
    },
    {
        title: 'Sales ticket system',
        date: 'Dec 2025',
        tech: ['React.js', 'Node.js', 'Express.js', 'MySQL'],
        description: 'Role-based ticket management with secure login, protected routes and the full ticket lifecycle',
        image: tickets,
        github: 'https://github.com/hardikmehta2111/sales-ticket-system-react',
        live: 'https://sales-ticket-system.netlify.app/',
    },
    {
        title: 'Employee management',
        date: 'Jan 2026',
        tech: ['React.js', 'Firebase', 'Tailwind CSS'],
        description: 'Create, view, edit and delete employee records, with the interface updating in real time',
        image: employees,
        github: 'https://github.com/dhrumil16/employee_management_system',
        live: 'https://crud-ems-2fca7.web.app/',
    },
];

const link = 'inline-flex h-11 items-center gap-2 text-sm font-medium transition-colors';

const Project = ({ project, lead }) => (
    <Motion.article initial={{ opacity: 0, y: 48, rotateX: 12 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformPerspective: 1000 }} className={`border-t border-line pt-8 ${lead ? 'grid gap-6 md:col-span-2 lg:grid-cols-[1.6fr_1fr] lg:gap-8' : 'flex flex-col gap-6'}`}>
        <Tilt className="self-start">
        <a href={project.live} target="_blank" rel="noopener noreferrer"
            className="block overflow-hidden rounded-xl border border-line transition-colors hover:border-muted">
            <img src={project.image} alt={`${project.title} screenshot`} width="1280" height="800" loading="lazy"
                className="aspect-[16/10] w-full object-cover object-top" />
        </a>
        </Tilt>
        <div className="flex flex-1 flex-col">
            <p className="mb-2 font-mono text-sm text-muted tabular-nums">{project.date}</p>
            <h3 className="mb-3 text-2xl font-medium">{project.title}</h3>
            <p className="mb-4 leading-7 text-sub">{project.description}</p>
            <p className="mb-4 font-mono text-sm leading-6 text-muted">{project.tech.join(' · ')}</p>
            <div className="mt-auto flex gap-6">
                <a href={project.live} target="_blank" rel="noopener noreferrer" className={`${link} text-accent hover:text-ink`}>
                    Live site
                    <ArrowUpRight size={18} strokeWidth={1.5} />
                </a>
                <a href={project.github} target="_blank" rel="noopener noreferrer" className={`${link} text-sub hover:text-ink`}>
                    <Github size={18} strokeWidth={1.5} />
                    Source code
                </a>
            </div>
        </div>
    </Motion.article>
);

const Projects = () => (
    <Section id="projects" title="Projects">
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
            {projects.map((project, index) => (
                <Project key={project.title} project={project} lead={index === 0} />
            ))}
        </div>
    </Section>
);

export default Projects;
