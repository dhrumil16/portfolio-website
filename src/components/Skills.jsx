import React from 'react';
import { Section } from './Section';
import SkillSphere from './SkillSphere';

const skills = [
    { category: 'Programming', items: ['Python', 'JavaScript (ES6+)'] },
    { category: 'Web development', items: ['HTML5', 'CSS3', 'React.js', 'Tailwind CSS'] },
    { category: 'Databases and tools', items: ['MySQL', 'Firebase', 'VS Code', 'GitHub'] },
    { category: 'Design and analytics', items: ['Power BI', 'Photoshop', 'Canva'] },
];

const all = skills.flatMap((skill) => skill.items);

const Skills = () => (
    <Section id="skills" title="Skills">
        <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
                {skills.map(({ category, items }) => (
                    <div key={category} className="border-t border-line py-6">
                        <h3 className="mb-2 font-mono text-sm text-muted">{category}</h3>
                        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-lg leading-6">
                            {items.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                    </div>
                ))}
            </div>
            <SkillSphere items={all} />
        </div>
    </Section>
);

export default Skills;
