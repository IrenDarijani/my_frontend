
// App.js
import React, { useState } from "react";
import './App.css';
import myPhoto from './images/my_photo.jpg';
import topImage from './images/top-image.jpg';

import presentations from "./presentations.json";
import publications from "./publications.json";
import courses from "./courses.json";
import aboutText from "./Aboutme.js";

import areaLocation from './images/area-location.png';
import oldMap from './images/old-map.png';
import map from './images/map.png';
import model from './images/model.png';

import introExp from "./experiences/intro";
import areaExp from "./experiences/area-exp";
import oldMapExp from "./experiences/oldmap-exp";
import mapExp from "./experiences/map-exp";
import modelExp from "./experiences/model-exp";
import mathPostdocExp from "./experiences/math-postdoc";
import experienceData from "./experiences/experience.json";

import { FaPython, FaReact, FaLinkedin, FaGithub } from "react-icons/fa";
import { SiPytorch } from "react-icons/si";

function App() {
  const [page, setPage] = useState("home");
  const buttons = ["Home", "Skills", "Experiences", "Publications", "Talks", "Certifications"];

  return (
    <div>
      {page === "home" && <Home buttons={buttons} setPage={setPage} />}
      {page === "skills" && <Skills buttons={buttons} setPage={setPage} />}
      {page === "experiences" && <Experience buttons={buttons} setPage={setPage} />}
      {page === "publications" && <Publications buttons={buttons} setPage={setPage} />}
      {page === "talks" && <Talks buttons={buttons} setPage={setPage} />}
      {page === "certifications" && <Certifications buttons={buttons} setPage={setPage} />}
    </div>
  );
}

export default App;

