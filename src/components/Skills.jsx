import React from 'react';
import { Section, Row } from './Section';

const skills = [
    { category: 'Programming', items: ['Python', 'JavaScript (ES6+)'] },
    { category: 'Web development', items: ['HTML5', 'CSS3', 'React.js', 'Tailwind CSS'] },
    { category: 'Databases and tools', items: ['MySQL', 'Firebase', 'VS Code', 'GitHub'] },
    { category: 'Design and analytics', items: ['Power BI', 'Photoshop', 'Canva'] },
];

const Skills = () => (
    <Section id="skills" title="Skills">
        {skills.map(({ category, items }) => (
            <Row key={category} label={category}>
                <ul className="flex flex-wrap gap-x-8 gap-y-2 text-lg leading-6">
                    {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
            </Row>
        ))}
    </Section>
);

export default Skills;
