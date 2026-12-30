import React from 'react';
import { Section, Row } from './Section';

const About = () => (
    <Section id="about" title="About">
        <Row label="Now">
            <div className="max-w-2xl space-y-4 text-lg leading-8 text-sub">
                <p className="text-ink">
                    I am a freelance frontend developer with an M.Sc IT in Fintech. My focus is making complex financial systems easy to use.
                </p>
                <p>
                    I currently lead frontend work at Stock Streets. I build responsive web apps and connect them to real-time data APIs, using React.js, Tailwind CSS and full stack tools.
                </p>
            </div>
        </Row>
    </Section>
);

export default About;
