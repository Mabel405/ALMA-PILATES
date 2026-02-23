"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export function Navbar() {
  const router = useRouter();

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => router.push("/")}>
          <img src="/images/logo/logo.png" alt="Logo Pilates" className="h-10 w-auto" />
          <span className="font-extrabold text-xl sm:text-2xl md:text-3xl tracking-tight">Alma Pilates</span>
        </div>

        <nav className="hidden md:flex gap-6">
          <Link href="#inicio" className="hover:text-pink-500 transition">Inicio</Link>
          <Link href="#about" className="hover:text-pink-500 transition">Nosotros</Link>
          <Link href="#practice" className="hover:text-pink-500 transition">Clases</Link>
          <Link href="#benefits" className="hover:text-pink-500 transition">Beneficios</Link>
          <Link href="#gallery" className="hover:text-pink-500 transition">Galería</Link>
          <Link href="#testimonios" className="hover:text-pink-500 transition">Testimonios</Link>
          <Link href="#faq" className="hover:text-pink-500 transition">¿Preguntas?</Link>
        </nav>

        <div className="flex items-center gap-4">
       
        </div>

      </div>
    </header>
  );
}