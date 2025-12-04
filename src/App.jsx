import { useState } from 'react'
import reactLogo from './assets/sai.png'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  
  return (
  <>
    <nav> 
      <h4>Royyala Saiprasad</h4>
      <a href=".main">About</a>
      <a href=".skills">Skills</a>
      <a href="#projects">projects</a>
      <a href="#contacts">Contact</a>
    </nav>
    <img src= {reactLogo} alt="" />
    <div className='main'>

      <h6>full stack developer</h6>
      <h2>Building  fast,reliable apps with a great user experience
        </h2>
        <p>i build fast and reliable apps with great user experience.I love solving tough problems and turning them into clean and secure software</p>
        <button onClick={() => window.location.href = "#projects"}>
  view project
</button>

        <button onClick={() => window.location.href = "mailto:saiprasadmudhiraj22@gmail.com"}>
  Gmail Me
</button>


    </div>
    

    <div className='class1'>
      <div className='about'> 
        <h3>About</h3>
        <p>Hi, i'm Royyala Saiprasad. <br />I design and build web application from start to finish,including backends ,APIs,and clean user interface. 
          <br />i focus on performance,easy development,and reliable systems.</p>
      </div>
      <div className='highlights'>
        <h3>Highlights</h3>
        <ul>storng problem-solving and learning skills</ul>
        <ul>Developed complete frontend & backend application </ul>
        <ul>create REST APIs and integrated databases</ul>
      </div>
    </div>

  <div className='skills' id='skills'>
    <h3>Skills</h3>
    <span>JavaScript(ES6+)</span>
    <span>python</span>
    <span>HTML5</span>
    <span>CSS3</span>
    <span>MYSQL</span>
    <span>React</span>
    <span>Django</span>


  </div>

  <div className='projects' id='projects'>
    <div >
      <h4>Portfolio website</h4>
      <p>minimalist,responsive portfolio with semantic HTML and modern CSS</p>
    </div>
    <div >
    <h4>E-commerce platform </h4>
    <p>A basic online shopping platform built to showcase essential e-commerce functionality. The website allows users to browse products, view detailed product pages, add items to a cart, and proceed to checkout. It features a clean and user-friendly interface, responsive design, and organized product categories. This project highlights my skills in front-end development, basic UI/UX design, and structuring a functional shopping experience.</p>
    </div>
  </div>
  <div className='contact' id='contacts'>
    <h3>contact</h3>
    <p>open to collaborate and product focused roles</p>
    <a href="mailto:saiprasadmudhiraj22@gmail.com">saiprasadmudhiraj22@gmail.com</a> <br /><br />
    <a href="https://www.linkedin.com/in/royyalasaiprasad/">LinkedIn</a><br /><br />
    <a href="https://github.com/RoyyalaSaiprasad">GitHub</a>
  </div>
  <footer>
  <p>&copy;  saiprasad</p>

  </footer>
  </>
  );
}

export default App
