import { Navbar } from "@/components/shared/Navbar/Navbar"; 


import { Overview } from "@/components/sections/Overview/Overview";
import { Practice } from "@/components/sections/Practice/Practice";
import { Benefits } from "@/components/sections/Benefits/Benefits";
import { Gallery } from "@/components/sections/Gallery/Gallery";
import { Testimonials } from "@/components/sections/Testimonials/Testimonials";
import { Faq } from "@/components/sections/Faq/Faq";
import { Cta } from "@/components/sections/CTA/Cta";
import { About } from "@/components/sections/About/About";

import WhatsappFloat from "@/components/shared/whatsapp-float";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Overview />
      <div className="max-w-[1400px] mx-auto px-4 md:px-10 space-y-40">
        <About />
        <Practice />
        <Benefits />
        <Gallery />
        <Testimonials />
        <Faq />
        <Cta />
      </div>
      <WhatsappFloat />
    </main>
  );
}
