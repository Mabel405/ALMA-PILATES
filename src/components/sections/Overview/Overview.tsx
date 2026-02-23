"use client"

import Image from "next/image"
import { MotionTransition } from "@/components/MotionTransition/MotionTransition"
import { Badge } from "@/components/ui/badge"
import { Sparkles } from "lucide-react"

export function Overview() {
  return (
    <section id="overview" className="w-full pt-20 pb-12 md:py-24 lg:py-32 bg-gradient-to-b from-white to-pink-50/30 overflow-hidden">
      <MotionTransition>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid items-center gap-12 lg:gap-16 md:grid-cols-2">
            <div className="relative order-1 md:order-1 flex justify-center md:justify-start">
              <div className="absolute -top-20 -left-20 w-96 h-96 bg-gradient-to-br from-pink-200 to-fuchsia-200 rounded-full blur-3xl opacity-30 animate-pulse"></div>
              <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-gradient-to-tr from-pink-300 to-fuchsia-300 rounded-full blur-3xl opacity-30 animate-pulse delay-1000"></div>
              <div className="relative z-10 w-full max-w-lg">
                <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-4 border border-white/20 transform -rotate-3 hover:rotate-0 transition-transform duration-700">
                  <div className="relative w-full h-[350px] md:h-[450px] rounded-2xl overflow-hidden">
                    <Image
                      src="/images/overview/hero-2.jpg"
                      alt="Clase de pilates en el estudio"
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-700"
                      priority
                    />
                  </div>
                </div>
              </div>
            </div>


            <div className="space-y-6 md:space-y-8 order-2 md:order-2">
              <Badge variant="secondary" className="text-xs px-4 py-1.5 bg-pink-100 text-pink-600 hover:bg-pink-100 border-0 shadow-sm animate-pulse">
                <Sparkles className="w-3 h-3 mr-1" /> Bienestar y movimiento consciente
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight leading-tight">
                Un estudio de pilates{" "}
                <span className="bg-gradient-to-r from-pink-500 to-fuchsia-500 bg-clip-text text-transparent">
                  pensado para ti
                </span>
              </h1>
              <p className="text-muted-foreground text-base sm:text-lg lg:text-xl leading-relaxed max-w-xl">
                Combinamos clases presenciales y online para que entrenes cuando quieras, 
                con instructores certificados y programas diseñados para <span className="font-semibold text-pink-600">resultados reales</span>.
              </p>
            </div>

          </div>
        </div>
      </MotionTransition>


      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.5; }
        }
        .animate-pulse {
          animation: pulse 4s infinite;
        }
        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </section>
  )
}