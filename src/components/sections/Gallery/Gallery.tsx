"use client";
import { useState } from "react";
import Image from "next/image";
import { MotionTransition } from "@/components/MotionTransition/MotionTransition";
import { galleryData } from "./Gallery.data";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { X } from "lucide-react";

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [filter, setFilter] = useState<string>("todas");

  const categories = [
    { id: "todas", label: "Todas" },
    { id: "estudio", label: "Estudio" },
    { id: "clases", label: "Clases" },
    { id: "equipo", label: "Equipo" },
  ];

  const filteredImages = filter === "todas" 
    ? galleryData 
    : galleryData.filter(img => img.category === filter);

  return (
    <section id="gallery" className="w-full py-12 md:py-16 lg:py-20 bg-background scroll-mt-40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-12 md:space-y-16">
        
        {/* Header */}
        <MotionTransition>
          <div className="text-center space-y-4 md:space-y-6">
            <Badge variant="secondary" className="text-xs px-3 py-1">
              Galería del estudio
            </Badge>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
              Así se vive una clase de
              <br />
              <span className="bg-gradient-to-r from-pink-500 to-fuchsia-500 bg-clip-text text-transparent">
                  pilates con nosotros
              </span>
            </h2>

            <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Conoce nuestros espacios, el ambiente de las clases y cómo es la
              experiencia dentro del estudio.
            </p>
          </div>
        </MotionTransition>

        <Separator />

        {/* Filtros */}
        <MotionTransition>
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
            {categories.map((cat) => (
              <Button
                key={cat.id}
                variant={filter === cat.id ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(cat.id)}
                className={`rounded-full text-xs md:text-sm px-4 md:px-5 py-1 md:py-2 h-auto ${
                  filter === cat.id 
                    ? "bg-pink-500 hover:bg-pink-600 text-white" 
                    : "hover:border-pink-300 hover:text-pink-600"
                }`}
              >
                {cat.label}
              </Button>
            ))}
          </div>
        </MotionTransition>

        {/* Grid de imágenes */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {filteredImages.map((img) => (
            <MotionTransition key={img.id}>
              <Dialog>
                <DialogTrigger asChild>
                  <Card 
                    className="overflow-hidden rounded-xl md:rounded-2xl cursor-pointer group border-0 shadow-md hover:shadow-xl transition-all"
                    onClick={() => setSelectedImage(img.id)}
                  >
                    <div className="relative h-32 sm:h-40 md:h-48 lg:h-56 w-full overflow-hidden">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <Badge className="absolute bottom-2 left-2 bg-pink-500/90 text-white border-0 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                        {img.category}
                      </Badge>
                    </div>
                  </Card>
                </DialogTrigger>

                <DialogContent className="max-w-5xl w-[95vw] p-1 md:p-2 bg-black/95 border-0">
                  <DialogTitle className="sr-only">Imagen de galería</DialogTitle>
                  <div className="relative w-full h-[50vh] md:h-[70vh]">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-contain"
                      quality={100}
                    />
                  </div>
                  
                  {/*carrusel dentro del modal */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] max-w-md">
                    <Carousel
                      opts={{
                        align: "center",
                        loop: true,
                      }}
                      className="w-full"
                    >
                      <CarouselContent className="-ml-1">
                        {filteredImages.map((thumb) => (
                          <CarouselItem key={thumb.id} className="pl-1 basis-1/4">
                            <button
                              onClick={() => setSelectedImage(thumb.id)}
                              className={`relative h-16 w-full rounded-lg overflow-hidden border-2 transition-all ${
                                selectedImage === thumb.id 
                                  ? "border-pink-500 scale-105" 
                                  : "border-transparent hover:border-pink-300"
                              }`}
                            >
                              <Image
                                src={thumb.src}
                                alt={thumb.alt}
                                fill
                                className="object-cover"
                              />
                            </button>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                      <CarouselPrevious className="absolute -left-8 bg-white/20 hover:bg-white/40 border-0 text-white" />
                      <CarouselNext className="absolute -right-8 bg-white/20 hover:bg-white/40 border-0 text-white" />
                    </Carousel>
                  </div>
                </DialogContent>
              </Dialog>
            </MotionTransition>
          ))}
        </div>

        {/* Mensaje */}
        {filteredImages.length === 0 && (
          <p className="text-center text-muted-foreground py-12">
            No hay imágenes en esta categoría
          </p>
        )}

      </div>
    </section>
  );
}