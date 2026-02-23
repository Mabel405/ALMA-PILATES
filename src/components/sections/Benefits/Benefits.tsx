"use client";

import { MotionTransition } from "@/components/MotionTransition/MotionTransition";
import { benefitsData } from "./Benefits.data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";

export function Benefits() {
  return (
    <section id="benefits" className="w-full py-12 md:py-16 lg:py-20 bg-background scroll-mt-40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-12 md:space-y-16">
        
        {/* Header */}
        <MotionTransition>
          <div className="text-center space-y-4 md:space-y-6">
            <Badge variant="secondary" className="text-xs px-3 py-1">
              Beneficios del pilates
            </Badge>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
              Resultados reales para tu cuerpo
              <br />
              <span className="bg-gradient-to-r from-pink-500 to-fuchsia-500 bg-clip-text text-transparent">
                  y tu bienestar
              </span>
            </h2>

            <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              El pilates no solo fortalece, también mejora tu postura, tu
              respiración y tu equilibrio emocional.
            </p>
          </div>
        </MotionTransition>

        <Separator />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {benefitsData.map((benefit, index) => (
            <MotionTransition key={benefit.id}>
              <Card className="rounded-2xl shadow-md hover:shadow-xl transition h-full">
                <CardHeader className="space-y-3 p-5 md:p-6">
                  <Badge variant="outline" className="w-fit text-xs px-2 py-0.5">
                    Beneficio {index + 1}
                  </Badge>

                  <CardTitle className="text-lg md:text-xl font-bold leading-tight">
                    {benefit.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4 p-5 md:p-6 pt-0">
                  <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                    {benefit.desc}
                  </p>


                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs md:text-sm text-muted-foreground">
                      <span>Impacto</span>
                      <span>{80 + index * 3}%</span>
                    </div>
                    <Progress value={80 + index * 3} className="h-1.5 md:h-2" />
                  </div>
                </CardContent>
              </Card>
            </MotionTransition>
          ))}
        </div>
      </div>
    </section>
  );
}