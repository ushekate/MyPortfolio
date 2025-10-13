'use client';

import React, { useEffect } from 'react';
import Image from "next/image";
import 'boxicons/css/boxicons.min.css';
import * as motion from "motion/react-client"
import GestureImage from './animation';
// import Projects from './projects';
// import '../../app/globals.css';
import "../globals.css";

import TypeWriter from './typewriter';
// import Skills from './skills';
// import About from './about';
// import About from './portfolio/about/page';
// import Contact from './contact';
import Navbar from '@/components/header/navbar';


export default function Test() {

    return (
        <div id="page">
            <Navbar />
            {/* <nav className='fixed top-0 left-0 w-full bg-white/30'>
                <div className='mx-auto max-w-7xl px-2 sm:px-6 lg:px-8'>
                    <div className='relative flex h-16 items-center justify-between'>
                        <div className='absolute inset-y-0 left-0 flex items-center sm:hidden'>
                            <button type="button" className="relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-700 hover:text-white focus:ring-2 focus:ring-white focus:outline-hidden focus:ring-inset">
                                <svg className="block w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                                </svg>
                            </button>
                        </div>
                        <div className='flex flex-1 items-center justify-center sm:items-stretch sm:justify-start'>
                            <h1 className='bolder text-3xl text-gray-600'> <GoCodeReview /> </h1>

                            <div className='hidden sm:ml-6 sm:block'>
                                <div className='flex space-x-4'>
                                    <a href="#home" className="rounded-md px-3 py-2 text-md font-medium text-black hover:bg-gray-700 hover:text-white">Home</a>
                                    <a href="#about" className="rounded-md px-3 py-2 text-md font-medium text-black hover:bg-gray-700 hover:text-white">About</a>
                                    <a href="#skills" className="rounded-md px-3 py-2 text-md font-medium text-black hover:bg-gray-700 hover:text-white">Skills</a>
                                    <a href="#projects" className="rounded-md px-3 py-2 text-md font-medium text-black hover:bg-gray-700 hover:text-white">Projects</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </nav> */}

            <div id="home" className='h-screen pt-40'>
                <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4 px-10">
                    <div className="text-3xl text-gray-800 sm:pt-20 md:pt-40 sm:pl-54 justify-center">
                        Hey! I'm <span className="text-black font-semibold">Unnati</span>
                        <div>and I'm a passionate</div>
                        <TypeWriter className='text text-blue-950'/>

                    </div>
                    <div className="flex justify-center items-center">
                        <GestureImage className="py-0" />
                    </div>
                </div>
            </div>
            <div>
                <About />
            </div>
            
            <div>
                <Skills />
            </div>

            <div>
                <Projects />
            </div>
            <div>
                <Contact />
            </div>
        </div>

    );
}
