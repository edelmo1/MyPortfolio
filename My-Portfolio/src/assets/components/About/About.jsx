import './About.css';
import React from 'react';  
import profilePic from '../../images/profilna2.jpg';

const About = () => {
  return (
    <div id="about"> 
        <div className="about-title">
            <h1>About Me</h1>
        </div>
        <div className="about-sections">
            <div className="about-left">
                <img src={profilePic} alt="Profilna slika" />
            </div>
        
            <div className="about-right">
                <div className='about-para'>
                    <p>Hi, my name is Edi and I am a Computer Science graduate with a strong passion for software development and technology. </p>
                    <p>I enjoy building modern web applications, solving complex problems, and continuously improving my skills</p>
                    <p>My journey has been shaped by both academic achievements and practical projects, where I’ve gained valuable experience in programming, teamwork, and creative problem-solving.</p>
                    <p>I am motivated, adaptable, and always eager to learn something new.</p>
                </div>
                <div className='about-skills'>
                    <div className='about-skill'><p>HTML & CSS</p></div>
                    <hr style={{width:"50%"}}/>
                    <div className='about-skill'><p>JavaScript</p></div>
                    <hr style={{width:"50%"}}/>
                    <div className='about-skill'><p>React</p></div>
                    <hr style={{width:"50%"}}/>
                    <div className='about-skill'><p>SQL</p></div>
                    <hr style={{width:"50%"}}/>
                    <div className='about-skill'><p>Node.js</p></div>
                    <hr style={{width:"50%"}}/>
                    <div className='about-skill'><p>C & C++</p></div>
                    <hr style={{width:"50%"}}/>
                </div>
            </div>
        </div>
        <div className='about-achievements'>
            <div className='about-achievement'>
                <h1>∞</h1>
                <p>Hours of Learning</p>
            </div>
            <hr />
            <div className='about-achievement'>
                <h1>10+</h1>
                <p>Completed Projects</p>
            </div>
            <hr />
            <div className='about-achievement'>
                <h1>5+</h1>
                <p>Technologies Mastered</p>
            </div>
            <hr />
        </div>
    </div>
  );
}   
export default About;