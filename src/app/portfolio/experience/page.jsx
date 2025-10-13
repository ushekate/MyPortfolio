import Navbar from "@/components/header/navbar";
import React from "react";

const experiences = [
  {
    company: "Skz Tech",
    role: "Full Stack Developer",
    date: "Mar 2025 – Sep 2025",
    link: "https://linkmylogistics.com/",
    projects: [
      {
        title: "Digital Logistics Services Platform",
        points: [
          "Worked as Frontend and Backend Developer on a logistics services platform.",
          "Designed and implemented user-facing dashboard and forms.",
          "Developed features like real-time tracking integration, “Be a Merchant” signup flow, FAQ Support.",
          "Built responsive UI components for service categories (CFS, Transport, Warehouse, 3PL), along with dynamic news updates.",
        ],
      },
      {
        title: "EduLearn Web App",
        points: [
          "Developed core modules for student dashboards (attendance, assignments, courses, events, progress tracking).",
          "Built teacher features including gradebook, assignment management, class scheduling, and student leave approvals.",
          "Designed responsive UIs with Next.js, React, TailwindCSS, and ShadCN for seamless use across desktop and mobile.",
          "Integrated with PocketBase backend to manage authentication, role-based access (student/teacher), notifications, and file uploads.",
        ],
      },
    ],
  },
  {
    company: "Accennovate Tech Solutions Pvt. Ltd.",
    role: "Software Developer",
    date: "Nov 2022 – Feb 2025",
    projects: [
      {
        title: "Computer Training Institute Web App",
        points: [
          "Developed and maintained a comprehensive data management platform featuring lecture scheduling, student/teacher attendance tracking, fee collection, and event management.",
          "Optimized database queries and structures to ensure fast and reliable performance.",
          "Ensured responsive design and cross-platform compatibility for web and mobile versions.",
        ],
      },
      {
        title: "Online Notes and Syllabus Mobile App",
        points: [
          "Designed and built a mobile application for students to access study materials and syllabus anytime, anywhere.",
          "Integrated authentication and data storage with secure backend services.",
          "Improved user experience with clean navigation.",
        ],
      },
      {
        title: "Team Contribution",
        points: [
          "Trained and mentored interns, providing guidance on project workflows, coding practices, and technical problem-solving.",
          "Conducted code reviews to maintain high code quality, consistency, and adherence to best practices.",
        ],
      },
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="element min-h-screen py-16 bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold my-10 text-center">Experience</h2>
        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative pl-8 border-l-4 border-blue-600"
            >
              <div className="absolute -left-4 top-2 w-4 h-4 bg-blue-600 rounded-full" />
              <h3 className="text-xl font-semibold">{exp.role}</h3>
              <p className="text-gray-600 font-medium">{exp.company}</p>
              <p className="text-sm text-gray-500 mb-4">{exp.date}</p>
              {exp.link && (
                <a
                  href={exp.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline mb-4 block"
                >
                  {exp.link}
                </a>
              )}
              <div className="space-y-6">
                {exp.projects.map((project, idx) => (
                  <div key={idx}>
                    <h4 className="text-lg font-semibold mb-2">
                      {project.title}
                    </h4>
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      {project.points.map((point, pIdx) => (
                        <li key={pIdx}>{point}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;