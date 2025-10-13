'use client';

import React, { useState } from 'react';
import { GoCodeReview } from "react-icons/go";
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { href: "/portfolio/home", label: "Home" },
        { href: "/about", label: "About" },
        { href: "/skills", label: "Skills" },
        { href: "/projects", label: "Projects" },
        { href: "/experience", label: "Experience" },
        { href: "/contact", label: "Contact" }
    ];

    return (
        <main>
            <nav className="fixed top-0 left-0 w-full bg-white/30 backdrop-blur-md shadow-sm z-50">
                <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
                    <div className="relative flex h-16 items-center justify-between">
                        <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
                            <h1 className="font-bold text-3xl text-gray-700 mt-2 flex items-center gap-2">
                                <GoCodeReview size={28} className='flex justify-start sm:justify-start' />
                            </h1>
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
                        <div className="absolute inset-y-0 right-0 flex items-center sm:static sm:inset-auto sm:ml-6 sm:pr-0">
                            <button
                                type="button"
                                className="sm:hidden p-2 rounded-md text-gray-700 hover:text-white hover:bg-gray-700"
                                onClick={() => setIsOpen(!isOpen)}
                            >
                                <span className="sr-only">Open main menu</span>
                                <div className="flex flex-col space-y-1.5">
                                    <span className="w-6 h-0.5 bg-current block transition-transform duration-200 ease-in-out" style={{ transform: isOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }}></span>
                                    <span className={`w-6 h-0.5 bg-current block transition-all duration-200 ease-in-out ${isOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                                    <span className="w-6 h-0.5 bg-current block transition-transform duration-200 ease-in-out" style={{ transform: isOpen ? 'rotate(-45deg) translate(7px, -6px)' : 'none' }}></span>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile menu, show/hide based on menu state. */}
                <div className={`${isOpen ? 'block' : 'hidden'} sm:hidden absolute top-16 right-0 w-50  bg-white/80 backdrop-blur-md shadow-lg z-40`}>
                    <div className="px-2 pt-2 pb-3 space-y-1">
                        {links.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className={`block px-3 py-2 rounded-md text-base font-medium transition ${isActive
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
            </nav>
        </main>
    );
}










// 'use client';

// import React from 'react';
// import { GoCodeReview } from "react-icons/go";
// import { usePathname } from 'next/navigation';

// export default function Navbar() {
//     const pathname = usePathname();

//     const links = [
//         { href: "/portfolio/home", label: "Home" },
//         { href: "/about", label: "About" },
//         { href: "/skills", label: "Skills" },
//         { href: "/projects", label: "Projects" },
//         { href: "/experience", label: "Experience" },
//         { href: "/contact", label: "Contact" }
//     ];


//     return (
//         <main>
//             <nav className="fixed top-0 left-0 w-full bg-white/30 backdrop-blur-md shadow-sm z-50">
//                 <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
//                     <div className="relative flex h-16 items-center justify-between">

//                         {/* Logo */}
//                         <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
//                             <h1 className="font-bold text-3xl text-gray-700 mt-2 flex items-center gap-2">
//                                 <GoCodeReview size={28} />
//                             </h1>

//                             {/* Navigation Links */}
//                             <div className="hidden sm:ml-6 sm:block">
//                                 <div className="flex space-x-4">
//                                     {links.map((link) => {
//                                         const isActive = pathname === link.href;
//                                         return (
//                                             <a
//                                                 key={link.href}
//                                                 href={link.href}
//                                                 className={`rounded-md px-3 py-2 text-md font-medium transition ${isActive
//                                                         ? "bg-blue-600 text-white"
//                                                         : "text-gray-800 hover:bg-gray-700 hover:text-white"
//                                                     }`}
//                                             >
//                                                 {link.label}
//                                             </a>
//                                         );
//                                     })}
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </nav>
//         </main>
//     );
// }