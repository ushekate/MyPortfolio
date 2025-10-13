// components/Skills.js
'use client';
import Navbar from "@/components/header/navbar";
import React from "react";
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaJava } from "react-icons/fa";
import { SiExpress, SiJavascript, SiTailwindcss, SiGithub, SiNextdotjs, SiBootstrap, SiCplusplus, SiPython, SiC } from "react-icons/si";

const skills = [
  { name: "HTML5", icon: <FaHtml5 className="text-orange-600" /> },
  { name: "CSS3", icon: <FaCss3Alt className="text-blue-600" /> },
  { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
  { name: "React", icon: <FaReact className="text-cyan-400" /> },
  { name: "Next.js", icon: <SiNextdotjs className="text-black dark:text-white" /> },
  { name: "Node.js", icon: <FaNodeJs className="text-green-600" /> },
  { name: "Express.js", icon: <SiExpress className="text-gray-700" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-teal-400" /> },
  { name: "Bootstrap", icon: <SiBootstrap className="text-purple-600" /> },
  { name: "Git", icon: <FaGitAlt className="text-red-500" /> },
  { name: "GitHub", icon: <SiGithub className="text-black dark:text-white" /> },
  { name: "Python", icon: <SiPython className="text-blue-500" /> },
  { name: "Java", icon: <FaJava className="text-red-700" /> },
  { name: "C", icon: <SiC className="text-blue-800" /> },
  {name: "C++", icon: <SiCplusplus className="text-blue-600" />},
];

export default function Skills(){
  return (
    <section id="skills" className="py-10 element min-h-screen">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-10 pt-10 text-center">Skills</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center p-4 bg-gray-200 opacity-40 rounded-xl shadow hover:scale-105 hover:bg-gray-100 hover:opacity-90 transition-transform">
              <div className="text-4xl mb-2">{skill.icon}</div>
              <p className="text-sm font-medium">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};