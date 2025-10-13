'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import '../../app/globals.css'
import { useEffect, useRef } from "react";
import Typed from "typed.js";


export default function GestureImage() {
  return (
    <div className="flex justify-center items-center h-screen sm:pb-50">
      <motion.div
        className="cursor-grab active:cursor-grabbing"
      >
        <Image
          id='image'
          src="/anime.jpeg"
          alt="Unnati"
          width={300}
          height={300}
          className="rounded-full border border-radius-100 shadow-lg"
          priority
        />
      </motion.div>
    </div>
  );
}
