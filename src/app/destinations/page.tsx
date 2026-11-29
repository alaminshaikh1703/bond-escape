"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Compass } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/layout/Footer";
import MapExpeditions from "@/travel/sections/MapExpeditions";
import { CHAUFFEUR_SITE_URL, getChauffeurServicesUrl } from "@/config/site";

function DestinationsContent() {
  const searchParams = useSearchParams();
  const initialRegionId = searchParams.get("region");

  return (
    <main className="min-h-screen flex flex-col bg-[#F2EBE3] text-[#10253A] w-full max-w-full overflow-x-clip">
      <Navbar />

      {/* Top Hero Intro for Bond Escape Destinations */}
      <section className="relative bg-[#0B0E14] text-white pt-32 sm:pt-40 pb-16 sm:pb-20 px-6 text-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 text-xs uppercase tracking-[0.22em] text-[#E5C378] mb-5">
            <Compass className="w-3.5 h-3.5" />
            <span>Bond Escape • South Island Collection</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-normal tracking-tight text-white">
            Nine Extraordinary Destinations
          </h1>
          <p className="mt-4 text-sm sm:text-base text-white/75 font-light max-w-2xl leading-relaxed">
            Explore our handpicked South Island sanctuaries — from coastal volcanic harbours to glacier-carved alpine peaks, seamlessly connected by private chauffeur and aviation.
          </p>
        </div>
      </section>

      {/* Interactive South Island Map & All 9 Destination Cards */}
      <MapExpeditions
        initialRegionId={initialRegionId}
        defaultShowAll={true}
      />

      {/* Cross-Brand Bridge Back to Bond Chauffeur */}
      <section className="bg-[#0B0E14] text-white py-16 sm:py-20 px-6 border-t border-white/10">
        <div className="max-w-5xl mx-auto p-7 sm:p-10 rounded-2xl bg-white/[0.04] border border-white/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#C5A059] font-medium">
              Seamless Ground Mobility
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif text-white mt-1.5">
              Arrive in discreet comfort with Bond Chauffeur.
            </h2>
            <p className="text-xs sm:text-sm text-white/70 font-light mt-2 max-w-xl">
              Pair your South Island escape with executive airport arrivals, private city-to-city transfers, and dedicated standby chauffeurs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={getChauffeurServicesUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C5A059] hover:bg-[#D4AF37] text-[#0B0E14] text-xs uppercase tracking-widest font-semibold transition-all"
            >
              <span>Explore Chauffeur Services</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={CHAUFFEUR_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-white/25 hover:border-white text-white text-xs uppercase tracking-widest font-medium transition-all"
            >
              <span>Visit Bond Chauffeur</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default function DestinationsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0B0E14]" />}>
      <DestinationsContent />
    </Suspense>
  );
}
