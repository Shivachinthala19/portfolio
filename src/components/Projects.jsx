import React from 'react';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            title: "JOBBY APP",
            description: "Developed a comprehensive job search solution, Jobby App. Secured user data with JWT tokens, REST API calls, and local storage.",
            technologies: ["ReactJS", "JS", "CSS", "Bootstrap", "REST API", "JWT"],
            sourceCode: "https://shivajobbyapp19.ccbp.tech/login"
        },
        {
            title: "Emoji Game",
            description: "Developed responsive Emoji memory game where users can win by clicking unique emoji each time till all displayed emojis are clicked.",
            technologies: ["ReactJS", "CSS", "Event Listeners", "State Management"],
            sourceCode: "https://shiva1920.ccbp.tech/"
        },
        {
            title: "NXT Trendz",
            description: "Rolled out an innovative e-commerce platform patterned after Amazon and Flipkart. Designed pages for Login, Products, and Product details.",
            technologies: ["ReactJS", "JS", "CSS", "Bootstrap", "Routing", "JWT"],
            sourceCode: "https://shiva19.ccbp.tech/login"
        },
        {
            title: "IPL Dashboard",
            description: "I built this project to explore and visualize IPL data in an interactive way. Provides insights into matches, teams, and players.",
            technologies: ["ReactJS", "Visualization", "Data Exploration"],
            sourceCode: "https://ipldashboard.ccbp.tech/"
        }
    ];

    return (
        <section className="projects" id="projects">
            <div className="container">
                <h2 className="section-title">Projects</h2>
                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <div key={index} className="project-card glass animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                            <div className="project-content">
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-desc">{project.description}</p>
                                <div className="project-tech">
                                    {project.technologies.map((tech, i) => (
                                        <span key={i} className="tech-item">{tech}</span>
                                    ))}
                                </div>
                                <a href={project.sourceCode} className="source-link" target="_blank" rel="noopener noreferrer">
                                    Source Code
                                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
