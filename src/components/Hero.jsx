
import React from 'react';
import "./styles/Hero.css";

const Hero = () => {

  const handleJoinNow = () => {
    const contactSection = document.getElementById("contact");

    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleExplorePrograms = () => {
    const programSection = document.getElementById("programs");

    if (programSection) {
      programSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
  
  <section className='hero' id='hero'>
    <div className='hero-overlay'>
      <div className='hero-content'>
        <h1 className='hero-title'>
          TRANSFORM YOUR <span>BODY</span>
          <br/>& MIND
        </h1>
        <p className='hero-subtitle' style={{textAlign:"center"}}>
          Unleash your inner strength with 
          <strong > IronPulse Fitness </strong> 
          - where passion meets power
        </p>

        <div className='hero-button'>

          <button className='btn-primary' onClick={handleJoinNow}>
            Join Now
          </button>

          <button className='btn-secondary' onClick={handleExplorePrograms}>
            Explore Programs
          </button>

        </div>

      </div>
    </div>
  </section>
  )
}

export default Hero