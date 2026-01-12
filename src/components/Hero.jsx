import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero" id="home">
            <div className="container hero-container">
                <div className="hero-content animate-fade-in">
                    <h2 className="hero-subtitle">Hello, I'm</h2>
                    <h1 className="hero-title">CHINTHALA SHIVAKUMAR</h1>
                    <h3 className="hero-role">Fullstack Developer</h3>
                    <p className="hero-description">
                        highly skilled web developer with experience in HTML, CSS, JavaScript, Bootstrap, Python, and SQL.
                        Passionate about building responsive and user-friendly web applications.
                    </p>
                    <div className="hero-btns">
                        <a href="#projects" className="btn btn-primary">View My Work</a>
                        <a href="#contact" className="btn btn-outline">Contact Me</a>
                    </div>
                </div>

            </div >
        </section >
    );
};

export default Hero;
