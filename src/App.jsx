
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Programs from './components/Programs';
import Trainers from './components/Trainers';
import Contact from './components/Contact';
import Footer from './components/Footer';
import "./App.css";

const App = () => {

  useEffect(()=>{
    const revelElements = document.querySelectorAll(".reveal")
    const handleScroll =()=>{
      revelElements.forEach((el)=>{
        const top = el.getBoundingClientRect().top;
        if(top < window.innerHeight - 100) el.classList.add("active")
      })
    };
    window.addEventListener("scroll",handleScroll);
    return()=> window.removeEventListener("scroll",handleScroll)
  },[])

  return (
    <div>
    <Navbar />
    <Hero />
    <Programs />
    <Trainers />
    <Contact />
    <Footer />
    </div>
  )
}

export default App
