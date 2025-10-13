import Navbar from "@/components/header/navbar";
import { BookOpen, Brain, Gamepad, Globe, ListCheck } from "lucide-react";
import React from "react";

const projects = [
  {
    title: "EduLearn",
    icon: <BookOpen />,
    description:"A Website Application (EduLearn) built with React JS, Next JS, Tailwind CSS and Pocketbase for store the backend data to showcase skills",
    techStack: ["HTML", "CSS", "JavaScript"],
    sourceLink: "https://github.com/ushekate/EduLearn",
  },
  {
    title: "Website",
    icon: <Globe />,
    description:"A Website built with HTML, CSS, Tailwind CSS and JavaScript add pages like Home, About Us, Our Gallary, Enquiry Form, Contact and Location.",
    techStack: ["HTML", "CSS", "JavaScript"],
    liveLink: "https://ushekate.github.io/webtask.github.io/",
    sourceLink: "https://github.com/ushekate/webtask.github.io",
  },
  {
    title: "Quiz App",
    icon: <Brain />,
    description:"A Website Application (Quiz Application - Solve Multiple Choice Questions) built with HTML, CSS and JavaScript to showcase skills",
    techStack: ["HTML", "CSS", "JavaScript"],
    liveLink: "https://ushekate.github.io/quizwebapp/",
    sourceLink: "https://github.com/ushekate/quizwebapp",
  },
  {
    title: "TODO App",
    icon: <ListCheck />,
    description:"A Website Application (To-Do List) built with React JS, Next JS and Tailwind CSS to showcase skills",
    techStack: ["React JS", "Next JS", "Tailwind CSS"],
    sourceLink: "https://github.com/ushekate/todoList",
  },
  {
    title: "Tic Tac Toe",
    icon: <Gamepad />,
    description:"A Website Application (Tic Tac Toe) built with HTML, CSS and JavaScript to showcase skills",
    techStack: ["HTML", "CSS", "JavaScript"],
    liveLink: "https://ushekate.github.io/Tik-Tic-Toe/",
    sourceLink: "https://github.com/ushekate/Tik-Tic-Toe",
  },
  {
    title: "Game Project",
    icon: <Gamepad />,
    description:"A Website Application (Game Project) built with HTML, CSS and JavaScript to showcase skills",
    techStack: ["HTML", "CSS", "JavaScript"],
    sourceLink: "https://github.com/ushekate/game.github.io",
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-6 element h-screen pt-16">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-10 pt-5 text-center">Projects</h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl flex gap-2 font-semibold mb-2">{project.icon}{project.title}</h3>
              <p className="text-gray-700 mb-3">{project.description}</p>
              <p className="text-sm text-gray-500 mb-3">
                <strong>Tech Stack:</strong> {project.techStack.join(", ")}
              </p>
              <div className="flex gap-4">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  Live Demo
                </a>
                <a
                  href={project.sourceLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  Source Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
