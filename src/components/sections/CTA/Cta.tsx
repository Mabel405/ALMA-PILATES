"use client";

import { MotionTransition } from "@/components/MotionTransition/MotionTransition";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function Cta() {
  const whatsappNumber = "51907426378";
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;

  return (
    <section id="cta" className="w-full py-12 md:py-16 lg:py-20 bg-background scroll-mt-40 overflow-hidden">
      <MotionTransition>
        <Card className="relative overflow-hidden rounded-2xl shadow-lg bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white border-0">
          

          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          
          <CardHeader className="space-y-4 md:space-y-6 p-6 md:p-8">
            <Badge variant="secondary" className="w-fit text-pink-600 text-xs px-3 py-1">
              Empieza hoy
            </Badge>

            <CardTitle className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Regálale bienestar a tu cuerpo
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-6 md:space-y-8 p-6 md:p-8 pt-0 md:pt-0">
            <p className="max-w-2xl text-white/90 text-base sm:text-lg leading-relaxed">
              Da el primer paso hacia una mejor postura, más energía y menos
              estrés. Tu primera clase de pilates puede ser hoy mismo.
            </p>

            <Separator className="bg-white/20" />

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
            
              <Button 
                size="default" 
                variant="outline" 
                className="rounded-xl border-white text-black hover:bg-white/20 hover:text-white active:bg-white/30 transition-colors px-6 py-5 text-base font-medium"
                onClick={() => window.open(whatsappUrl, '_blank')}
              >
                Escríbenos por WhatsApp
              </Button>
            </div>
          </CardContent>
        </Card>
      </MotionTransition>
    </section>
  );
}