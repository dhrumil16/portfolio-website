import React from 'react';
import { Section, Row } from './Section';

const education = [
    {
        institution: 'JG University',
        degree: 'M.Sc IT in Fintech (Financial Technology)',
        year: 'July 2024 – May 2026',
        grade: 'CGPA 9.00',
        location: 'Ahmedabad, India',
    },
    {
        institution: 'Gujarat University (Department of Animation)',
        degree: 'B.Sc IT in Fintech (Financial Technology)',
        year: 'Sept 2021 – June 2024',
        grade: 'CGPA 7.71',
        location: 'Ahmedabad, India',
    },
];

const Education = () => (
    <Section id="education" title="Education">
        {education.map((edu) => (
            <Row key={edu.institution} label={<><p>{edu.year}</p><p>{edu.location}</p></>}>
                <h3 className="text-xl font-medium">{edu.institution}</h3>
                <p className="mb-2 text-sub">{edu.degree}</p>
                <p className="font-mono text-sm tabular-nums">{edu.grade}</p>
            </Row>
        ))}
    </Section>
);

export default Education;
