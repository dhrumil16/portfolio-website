import React from 'react';
import { Section, Row } from './Section';

const experiences = [
    {
        role: 'Freelance frontend developer',
        company: 'Stock Streets',
        location: 'Remote',
        date: 'Apr 2026 – Present',
        description: [
            'Leading development of a web-based paper trading platform where users practice strategies in a simulated environment.',
            'Built responsive interfaces in React.js to improve the overall user experience.',
            'Integrated stock market data APIs to power real-time analysis dashboards and reporting modules.',
            'Work directly with clients to turn requirements into production-ready features, with a focus on UI and UX.',
        ],
    },
    {
        role: 'Full stack development trainee',
        company: 'QSpiders',
        location: 'Ahmedabad, Gujarat',
        date: 'Aug 2025 – Jan 2026',
        description: [
            'Completed full stack training in Python, SQL, React.js, HTML, CSS, JavaScript and Tailwind CSS.',
            'Built responsive web applications and real-time mini projects, with a grounding in OOP, database design and backend integration.',
        ],
    },
    {
        role: 'React JS developer intern',
        company: 'CS Vision',
        location: 'Remote',
        date: 'May 2025 – June 2025',
        description: [
            'Developed responsive, interactive interfaces with HTML, CSS, JavaScript and React.js.',
            'Built reusable components following a component-based architecture.',
        ],
    },
];

const Experience = () => (
    <Section id="experience" title="Experience">
        {experiences.map((exp) => (
            <Row key={exp.company} label={<><p>{exp.date}</p><p>{exp.location}</p></>}>
                <h3 className="text-xl font-medium">{exp.company}</h3>
                <p className="mb-4 text-sub">{exp.role}</p>
                <ul className="max-w-2xl list-disc space-y-2 pl-4 leading-7 text-sub marker:text-muted">
                    {exp.description.map((item) => <li key={item}>{item}</li>)}
                </ul>
            </Row>
        ))}
    </Section>
);

export default Experience;
