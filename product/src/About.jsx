import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-wrapper">
      <h1 className="about-title">About Me</h1>

      <div className="about-content">
        <p>
          Hello! I'm <strong>Mohit R Nakhva</strong>, a passionate <em>Full Stack Developer</em>. 
          I specialize in creating responsive, user-friendly web applications using the latest technologies including React, Node.js, Express, and MongoDB.
        </p>

        <p>
          I believe that clean and efficient code is the foundation of any successful project. 
          Over the years, I have honed my skills to not just write code but to build scalable and maintainable systems that solve real-world problems.
        </p>

        <p>
          Whether working on the front-end or back-end, I am committed to continuous learning and embracing new challenges to deliver the best solutions for my clients and users.
        </p>

        <p>
          When I’m not coding, I enjoy exploring new technologies, contributing to open-source projects, and sharing knowledge with the developer community.
        </p>

        <p>
          Feel free to check out my work or connect with me on GitHub below!
        </p>

        <a
          href=""
          target="_blank"
          rel="noreferrer"
          className="about-btn"
        >
          Visit My GitHub
        </a>
      </div>
    </div>
  );
};

export default About;
