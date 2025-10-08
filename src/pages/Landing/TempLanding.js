import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Hero from "../../assets/images/hero.jpg";
import "./TempLanding.css";

const Landing = () => {
  return (
    <div className="hero">
      {/* Animated text section */}
      <motion.div
        className="intro-text"
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <span className="tagline1">Organize work and life</span> <br />
          <span className="tagline2">finally.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          Type just anything into the task field and TodoList’s <br />
          one-of-its-kind natural language recognition will instantly fill your
          to-do-list.
        </motion.p>

        <motion.div
          className="btn-group"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <Link className="btn red" to="/register">
            Register Now!
          </Link>
          <Link className="btn blue" to="/login">
            Login
          </Link>
        </motion.div>
      </motion.div>

      {/* Animated image */}
    <motion.div
      className="hero-image"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0, y: [0, -15, 0] }}
      transition={{
      duration: 1.2,           
      y: {                     
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  }}
      whileHover={{ scale: 1.05 }}  
>
  <img src={Hero} alt="hero" className="hero-img" />
   </motion.div>

    </div>
  );
};

export default Landing;
