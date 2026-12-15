import React from 'react';

const Data = () => {
  return (
    <div className="home__data">
      <h1 className="home__subtitle">
        Hello, I'm
        <span className="verify-icon"></span>
      </h1>
      <h3 className="home__title">Sewmini Jayawardhana</h3>
      <p className="home__description">
        I am an Information Technology student at the University of Moratuwa and an Intern Software Engineer passionate about building modern, responsive and user-centric digital solutions. With experience in frontend and backend development, I enjoy transforming ideas into clean, efficient and impactful applications using modern technologies.
      </p>
      
      <div className="home__cv-container">
        <a href="/Sewmini_Jayawardhana_CV.pdf" download className="button button--flex">
          Download Resume <i className="uil uil-download-alt button__icon"></i>
        </a>
      </div>
    </div>
  );
};

export default Data;
