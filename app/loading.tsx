
import Image from "next/image";

export default function Loading() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#080a11] text-white">
      <div className="w-24 h-24 mb-6 mentorverse-loading">
        <Image
          src="/Mentorverse_%20Learn,%20Grow,%20Achieve.png"
          alt="MENTORVERSE Logo"
          width={96}
          height={96}
          priority
          className="w-full h-full object-contain"
        />
      </div>

      <h1 className="text-2xl font-extrabold tracking-widest">
        MENTORVERSE
      </h1>

      <p className="text-sm text-purple-300 mt-2">
        Learn. Grow. Achieve.
      </p>

      <p className="text-xs text-gray-500 mt-8">
        Preparing your learning universe...
      </p>

      <div className="w-40 h-1 bg-white/10 rounded-full mt-5 overflow-hidden">
        <div className="h-full w-1/2 bg-purple-400 rounded-full animate-pulse" />
      </div>
    </main>
  );
}
