import React, { useRef , useEffect } from "react";
import Photo from "./assets/Screenshot1.png";
import HTML from "./assets/html1.png";
import CSS from "./assets/css.png";
import JavaScript from "./assets/javascript.png";
import ReactJS from "./assets/reactjs.png";
import Python from "./assets/python.jpg";
import Django from "./assets/django.png";
import DJREST from "./assets/djrest.png";
import MySQL from "./assets/mysql.png";
import VSCode from "./assets/vscode.jpg";
import Github from "./assets/github.png";
import SocialMedia from "./assets/contact.jpg";
import Bachelor from "./assets/bachelor.jpg";
import Pythonlogo from "./assets/pythonlogo.png";
import Myimg from "./assets/myimg(1).png";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
  FaEnvelope
} from "react-icons/fa";
import "./App.css";

function App() {

  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const skillsRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);

  const scrollToSection = (elementRef) => {
    elementRef.current.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };
 

useEffect(() => {
  const sections = document.querySelectorAll(".section");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const section = entry.target;

        const animatedElements = section.querySelectorAll(
          ".s3 h3, .social_container a"
        );

        if (entry.isIntersecting) {

          // Reset animation to its beginning
          animatedElements.forEach((element) => {
            element.style.animation = "none";
            void element.offsetWidth;
            element.style.animation = "";
          });

          section.classList.add("show");

        } else {

          section.classList.remove("show");

          // Stop and reset animation
          animatedElements.forEach((element) => {
            element.style.animation = "none";
          });

        }
      });
    },
    {
      threshold: 0.15
    }
  );

  sections.forEach((section) => {
    observer.observe(section);
  });

  return () => observer.disconnect();

}, []);



  return (
    <div>

      {/* Navbar */}
      <nav className="navbar">
        <h1>DASS V</h1>

        <ul>
          <li onClick={() => scrollToSection(homeRef)}>Home</li>
          <li onClick={() => scrollToSection(aboutRef)}>About</li>
          <li onClick={() => scrollToSection(skillsRef)}>Skills</li>
          <li onClick={() => scrollToSection(projectsRef)}>Projects</li>
          <li onClick={() => scrollToSection(contactRef)}>Contact</li>
        </ul>
      </nav>

      {/* Home Section */}

      <section ref={homeRef} className="section home">

        <h4 className="hone">Available for opportunities</h4>
        <h1 className="honedot"></h1>
        <h1 className="htwo">Hi, I'm</h1>
        <h1 className="htwo2">DASS V</h1>
        <h2 className="hthree">Python Full Stack Developer</h2>
        <h1 className="hline1"></h1>
        <p className="hfour">I build responsive and user-friendly web applications using Python, Django, 
          React.js and MySQL.
        </p>
        <h1 className="hline2"></h1>
        <h3 className="hfive">Welcome to my portfolio</h3>
        <a href="/resume.pdf" download="Dass_V_Resume.pdf" className="resume_btn">
        Download Resume
      </a>
      <div className="thunder-container">

  <svg className="thunder-effect" viewBox="0 0 400 450">

    <path className="bolt bolt1"
      d="M40 20 L65 90 L45 110 L90 170 L65 180 L110 250" />

    <path className="bolt bolt2"
      d="M350 10 L320 80 L345 100 L290 170 L325 190 L280 260" />

    <path className="bolt bolt3"
      d="M100 400 L130 330 L110 310 L160 240" />

    <path className="bolt bolt4"
      d="M300 420 L270 350 L295 320 L245 250" />

    <path className="bolt bolt5"
      d="M10 200 L65 220 L85 195 L130 240" />

    <path className="bolt bolt6"
      d="M390 200 L335 220 L315 195 L270 240" />

  </svg>

  <img src={Myimg} className="himg" />

</div>

      </section>

      {/* About Section */}

      <section ref={aboutRef} className="section about">
        <h1 className="aline1"></h1>
        <h1 className="a1">About <span className="a111">Me</span></h1>
        <p className="a2">Hello! I'm <span className="aname">Dass V</span>, a passionate and motivated Python Full Stack 
          Developer with a Bachelor's degree in Computer Technology.</p>
          <p className="a3">I enjoy solving programming problems, learning new technologies and
             building practical web applications. I am looking for an opportunity to
              begin my professional career as a Python Full Stack Developer, where I
               can improve my technical skills and contribute to real-world projects.</p>
               
               <h2 className="a3-4">Educational <span className="a3-5">Background</span></h2>
               <img className="aimg1" src={Bachelor}/>
               <h1 className="aline2"></h1>
               <div className="a4">

                <h2 className="a5">Bachelor's Degree</h2>
                <br/>
                <h5 className="a6">B.Sc. Computer Technology</h5>
                <h5 className="a7">2023 - 2026</h5>
                <h5 className="a8">Gobi Arts & Science College</h5>
                </div>

              
                <h1 className="aline3"></h1>
                 <img className="aimg2" src={Pythonlogo}/>
                  <h1 className="aline4"></h1>
                <div className="a9">
                <h2 className="a10">Python Full Stack Development</h2>
                <br/>
                <h5 className="a11">Python Full Stack Developer Training</h5>
                <h5 className="a12">May 2026 - Oct 2026</h5>
                <h5 className="a13">PeopleClick Learning, Coimbatore</h5>
               </div>
               <br/>
               <h1 className="aline5"></h1>
               <p className="a14">My journey into software development started with an interest in
                 programming and web technologies. Through my Python Full Stack Development
                  training, I learned frontend and backend development.</p>
      </section>

      {/* Skills Section */}

      <section ref={skillsRef} className="section skills">
        <h1 className="sline1"></h1>
        <h1 className="s1">My <span className="s11">Skills</span></h1>

        <h2 className="s2">Soft Skills</h2>
        <br/>
        <div className="s3">
          <h3 className="s31">Critical Thinking</h3>
          <h3 className="s32">Time Management</h3>
          <h3 className="s33">Adaptability</h3>
          <h3 className="s34">Team Work</h3>
        </div>

         <h2 className="s4">Technical Skills</h2>
        <div className="s5">
          <img className="s55" src={HTML}/>
           <img className="s55" src={CSS}/>
            <img className="s55" src={JavaScript}/>
             <img className="s55" src={ReactJS}/>
              <img className="s55" src={Python}/>
               <img className="s55" src={Django}/>
                <img className="s55" src={DJREST}/>
                 <img className="s55" src={MySQL}/>
                  <img className="s55" src={VSCode}/>
                   <img className="s55" src={Github}/>
        </div>
      </section>


      {/* Projects Section */}

      <section ref={projectsRef} className="section projects">
        <h1 className="pline1"></h1>
        <h1 className="p1">My <span className="p11">Projects</span></h1>
        <h2 className="p2"><span className="p22">AXFASHION</span> - T-Shirt Online Shopping Website</h2>
        <p className="p3">"Welcome to my project portfolio! Here are some of the projects I have 
          developed using my programming knowledge and technical skills. These
           projects demonstrate my understanding of frontend development, backend 
           development, database management and API integration."</p><br/>
           <h2 className="p4">Featured Projects - <span className="p44">AXFASHION</span></h2>

           <img className="pimg" src={Photo}/>

           <h2 className="p5">Project <span className="p55">Overview</span></h2>
           <p className="p6">AXFASHION is a full-stack ecommerce website developed to provide customers
             with an easy and convenient online T-shirt shopping experience. Users can 
             browse products, view product details, add products to their cart, place
              orders and track their purchases.</p>
              <br/>
              <h1 className="pline2"></h1>
              <h2 className="p7">Used Technologies</h2>
              <div className="p8">
                <h5>HTML5</h5>
                <h5>CSS3</h5>
                <h5>React.js</h5>
                <h5>JavaScript</h5>
                <h5>Python</h5>
                <h5>Django</h5>
                <h5>Django REST Framework</h5>
                <h5>MySQL</h5>
              </div>

      </section>


      {/* Contact Section */}

      <section ref={contactRef} className="section contact">

        <h1 className="c1">Contact <span className="c11">Me</span></h1>
        <img className="c1img" src={SocialMedia}/>
        <h2 className="c2">Connect With Me</h2>
        <h3 className="c3">Get in touch with me via Social Media.</h3>
        <div className="social_container">

      <a href="https://github.com/dass89255" className="sc1" target="_blank" rel="noopener noreferrer"
        aria-label="GitHub">
        <FaGithub />
      </a>

      <a href="https://www.linkedin.com/in/dass-v-20b16234a/" className="sc2" target="_blank" rel="noopener noreferrer"
        aria-label="LinkedIn">
        <FaLinkedin />
      </a>

      <a
  href="https://www.instagram.com/_dass_08_/"
  target="_blank"
  rel="noopener noreferrer"
  className="sc3"
  aria-label="Instagram"
>
  <FaInstagram />
</a>

      <a href="https://www.facebook.com/profile.php?id=61558583127319" target="_blank"
        rel="noopener noreferrer" aria-label="Facebook" className="sc4">
        <FaFacebook />
      </a>

      <a href="mailto:dass30082005@gmail.com" aria-label="Email" className="sc5">
        <FaEnvelope />
      </a>

    </div>


      </section>

    </div>
  );
}

export default App;