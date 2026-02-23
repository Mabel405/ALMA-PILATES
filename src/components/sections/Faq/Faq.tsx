"use client";

import { MotionTransition } from "@/components/MotionTransition/MotionTransition";
import { faqData } from "./Faq.data";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export function Faq() {
  return (
    <section id="faq" className="w-full py-12 md:py-16 lg:py-20 bg-background scroll-mt-40 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 md:px-6 space-y-12 md:space-y-16">
        
        {/* Header */}
        <MotionTransition>
          <div className="space-y-4 md:space-y-6 text-center">
            <Badge variant="secondary" className="text-xs px-3 py-1">
              Preguntas frecuentes
            </Badge>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
              Resolvemos tus dudas
              <br />
              <span className="text-pink-400">antes de tu primera clase</span>
            </h2>

            <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Aquí respondemos las preguntas más comunes para que empieces con confianza.
            </p>
          </div>
        </MotionTransition>

        <Separator />

        {/* Accordion */}
        <MotionTransition>
          <Accordion type="single" collapsible className="w-full space-y-2">
            {faqData.map((item) => (
              <AccordionItem 
                key={item.id} 
                value={`item-${item.id}`}
                className="border rounded-lg px-4 md:px-6"
              >
                <AccordionTrigger className="text-sm sm:text-base md:text-lg font-medium text-left py-4 hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-xs sm:text-sm md:text-base leading-relaxed pb-4">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </MotionTransition>
      </div>
    </section>
  );
}