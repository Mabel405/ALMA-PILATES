"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Star, Quote } from "lucide-react";
import { testimonialsData } from "./Testimonials.data";
import { MotionTransition } from "@/components/MotionTransition/MotionTransition";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export function Testimonials() {
  return (
    <section id="testimonios" className="w-full py-12 md:py-16 lg:py-20 bg-background scroll-mt-40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-12 md:space-y-16">
        
        {/* Header */}
        <MotionTransition>
          <div className="text-center space-y-4 md:space-y-6">
            <Badge variant="secondary" className="text-xs px-3 py-1">
              Testimonios
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
              Personas reales,{" "}
              <span className="bg-gradient-to-r from-pink-500 to-fuchsia-500 bg-clip-text text-transparent">
                  resultados reales
              </span>
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Esto es lo que dicen quienes ya entrenan con nosotros y transformaron su bienestar.
            </p>
          </div>
        </MotionTransition>

        {/* Carousel con Shadcn */}
        <MotionTransition>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {testimonialsData.map((item) => (
                <CarouselItem 
                  key={item.id} 
                  className="pl-2 md:pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
                >
                  <Card className="rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-0 bg-gradient-to-b from-white to-pink-50/30 h-full">
                    <CardContent className="p-6 md:p-8 space-y-4 md:space-y-6 flex flex-col h-full">
                      
                      {/* Quote decorativo */}
                      <Quote className="text-pink-200 w-8 h-8 md:w-10 md:h-10" />

                      {/* Stars */}
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            className={`${
                              i < item.rating
                                ? "text-yellow-400 fill-yellow-400"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>

                      {/* Comment */}
                      <p className="text-muted-foreground text-sm md:text-base leading-relaxed flex-1">
                        “{item.comment}”
                      </p>

                      {/* User */}
                      <div className="flex items-center gap-3 pt-4 border-t border-pink-100">
                        <Avatar className="h-10 w-10 md:h-12 md:w-12 border-2 border-pink-200">
                          <AvatarImage src={item.image} />
                          <AvatarFallback className="bg-pink-100 text-pink-600">
                            {item.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>

                        <div>
                          <p className="font-semibold text-sm md:text-base">{item.name}</p>
                          <p className="text-xs md:text-sm text-muted-foreground">{item.role}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            
            {/* Controles del carrusel */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <CarouselPrevious className="static translate-y-0 border-pink-200 hover:bg-pink-100 hover:border-pink-300" />
              <CarouselNext className="static translate-y-0 border-pink-200 hover:bg-pink-100 hover:border-pink-300" />
            </div>
          </Carousel>
        </MotionTransition>

      </div>
    </section>
  );
}