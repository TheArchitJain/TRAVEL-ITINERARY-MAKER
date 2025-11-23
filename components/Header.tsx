"use client";

import Image from "next/image";

export default function Header({ title }: { title: string }) {
  return (
    <header className="bg-white shadow px-8 py-4 sticky top-0 z-10">
      <div className="w-full flex items-center justify-between px-6">


        {/* LEFT SIDE → LOGO + TITLE */}
        <div className="flex items-center gap-4 ml-2">
          <Image
            src="/logo.png"
            alt="Logo"
            width={60}
            height={60}
            className="object-contain"
            priority
          />

          <h1 className="text-xl font-semibold">{title}</h1>
        </div>

        {/* RIGHT SIDE → NAV BUTTONS */}
        <nav className="space-x-4 text-base">
          <button
            type="button"
            className="text-blue-600 px-5 py-2 rounded-lg hover:bg-blue-50 transition-all duration-150 font-medium"
            onClick={() => (window.location.href = '/create')}
          >
            Create
          </button>

          <button
            type="button"
            className="text-blue-600 px-5 py-2 rounded-lg hover:bg-blue-50 transition-all duration-150 font-medium"
            onClick={() => (window.location.href = '/saved')}
          >
            Saved
          </button>
        </nav>


      </div>
    </header>
  );
}
