'use client';
import React, { useEffect } from 'react';
// import Image from "next/image";
import 'boxicons/css/boxicons.min.css';
// import * as motion from "motion/react-client";
// import { motion } from "framer-motion";
import GestureImage from './animation';
import "../globals.css";
import TypeWriter from './typewriter';
import Navbar from '@/components/header/navbar';

// Fixed paths below:
import About from '../about/page';
import Skills from '../skills/page';
import Projects from '../projects/page';
import Contact from '../contact/page';
import Experience from '../experience/page';

export default function PortfolioPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-black text-white">
        <div className="container mx-auto px-4 py-8">
          <TypeWriter />
          <GestureImage />
          <About />
          <Skills />
          <Projects />
          <Contact />
          <Experience />
        </div>
      </div>
    </>
  );
}









// 'use client';

// import React, { useEffect } from 'react';
// // import Image from "next/image";
// import 'boxicons/css/boxicons.min.css';
// // import * as motion from "motion/react-client";
// // import { motion } from "framer-motion";
// import GestureImage from './animation';
// import "../globals.css";
// import TypeWriter from './typewriter';
// import Navbar from '@/components/header/navbar';

// export default function PortfolioPage() {

//     return (
//         <div id="page">
//             <Navbar />
//             <div id="home" className='h-screen pt-40'>
//                 <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4 px-10">
//                     <div className="text-3xl text-gray-800 sm:pt-20 md:pt-40 sm:pl-54 justify-center">
//                         Hey! I'm <span className="text-black font-semibold">Unnati</span>
//                         <div>and I'm a passionate</div>
//                         <TypeWriter className='text text-blue-950'/>

//                     </div>
//                     <div className="flex justify-center items-center">
//                         <GestureImage className="py-0" />
//                     </div>
//                 </div>
//             </div>
//         </div>

//     );
// }
