"use client";

import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { MotionTransition } from "@/components/MotionTransition/MotionTransition";

export function About() {
  return (
    <section id="about" className="w-full py-12 md:py-16 lg:py-20 bg-background scroll-mt-40 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 space-y-12 md:space-y-16 lg:space-y-20">

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-4 md:space-y-6">
            <Badge variant="secondary" className="text-xs px-3 py-1">
              Sobre nosotros
            </Badge>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight leading-tight">
              Movimiento consciente para {" "}
              <span className="bg-gradient-to-r from-pink-500 to-fuchsia-500 bg-clip-text text-transparent">
                  una vida en equilibrio
              </span>
            </h2>

            <p className="text-muted-foreground text-base sm:text-lg lg:text-xl leading-relaxed">
              En nuestro estudio de <strong>Pilates</strong> creemos que el cuerpo 
              es un reflejo del bienestar interior. Creamos un espacio donde el 
              movimiento, la respiración y la atención plena se unen.
            </p>

            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Acompañamos tu proceso con clases diseñadas para fortalecer, 
              flexibilizar y reconectar contigo mismo.
            </p>
          </div>

          <MotionTransition>
            <div className="relative h-[300px] md:h-[350px] lg:h-[400px] w-full overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/images/about/studio.jpg"
                alt="Estudio de pilates"
                fill
                className="object-cover"
                priority
              />
            </div>
          </MotionTransition>
        </div>

        <Separator />

        {/* BLOQUE EXTRA */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <MotionTransition>
            <div className="relative h-[300px] md:h-[350px] lg:h-[400px] w-full overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/images/about/girl.jpg"
                alt="Espacio de pilates"
                fill
                className="object-cover"
              />
            </div>
          </MotionTransition>

          <div className="space-y-4 md:space-y-6">
            <Badge variant="secondary" className="text-xs px-3 py-1">
              Nuestra filosofía
            </Badge>

            <h3 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight leading-tight">
              Cuidar tu cuerpo es {" "}
              <span className="bg-gradient-to-r from-pink-500 to-fuchsia-500 bg-clip-text text-transparent">
                  una forma de quererte
              </span>
            </h3>

            <p className="text-muted-foreground text-base sm:text-lg lg:text-xl leading-relaxed">
              Cada clase está pensada para ayudarte a fortalecer tu cuerpo 
              sin forzarlo, respetando tus límites y potenciando tu progreso 
              con constancia y conciencia corporal.
            </p>

            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Nuestro enfoque combina técnica, respiración y acompañamiento 
              cercano para que te sientas seguro en cada movimiento.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}