'use client';
import Navbar from "@/components/header/navbar";
import React from "react";
import { FaDownload, FaExternalLinkAlt } from "react-icons/fa";
import { GrYoga } from "react-icons/gr";
import { FaRunning } from "react-icons/fa";

const About = () => {
  return (
    <section id="about" className="element min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-100">
      <Navbar />

      {/* About Section */}
      <div className="max-w-6xl mx-auto px-6 pt-20">
        <h2 className="text-4xl font-bold text-center mb-6">About Me</h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Profile + Interests */}
          <div className="space-y-6 text-center md:text-left">
            <p className="text-gray-700 text-lg leading-relaxed">
              Hey! I'm a <span className="font-semibold text-gray-900">Full Stack Developer</span> who loves turning ideas into interactive, responsive web apps.
              <br /><br />
              I specialize in building full-stack applications with <strong className="text-gray-900">Express.js</strong>, <strong className="text-gray-900">React</strong>, and <strong className="text-gray-900">Node.js</strong>. I also work with <strong className="text-gray-900">Next.js</strong> for building performant, SEO-friendly websites.
              <br /><br />
              I'm constantly exploring new technologies and improving my skills. Highly efficient, passionate for learning new concepts and techniques. Aim to reach great heights in my career.
              <br /><br />
              Let's build something amazing together! 🚀
            </p>

            <p className="text-gray-700 text-lg">
              Beyond coding, I enjoy watching mythological series, movies, and playing outdoor games.  
              I’ve also participated in **Inter-University competitions** for <strong>Yoga</strong> and <strong>Long Distance Running</strong>.
            </p>
          </div>

          {/* Right - Education Timeline */}
          {/* Resume Buttons */}
          <div>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start py-4">
              <a
                href="/UnnatiResume.pdf"
                target="_blank"
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white font-medium shadow-md hover:bg-blue-700 transition"
              >
                View Resume <FaExternalLinkAlt size={16} />
              </a>
              <a
                href="/UnnatiResume.pdf"
                download="UnnatiResume.pdf"
                className="flex items-center gap-2 px-6 py-3 rounded-xl border border-blue-600 text-blue-600 font-medium hover:bg-blue-50 transition"
              >
                Download Resume <FaDownload size={16} />
              </a>
            </div>
          <div className="bg-white/20 shadow-lg rounded-2xl px-8 py-4 border border-gray-200">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Education</h3>
            <div className="space-y-4">
              <div className="text-center md:text-left">
                <h4 className="text-xl font-semibold">10<sup>th</sup> - Maharashtra Board</h4>
                <p className="text-gray-600">Sharada Mandir Highschool</p>
                <p className="text-sm text-gray-500">2014 - 75.80%</p>
              </div>
              <div className="text-center md:text-left">
                <h4 className="text-xl font-semibold">12<sup>th</sup> - Maharashtra Board</h4>
                <p className="text-gray-600">L. D. Sonawane Highschool</p>
                <p className="text-sm text-gray-500">2016 - 60.31%</p>
              </div>
              <div className="text-center md:text-left">
                <h4 className="text-xl font-semibold">Graduation - Mumbai University (Mathematics)</h4>
                <p className="text-gray-600">B. K. Birla College, Kalyan (W)</p>
                <p className="text-sm text-gray-500">2020 - 6.33 CGPA</p>
              </div>
              <div className="text-center md:text-left">
                <h4 className="text-xl font-semibold">Post Graduation - Mumbai University (MCA)</h4>
                <p className="text-gray-600">K. J. Somaiya College of Information Technology, Sion</p>
                <p className="text-sm text-gray-500">2024</p>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;














// 'use client';
// import Navbar from "@/components/header/navbar";
// import React from "react";

// const About = () => {
//   return (
//     <section id="about" className="element py-15">
//       <Navbar />
//       <div className="max-w-4xl mx-auto px-6 text-center">
//         <h2 className="text-3xl font-bold mb-6 pt-5">About Me</h2>
//         <p className="text-gray-700 text-lg leading-relaxed">
//           Hey! I'm a  <span className="font-semibold text-gray-900">Full stack developer</span> who loves turning ideas into interactive, responsive web apps.
//           <br /><br />
//           I specialize in building full-stack applications with <strong className="text-gray-900">Express.js</strong>, <strong className="text-gray-900">React</strong>, and <strong className="text-gray-900">Node.js</strong>. I also work with <strong className="text-gray-900">Next.js</strong> for building performant, SEO-friendly websites.
//           <br /><br />
//           I'm constantly exploring new technologies and improving my skills. Highly efficient, and passionate for learning new concepts and techniques. Aim to reach the heights in my career.
//           <br /><br />
//           Let's build something amazing together! 🚀
//         </p>
//       </div>
//       <div className="max-w-4xl mx-auto px-6 text-center">
//         <div className="text pl-4 pr-10">
//           <p className="text-xl pt-4">
//             My Interest that - I Like to watch mythological Series , Movies and Playing outdoor games. I have participated in Inter-University competitions for Yoga and Long Distance Running.
//           </p>
//         </div>
//         <div className="grid sm:grid-cols-1 md:grid-cols-3 pl-10">
//           <div>
//             <h4 className='text-2xl font-semibold ml-2 mr-2 pt-6'>10<sup>th</sup></h4>
//             <p>Maharashtra Board - </p><p> Sharada Mandir Highschool</p>
//             <p>2014 - 75.80%</p>
//           </div>
//           <div className="pt-6 ml-2 mr-2">
//             <h4 className='text-2xl font-semibold'>12<sup>th</sup></h4>
//             <p>Maharashtra Board - </p><p> L. D. Sonawane Highschool</p>
//             <p>2016 - 60.31%</p>
//           </div>
//           <div className="pt-6 ml-2 mr-2">
//             <h4 className='text-2xl font-semibold'>Graduation</h4>
//             <p>Mumbai University - </p><p> B. K. Birla College, Kalyan (W)</p>
//             <p>2020 - 6.33 CGPA</p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default About;