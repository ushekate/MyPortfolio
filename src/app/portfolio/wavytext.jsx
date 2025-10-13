'use client';

import { useEffect, useState } from 'react';

export default function TypeWriter() {
    const words = ['Web Developer', 'Python Programmer', 'Web Designer'];
    const [currentWordIndex, setCurrentWordIndex] = useState(0);
    const [currentText, setCurrentText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentWord = words[currentWordIndex];
        const typingSpeed = isDeleting ? 40 : 100;

        const timeout = setTimeout(() => {
            setCurrentText((prev) =>
                isDeleting ? currentWord.slice(0, prev.length - 1) : currentWord.slice(0, prev.length + 1)
            );

            if (!isDeleting && currentText === currentWord) {
                setTimeout(() => setIsDeleting(true), 1000);
            } else if (isDeleting && currentText === '') {
                setIsDeleting(false);
                setCurrentWordIndex((prev) => (prev + 1) % words.length);
            }
        }, typingSpeed);

        return () => clearTimeout(timeout);
    }, [currentText, isDeleting, currentWordIndex]);

    return (
        <span className="text-xl font-medium">
            {currentText}
            <span className="animate-pulse">|</span>
        </span>
    );
}
