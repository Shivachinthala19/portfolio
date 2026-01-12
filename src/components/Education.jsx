import React from 'react';
import './Education.css';

const Education = () => {
    const education = [
        {
            institution: "Kasireddy Narayanreddy College of Engineering and Research",
            degree: "Bachelor of Technology",
            year: "2022–2026",
            location: "Hyderabad, Telangana, India"
        },
        {
            institution: "Telangana State Model College",
            degree: "Intermediate",
            year: "2020–2022",
            location: "Nalgonda, Telangana"
        },
        {
            institution: "Telangana State Model School",
            degree: "SSC",
            year: "2019–2020",
            location: "Nalgonda, Telangana"
        }
    ];

    const certifications = [
        "Certified for completing Web Development in NXTWave",
        "Certified for Completing Own Responsive Website",
        "NXTwave Certification: Completing the Python Programming Foundation",
        "Completing UI/UX Design Course in NXTwave"
    ];

    return (
        <section className="education" id="education">
            <div className="container">
                <div className="edu-cert-grid">
                    <div className="education-section">
                        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2rem' }}>Education</h2>
                        <div className="timeline">
                            {education.map((item, index) => (
                                <div key={index} className="timeline-item animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                                    <div className="timeline-dot"></div>
                                    <div className="timeline-content glass">
                                        <h3>{item.degree}</h3>
                                        <p className="institution">{item.institution}</p>
                                        <div className="timeline-footer">
                                            <span>{item.year}</span>
                                            <span>{item.location}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="certifications-section">
                        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2rem' }}>Certifications</h2>
                        <div className="cert-list">
                            {certifications.map((cert, index) => (
                                <div key={index} className="cert-item glass animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 15L15 12M12 15L9 12M12 15V3M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                    <p>{cert}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Education;
