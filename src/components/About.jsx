import React from 'react';
import './About.css';

const About = () => {
    return (
        <section className="about" id="about">
            <div className="container">
                <h2 className="section-title">About Me</h2>
                <div className="about-content glass animate-fade-in">
                    <div className="about-text">
                        <p>
                            I am a highly skilled web developer with extensive experience in building modern,
                            scalable, and responsive web applications. My journey in tech is driven by a
                            deep curiosity for how things work and a passion for creating seamless user experiences.
                            With a strong foundation in both frontend and backend technologies, I specialize in
                            the MERN stack (MongoDB, Express.js, React, Node.js) and Python. I thrive in
                            environments that challenge me to solve complex problems and learn new technologies.
                        </p>
                        <div className="about-details">
                            <div className="detail-item">
                                <span className="detail-label">Contact:</span>
                                <span className="detail-value">8639296593</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Email:</span>
                                <span className="detail-value">shivakumarchinthala31@gmail.com</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
