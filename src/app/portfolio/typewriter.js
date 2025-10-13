import { useEffect, useRef } from "react";
import Typed from "typed.js";


export default function TypeWriter() {
    const el = useRef(null);
    const typed = useRef(null);
  
    useEffect(() => {
      const options = {
        strings: ["Web Developer", "Frontend Developer", "Backend Developer", "Full Stack Developer", "Python Programmer"],
        typeSpeed: 50,
        backSpeed: 50,
        loop: true,
      };
  
      typed.current = new Typed(el.current, options);
      return () => {
        typed.current.destroy();
      };
    }, []);
  
    return (
      <span ref={el} className="text-3xl font-bold text-black" />
    );
  }