import React from 'react';
import { Section, Row } from './Section';

const contacts = [
    { title: 'Email', value: 'dhrumildk16127@gmail.com', link: 'mailto:dhrumildk16127@gmail.com' },
    { title: 'Phone', value: '+91-9173091944', link: 'tel:+919173091944' },
    { title: 'GitHub', value: 'github.com/dhrumil16', link: 'https://github.com/dhrumil16' },
    { title: 'LinkedIn', value: 'in/dhrumil-patel-627178268', link: 'https://www.linkedin.com/in/dhrumil-patel-627178268' },
    { title: 'Location', value: 'Ahmedabad, Gujarat, India' },
];

const Contact = () => (
    <Section id="contact" title="Contact">
        <p className="mb-8 max-w-2xl text-lg leading-8 text-sub">
            I am open to freelance projects, open-source collaboration and full-time roles.
        </p>
        {contacts.map(({ title, value, link }) => (
            <Row key={title} label={title}>
                {link ? (
                    <a href={link} className="break-all text-lg leading-6 underline decoration-line underline-offset-4 transition-colors hover:text-accent">
                        {value}
                    </a>
                ) : (
                    <p className="text-lg leading-6">{value}</p>
                )}
            </Row>
        ))}
        <footer className="flex flex-wrap justify-between gap-4 border-t border-line pt-8 text-sm text-muted">
            <p>Dhrumil Patel</p>
            <p className="tabular-nums">© {new Date().getFullYear()}</p>
        </footer>
    </Section>
);

export default Contact;
