"use client";

import { MotionTransition } from "@/components/MotionTransition/MotionTransition";
import { practiceTypes } from "./Practice.data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function Practice() {
  return (
    <section id="practice" className="w-full py-12 md:py-16 lg:py-20 bg-background scroll-mt-40 overflow-hidden">
      <MotionTransition>
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Texto */}
            <div className="space-y-6 md:space-y-8 max-w-xl">
              <Badge variant="secondary" className="text-xs px-3 py-1">
                Tipos de clases
              </Badge>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
                Encuentra la clase de pilates
                <br />
                <span className="bg-gradient-to-r from-pink-500 to-fuchsia-500 bg-clip-text text-transparent">
                  perfecta para ti
                </span>
              </h2>

              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
                Ofrecemos distintas modalidades para adaptarnos a tu nivel,
                objetivo y ritmo de vida. Desde principiantes hasta avanzados.
              </p>
            </div>

            {/* Cards */}
            <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
              {practiceTypes.map((item) => (
                <Card
                  key={item.id}
                  className="rounded-2xl shadow-md hover:shadow-xl transition h-full"
                >
                  <CardHeader className="p-5 md:p-6 pb-2">
                    <CardTitle className="text-lg md:text-xl font-bold">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-5 md:p-6 pt-0">
                    <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                      {item.desc}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </MotionTransition>
    </section>
  );
}