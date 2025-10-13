'use client';

import React from 'react';
import 'boxicons/css/boxicons.min.css';
import * as motion from "motion/react-client";
import GestureImage from '../animation';
import Navbar from '@/components/header/navbar';
import TypeWriter from '../typewriter';

export default function Test() {
    return (
        <div id="page" className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-gray-100">
            <Navbar />
            <div id="home" className="pt-18 sm:pt-36 md:pt-30 px-6">
                <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-7xl mx-auto">
                    
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-6 text-center md:text-left"
                    >
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                            Hey! I'm{" "}
                            <span className="text-blue-700">Unnati</span>
                        </h1>
                        <h2 className="text-2xl md:text-3xl text-gray-800 font-medium">
                            and I'm a passionate
                        </h2>
                        <TypeWriter className="text-blue-900 text-xl md:text-2xl font-semibold" />

                        <div className="flex flex-wrap gap-4 justify-center md:justify-start pt-4">
                            <a
                                href="/portfolio/projects"
                                className="px-6 py-3 rounded-2xl bg-blue-700 text-white font-medium shadow-md hover:bg-blue-800 transition"
                            >
                                View My Work
                            </a>
                            <a
                                href="/portfolio/contact"
                                className="px-6 py-3 rounded-2xl border border-blue-700 text-blue-700 font-medium hover:bg-blue-50 transition"
                            >
                                Contact Me
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="flex justify-center"
                    >
                        <GestureImage />
                    </motion.div>
                </div>
            </div>
        </div>
    );
}














// 'use client';

// import React, { useEffect } from 'react';
// import Image from "next/image";
// import 'boxicons/css/boxicons.min.css';
// import * as motion from "motion/react-client"
// import GestureImage from '../animation';
// import Navbar from '@/components/header/navbar';
// import TypeWriter from '../typewriter';


// export default function Test() {

//     return (
//         <div id="page">
//             <Navbar />
//             <div id="home" className='pt-40'>
//                 <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4">
//                     <div className="text-3xl text-gray-800 sm:pt-20 md:pt-40 sm:pl-54 justify-center">
//                         Hey! I'm <span className="text-black font-semibold">Unnati</span>
//                         <div>and I'm a passionate</div>
//                         <TypeWriter className='text text-blue-950'/>

//                     </div>
//                     <div className="flex justify-center items-center">
//                         <GestureImage />
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }
