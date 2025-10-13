import Navbar from "@/components/header/navbar";
import React from "react";
import 'boxicons/css/boxicons.min.css';

const Contact = () => {
    return (
        <section id="contact" className="element min-h-screen">
            <Navbar />
            <div className="max-w-5xl mx-auto px-6 py-20">
                {/* Heading */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900">Get in Touch</h2>
                    <p className="mt-3 text-lg text-gray-600">
                        Have a project in mind or just want to say hi? Fill out the form below ✨
                    </p>
                </div>

                {/* Contact Form */}
                <div className="grid md:grid-cols-2 gap-12 items-start">
                    
                    {/* Form Section */}
                    <div className="bg-white/30 shadow-lg rounded-2xl p-8 border border-gray-200">
                        <form className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                                    Your Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    className="mt-2 block w-full rounded-xl border border-gray-300 px-4 py-2 text-gray-900 shadow-sm focus:border-blue-600 focus:ring-2 focus:ring-blue-100 sm:text-sm"
                                    placeholder="Unnati Shekate"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    className="mt-2 block w-full rounded-xl border border-gray-300 px-4 py-2 text-gray-900 shadow-sm focus:border-blue-600 focus:ring-2 focus:ring-blue-100 sm:text-sm"
                                    placeholder="unnatishekate@gmail.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows="4"
                                    required
                                    className="mt-2 block w-full rounded-xl border border-gray-300 px-4 py-2 text-gray-900 shadow-sm focus:border-blue-600 focus:ring-2 focus:ring-blue-100 sm:text-sm"
                                    placeholder="Write your message here..."
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full rounded-xl bg-blue-600 px-6 py-3 text-white font-semibold shadow-md hover:bg-blue-700 focus:ring-2 focus:ring-offset-1 focus:ring-blue-400 transition"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>

                    <div className="flex flex-col justify-center space-y-6 text-center md:text-left">
                        <h3 className="text-2xl font-semibold text-gray-800">Let’s Connect</h3>
                        <p className="text-gray-600">
                            You can also reach me directly via email or connect on social platforms.
                        </p>
                        
                        <div className="flex gap-6 justify-center md:justify-start text-2xl text-gray-600">
                            <a href="mailto:ushekate@gmail.com" className="hover:text-blue-600">
                                <i className="bx bx-envelope"></i>
                            </a>
                            <a href="https://www.linkedin.com/in/unnati-shekate-962b89269" target="_blank" className="hover:text-blue-600">
                                <i className="bx bxl-linkedin"></i>
                            </a>
                            <a href="https://github.com/ushekate" target="_blank" className="hover:text-blue-600">
                                <i className="bx bxl-github"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;