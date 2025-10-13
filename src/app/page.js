'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { User } from "lucide-react";

export default function Home() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);

  // Increment progress
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval); 
          return 100;
        }
        return prev + 1;
      });
    }, 10);

    return () => clearInterval(interval);
  }, []);

  // Navigate when progress completes
  useEffect(() => {
    if (progress >= 100) {
      router.push("/portfolio/home");
    }
  }, [progress, router]);

  return (
    <main className="element flex flex-col gap-4 w-full h-screen items-center justify-center">
      <div className="flex flex-col gap-4 items-center justify-center">
        <button className="flex text-5xl text-white items-center gap-3 p-4 rounded-xl">
          <User size={60} />
          Loading
        </button>

        {/* Progress Bar */}
        <div className="w-72 h-2 bg-gray-700 rounded overflow-hidden">
          <div
            className="h-full bg-white rounded transition-all duration-100"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <div className="text-white text-lg">{`Loading... ${progress}%`}</div>
      </div>
    </main>
  );
}










// import Image from "next/image";
// import Test from "./test/page";

// export default function Home() {
//   return (
//     <div className="flex flex-col items-center justify-items-center min-h-screen gap-16 font-[family-name:var(--font-geist-sans)]">
//       <Test />
//     </div>
//   );
// }
