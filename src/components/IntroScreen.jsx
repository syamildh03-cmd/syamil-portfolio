
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const INTRO_TEXT = "WELCOME TO MY PORTFOLIO";

function IntroScreen({ onComplete }) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let index = 0;
    let timeout;

    const typingInterval = setInterval(() => {
      index += 1;
      setDisplayedText(INTRO_TEXT.slice(0, index));

      if (index >= INTRO_TEXT.length) {
        clearInterval(typingInterval);

        timeout = setTimeout(() => {
          onComplete();
        }, 1100);
      }
    }, 85);

    return () => {
      clearInterval(typingInterval);
      clearTimeout(timeout);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="intro-screen"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.04,
        filter: "blur(12px)",
      }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <div className="intro-content">
        <motion.div
          className="intro-orb"
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.45, 0.8, 0.45],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.p
          className="intro-subtitle"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          PERSONAL PORTFOLIO
        </motion.p>

        <h1 className="intro-title">
          {displayedText}
          <span className="typing-cursor">|</span>
        </h1>

        <motion.div
          className="intro-line"
          initial={{ width: 0 }}
          animate={{ width: "180px" }}
          transition={{ duration: 1.2, delay: 0.3 }}
        />

        <p className="intro-footer">
          SYAMIL DHIYAUL HAQ
        </p>
      </div>
    </motion.div>
  );
}

export default IntroScreen;
