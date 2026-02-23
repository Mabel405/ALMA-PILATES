"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";

export default function WhatsappFloat() {
  return (
    <Link
      href="https://wa.me/51907426378?text=Hola%20Pilates%20Studios,%20quiero%20hacer%20una%20reserva"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chatear por WhatsApp"
      className="fixed bottom-6 right-6 z-[2000] bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg 
                 transition-transform duration-300 ease-in-out hover:scale-110 hover:shadow-2xl flex items-center justify-center"
    >
      <MessageCircle className="w-6 h-6 animate-bounce-slow" />
    </Link>
  );
}