// -------------------- Home Page --------------------
function Home({ buttons, setPage }) {
  const [activeButton, setActiveButton] = useState(null);

  const handleClick = (name) => {
    setActiveButton(name.toLowerCase());
    setPage(name.toLowerCase());
  };

  return (
    <div>
      <div className="top-buttons">
        {buttons.map((name, idx) => (
          <button
            key={idx}
            className={`nav-button ${activeButton === name.toLowerCase() ? "active" : ""}`}
            onClick={() => handleClick(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="photo-container">
        <h2 className="welcome-text">Welcome to my website!</h2>
        <h1 className="name-text">I'm Iren Darijani</h1>
        <img src={myPhoto} alt="Iren Darijani" className="my-photo" loading="lazy" />
      </div>

      <div className="about-container">
        <div
          className="about-text"
          dangerouslySetInnerHTML={{ __html: aboutText }}
        />
      </div>

      <Footer />
    </div>
  );
}

// -------------------- Skills Page --------------------
function Skills({ buttons, setPage }) {
  const [activeButton, setActiveButton] = useState(null);
  const handleClick = (name) => {
    setActiveButton(name.toLowerCase());
    setPage(name.toLowerCase());
  };

  return (
    <div className="other-page">
      <TopBanner title="Skills and Tools" buttons={buttons} activeButton={activeButton} handleClick={handleClick} />

      <div className="skills-container">
        <div className="skills-grid">
          <div className="skill-card">
          <h2 className="skill-heading">Mathematics</h2>
          <p>Graph Theory, Design Theory, Statistics, Probability, Linear Algebra, Calculus.</p>
        </div>


        <div className="skill-card">
          <h2 className="skill-heading">Machine Learning</h2>
          <p>
            Linear Regression, Polynomial Regression, Decision Tree, Random
            Forest, Logistic Regression, SVM, Classification, Clustering,
            Reinforcement Learning.
          </p>
        </div>

        <div className="skill-card">
          <h2 className="skill-heading">Deep Learning</h2>
          <p>Standard Neural Networks, CNNs, RNNs.</p>
        </div>

        
        <div className="skill-card">
          <h2 className="skill-heading">
            <FaPython className="icon" /> Programming
          </h2>
          <p>Python, R, SQL.</p>
        </div>

        <div className="skill-card">
          <h2 className="skill-heading">
            <SiPytorch className="icon" /> Python Libraries
          </h2>
          <p>NumPy, Pandas, Matplotlib, Scikit-learn, SciPy, PyTorch.</p>
        </div>

        <div className="skill-card">
          <h2 className="skill-heading">Geophysics</h2>
          <p>Subsurface resource exploration, Magnetic and Gravity inversion.</p>
        </div>

        <div className="skill-card">
          <h2 className="skill-heading">
            <FaReact className="icon" /> Frontend Development
          </h2>
          <p>React, HTML, JavaScript, CSS.</p>
        </div>

        <div className="skill-card">
          <h2 className="skill-heading">
            <FaReact className="icon" /> Backend Development
          </h2>
          <p>Node.js, Docker, Cloud.</p>
        </div>

        <div className="skill-card wide">
          <h2 className="skill-heading">Tools</h2>
          <p>MAGNUM (geophysical inversion), Orange (AI), Geosoft, Paraview, QGIS, LaTeX.</p>
        </div>
        </div>
      </div>

      
    </div>
  );
}

// -------------------- Experiences Page --------------------


function Experience({ buttons, setPage }) {
  const [activeButton, setActiveButton] = React.useState(null);

  // Filter valid JSON items
  const jsonItems = experienceData.filter((item) => Object.keys(item).length > 0);

  // Build experiences array in the desired order
  const experiences = [
    { id: "intro", type: "html", content: introExp },
    { id: `json-${jsonItems[0]?.id}`, type: "json", ...jsonItems[0] },
    { id: "exp1", type: "html", content: areaExp },
    { id: "img1", type: "image", image: areaLocation },
    { id: "exp2", type: "html", content: oldMapExp },
    { id: "img2", type: "image", image: oldMap },
    { id: "exp3", type: "html", content: mapExp },
    { id: "img3", type: "image", image: map },
    { id: "exp4", type: "html", content: modelExp },
    { id: "img4", type: "image", image: model },
    { id: "math-postdoc", type: "html", content: mathPostdocExp },
    // Remaining JSON items
    ...jsonItems.slice(1).map((item) => ({
      id: `json-${item.id}`,
      type: "json",
      ...item,
    })),
  ];

  const handleClick = (name) => {
    setActiveButton(name.toLowerCase());
    setPage(name.toLowerCase());
  };

  return (
    <div className="other-page">
      {/* TOP IMAGE + BUTTONS */}
      <div className="topImage-container">
        <img src={topImage} alt="Iren" className="top-image" />
        <div className="top-buttons1">
          {buttons.map((name, index) => (
            <button
              key={index}
              onClick={() => handleClick(name)}
              className={`nav-button1 ${
                activeButton === name.toLowerCase() ? "active" : ""
              }`}
            >
              {name}
            </button>
          ))}
        </div>
        <h1 className="top-text">Experiences</h1>
      </div>

      {/* EXPERIENCE CONTENT */}
      <div className="experience-container">
        {experiences.map((exp) => {
          if (exp.type === "html") {
            return (
              <div
                key={exp.id}
                className="experience-html"
                dangerouslySetInnerHTML={{ __html: exp.content }}
              />
            );
          }

          if (exp.type === "image") {
            return (
              <div key={exp.id} className="experience-image">
                <img src={exp.image} alt={`Experience ${exp.id}`} />
              </div>
            );
          }

          if (exp.type === "json") {
            return (
              <div key={exp.id} className="experience-card">
                <h2>{exp.position}</h2>
                {exp.institution && <h3>{exp.institution}</h3>}
                {exp.period && <p>{exp.period}</p>}
                {exp.details?.length > 0 && (
                  <ul>
                    {exp.details.map((detail, index) => (
                      <li key={index}>
                        {detail.label ? `${detail.label}: ` : ""}
                        {detail.text}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          }

          return null;
        })}
      </div>

  
    </div>
  );
}




// -------------------- Publications Page --------------------

// -------------------- Publications Page --------------------

// -------------------- Publications Page --------------------


function Publications({ buttons, setPage }) {
  const [activeButton, setActiveButton] = useState(null);

  const handleClick = (name) => {
    setActiveButton(name.toLowerCase());
    setPage(name.toLowerCase());
  };

  const buttonElements = buttons.map((name, index) => (
    <button
      key={index}
      onClick={() => handleClick(name)}
      className={`nav-button1 ${
        activeButton === name.toLowerCase() ? "active" : ""
      }`}
    >
      {name}
    </button>
  ));

  return (
    <div className="other-page">
      {/* TOP IMAGE + BUTTONS */}
      <div className="topImage-container">
        <img src={topImage} alt="Iren" className="top-image" />
        <div className="top-buttons1">{buttonElements}</div>
        <h1 className="top-text">Publications</h1>
      </div>

      {/* PUBLICATIONS LIST */}
      <ul className="publications">
        {publications.map((pub) => {
          const arxivLink = pub.arxiv ? pub.arxiv : null;

          return (
            <li key={pub.id} className="publication-item">
              <strong>{pub.title}</strong>
              <br />
              <em>{pub.authors}</em>
              <br />
              {pub.journal}
              
              {pub.year ? `, ${pub.year}` : ""}

              {/* arXiv link */}
              {arxivLink && (
                <>
                  <br />
                  <a
                    href={arxivLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pub-link"
                  >
                    {arxivLink}
                  </a>
                </>
              )}

              {/* DOI link */}
              {pub.doi && (
                <>
                  <br />
                  <a
                    href={pub.doi}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pub-link"
                  >
                    {pub.doi}
                  </a>
                </>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}








// -------------------- Talks Page --------------------

function Talks({ buttons, setPage }) {
  const [activeButton, setActiveButton] = useState(null);

  const handleClick = (name) => {
    setActiveButton(name.toLowerCase());
    setPage(name.toLowerCase());
  };

  return (
    <div className="other-page">
      {/* TOP IMAGE + BUTTONS */}
      <div className="topImage-container">
        <img src={topImage} alt="Banner" className="top-image" />
        <div className="top-buttons1">
          {buttons.map((name, idx) => (
            <button
              key={idx}
              className={`nav-button1 ${activeButton === name.toLowerCase() ? "active" : ""}`}
              onClick={() => handleClick(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <h1 className="top-text">Talks</h1>
      </div>

      {/* PRESENTATIONS LIST */}
      <ul className="talks">
        {presentations.map((talk) => (
          <li key={talk.id}>
            <strong>{talk.title}</strong>
            <br />
            <em>{talk.event}</em>, {talk.place}, {talk.date}.
          </li>
        ))}
      </ul>

      
    </div>
  );
}



// -------------------- Certifications Page --------------------



function Certifications({ buttons, setPage }) {
  const [activeButton, setActiveButton] = useState(null);

  const handleClick = (name) => {
    setActiveButton(name.toLowerCase());
    setPage(name.toLowerCase());
  };

  const buttonElements = buttons.map((name, index) => (
    <button
      key={index}
      onClick={() => handleClick(name)}
      className={`nav-button1 ${
        activeButton === name.toLowerCase() ? "active" : ""
      }`}
    >
      {name}
    </button>
  ));

  // Convert "2023-11" → "Nov 2023"
  const coursesWithMonthYear = courses.courses.map((course) => {
    if (course.date) {
      const [year, month] = course.date.split("-");
      const monthNames = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
      ];
      const monthText = monthNames[parseInt(month, 10) - 1];
      return { ...course, monthYear: `${monthText} ${year}` };
    }
    return course;
  });

  return (
    <div className="other-page">
      {/* Top image + nav buttons */}
      <div className="topImage-container">
        <img src={topImage} alt="Iren" className="top-image" />
        <div className="top-buttons1">{buttonElements}</div>
        <h1 className="top-text">Certifications</h1>
      </div>

      {/* List of certifications */}
      <ul className="certifications">
        {coursesWithMonthYear.map((course, index) => {
          let display = "";

          if (course.status === "Certificate earned" && course.monthYear) {
            display = `Certificate earned on ${course.monthYear}`;
          } else if (course.status === "Audited" && course.year) {
            display = `Audited, ${course.year}`;
          }

          return (
            <li key={index} className="certific_list">
              <strong>{course.title}</strong>, {course.platform}, {display}
            </li>
          );
        })}
      </ul>
    </div>
  );
}














// -------------------- Components --------------------
function TopBanner({ title, buttons, activeButton, handleClick }) {
  return (
    <div className="topImage-container">
      <img src={topImage} alt={title} className="top-image" loading="lazy" />
      <div className="top-buttons1">
        {buttons.map((name, idx) => (
          <button
            key={idx}
            className={`nav-button1 ${activeButton === name.toLowerCase() ? "active" : ""}`}
            onClick={() => handleClick(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <h1 className="top-text">{title}</h1>
    </div>
  );
}

function Footer() {
  return (
    <footer className="contact-footer">
      <h2 className="contact-title">Get in touch</h2>
      <p className="contact-text">
        I’m always open to discussing new opportunities or collaborations.
        You can reach me directly at:
      </p>
      <div className="contact-links">
        <a href="mailto:iren.darijani2@gmail.com" className="contact-email">
          iren.darijani2@gmail.com
        </a>
        <div className="contact-icons">
          <a
            href="https://www.linkedin.com/in/iren-darijani-phd-5917276a/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <FaLinkedin className="contact-linkedin" />
          </a>
          <a
            href="https://github.com/IrenDarijani"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <FaGithub className="contact-github" />
          </a>
        </div>
      </div>
    </footer>
  );
}






