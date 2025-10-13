'use client';

import React from 'react';
import { GoCodeReview } from "react-icons/go";
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const pathname = usePathname();

    const links = [
        { href: "/portfolio", label: "Home" },
        { href: "/about", label: "About" },
        { href: "/skills", label: "Skills" },
        { href: "/projects", label: "Projects" },
        { href: "/experience", label: "Experience" },
        { href: "/contact", label: "Contact" }
    ];

    // const links = [
    //     { href: "/portfolio/home", label: "Home" },
    //     { href: "/portfolio/about/page", label: "About" },
    //     { href: "/portfolio/skills", label: "Skills" },
    //     { href: "/portfolio/projects", label: "Projects" },
    //     { href: "/portfolio/experience", label: "Experience" },
    //     { href: "/portfolio/contact", label: "Contact" },
    // ];

    return (
        <main>
            <nav className="fixed top-0 left-0 w-full bg-white/30 backdrop-blur-md shadow-sm z-50">
                <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
                    <div className="relative flex h-16 items-center justify-between">

                        {/* Logo */}
                        <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
                            <h1 className="font-bold text-3xl text-gray-700 mt-2 flex items-center gap-2">
                                <GoCodeReview size={28} />
                            </h1>

                            {/* Navigation Links */}
                            <div className="hidden sm:ml-6 sm:block">
                                <div className="flex space-x-4">
                                    {links.map((link) => {
                                        const isActive = pathname === link.href;
                                        return (
                                            <a
                                                key={link.href}
                                                href={link.href}
                                                className={`rounded-md px-3 py-2 text-md font-medium transition ${isActive
                                                        ? "bg-blue-600 text-white"
                                                        : "text-gray-800 hover:bg-gray-700 hover:text-white"
                                                    }`}
                                            >
                                                {link.label}
                                            </a>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </main>
    );
}