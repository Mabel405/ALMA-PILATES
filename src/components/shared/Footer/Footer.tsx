"use client";

import Link from "next/link";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Footer() {
  return (
    <footer className="w-full bg-background border-t overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-16 lg:py-20 space-y-12 md:space-y-16">
        
        {/* Top - Grid Responsive */}
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          
          {/* Marca */}
          <div className="space-y-4">
            <h3 className="text-xl md:text-2xl font-extrabold tracking-tight">
              Alma Pilates
            </h3>
            <p className="text-muted-foreground text-sm md:text-base max-w-sm">
              Un espacio para conectar con tu cuerpo, mejorar tu postura y
              entrenar con conciencia.
            </p>
            <Badge variant="secondary" className="text-xs px-3 py-1">
              Bienestar & Movimiento
            </Badge>

            
          </div>

          {/* Navegación */}
          <div className="space-y-3">
            <h4 className="font-semibold text-base md:text-lg">Secciones</h4>
            <ul className="space-y-2 text-muted-foreground text-sm md:text-base">
              <li>
                <Link href="#overview" className="hover:text-foreground transition inline-block py-1">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="#about" className="hover:text-foreground transition inline-block py-1">
                  Nosotros
                </Link>
              </li>
              <li>
                <Link href="#practice" className="hover:text-foreground transition inline-block py-1">
                  Clases
                </Link>
              </li>
              <li>
                <Link href="#benefits" className="hover:text-foreground transition inline-block py-1">
                  Beneficios
                </Link>
              </li>
              <li>
                <Link href="#faq" className="hover:text-foreground transition inline-block py-1">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div className="space-y-3">
            <h4 className="font-semibold text-base md:text-lg">Contacto</h4>
            <ul className="space-y-2 text-muted-foreground text-sm md:text-base">
              <li className="flex items-start gap-2">
                <span>📍</span> Lima, Perú
              </li>
              <li className="flex items-start gap-2">
                <span>📞</span> +51 907 426 378
              </li>
              <li className="flex items-start gap-2 break-all">
                <span>✉️</span> contacto@almapilates.com.pe
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div className="space-y-4">
            <h4 className="font-semibold text-base md:text-lg">Empieza hoy</h4>
            <p className="text-muted-foreground text-sm md:text-base">
              Reserva tu primera clase y empieza a cuidar tu cuerpo.
            </p>
          </div>
        </div>

        <Separator />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row gap-3 items-center justify-between text-xs md:text-sm text-muted-foreground text-center md:text-left">
          <p>
            © {new Date().getFullYear()} Alma Pilates. Todos los derechos reservados.
          </p>
          <p>
            Hecho con <span className="text-pink-500">💖</span> por{"Mabel"}
            <span className="font-medium text-foreground hover:text-pink-500 transition-colors">
              
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}