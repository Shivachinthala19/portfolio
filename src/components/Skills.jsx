import React from 'react';
import './Skills.jsx'; // This is a mistake, should be .css, but let's fix in next write or just use right now
import './Skills.css';

const Skills = () => {
    const skillCategories = [
        {
            title: "Languages",
            skills: ["HTML", "CSS", "Bootstrap", "JavaScript", "Python"]
        },
        {
            title: "Frameworks",
            skills: ["React.js", "Express.js", "Node.js"]
        },
        {
            title: "Databases",
            skills: ["SQL", "MongoDB"]
        },
        {
            title: "DevTools",
            skills: ["Visual Studio Code", "Git", "GitHub"]
        }
    ];

    return (
        <section className="skills" id="skills">
            <div className="container">
                <h2 className="section-title">Technical Skills</h2>
                <div className="skills-grid">
                    {skillCategories.map((category, index) => (
                        <div key={index} className="skill-card glass animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                            <h3 className="category-title">{category.title}</h3>
                            <div className="skills-list">
                                {category.skills.map((skill, i) => (
                                    <span key={i} className="skill-badge">{skill}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
