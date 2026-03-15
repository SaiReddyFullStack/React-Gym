
import React from 'react';
import "./styles/Navbar.css";

const NavBar = () => {

  const handleJoinNow = () => {
    const contactSection = document.getElementById("contact");

    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className='navbar'>

      <div className='logo'>
        IronPulse <span>Fitness</span>
      </div>

      <ul className='links'>
        <a href="#hero"><li>Home</li></a>
        <a href="#programs"><li>Programs</li></a>
        <a href="#trainers"><li>Trainers</li></a>
        <a href="#contact"><li>Contact</li></a>
      </ul>

      <button className='join-btn' onClick={handleJoinNow}>
        Join Now
      </button>

    </nav>
  )
}

export default NavBar;