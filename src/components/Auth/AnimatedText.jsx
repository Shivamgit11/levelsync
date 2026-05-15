import React, { useState, useEffect } from "react";
import "./TypingEffect.css";

const TypingEffect = () => {
  const strings = [
  "Lead with Purpose.",
  "Build Beyond Limits.",
  "Think Bigger Every Day.",
  "Create Impact Together.",
  "Own the Outcome.",
  "Innovation Starts Here.",
  "Grow Through Challenges.",
  "Empower Every Level.",
  "Move Fast, Stay Focused.",
  "Collaboration Drives Success.",
];
  const [currentString, setCurrentString] = useState("");
  const [index, setIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [delay, setDelay] = useState(200); // Typing speed

  useEffect(() => {
    const type = () => {
      const fullText = strings[index];
      if (isDeleting) {
        setCurrentString(fullText.substring(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);
        setDelay(40);
      } else {
        setCurrentString(fullText.substring(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
        setDelay(40);
      }

      if (!isDeleting && charIndex === fullText.length) {
        setTimeout(() => setIsDeleting(true), 500);
      }

      if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % strings.length);
      }
    };

    const timer = setTimeout(type, delay);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, index, delay, strings]);

  return (
    <div className="type-wrap ">
      <span>{currentString}</span>
      <span className="typed-cursor">|</span>
    </div>
  );
};

export default TypingEffect;
