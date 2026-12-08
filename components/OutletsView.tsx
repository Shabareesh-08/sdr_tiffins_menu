"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  Star,
} from "lucide-react";
import { outlets, type Outlet } from "@/lib/outlets-data";
import { Logo } from "./Logo";

export function OutletsView() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <header className="sticky top-0 z-30 border-b border-ink/10 bg-cream/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <Logo />
            <div className="min-w-0">
              <p className="truncate font-display text-lg font-bold leading-tight text-ink sm:text-2xl">
                Sahadeva Reddy
              </p>
              <p className="truncate text-xs font-semibold text-forest sm:text-sm">
                Sweets, Snacks &amp; Tiffins
              </p>
            </div>
          </div>

          <Link
            href="/"
            className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border border-ink/12 bg-white px-3.5 py-2 text-xs font-semibold text-forest shadow-card transition-colors hover:bg-forest-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest sm:px-4 sm:text-sm"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Back to Menu</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-6">
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Our Outlets &amp; Varieties
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-6 text-ink/70">
            Visit either of our Hyderabad outlets for pure ghee sweets, namkeen,
            fresh tiffins, chaat, juices, sandwiches, and pizzas.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {outlets.map((outlet, index) => (
            <OutletCard key={outlet.id} outlet={outlet} index={index} />
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/"
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-ink/12 bg-white px-4 py-3 text-sm font-semibold text-forest shadow-card transition-colors hover:bg-forest-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            <span>Back to Menu</span>
          </Link>
        </div>
      </main>

      <footer className="mt-8 border-t border-ink/8 bg-white/50 px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <p className="font-display text-lg font-bold text-ink">
            Sahadeva Reddy
          </p>
          <p className="font-display text-sm font-semibold text-forest">
            Sweets, Snacks &amp; Tiffins
          </p>
          <p className="mt-3 text-xs uppercase tracking-widest text-ink/50">
            100% Pure Vegetarian
          </p>
        </div>
      </footer>
    </div>
  );
}

function OutletCard({ outlet, index }: { outlet: Outlet; index: number }) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const activeImage = outlet.images[selectedImageIndex] ?? outlet.images[0];

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: index * 0.08, ease: "easeOut" }}
      className="flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-card"
    >
      {/* GMB Profile Photo Gallery */}
      <div className="bg-cream-dark/50">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-dark">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={activeImage.src}
            alt={activeImage.alt}
            className="h-full w-full object-cover"
          />
        </div>

        <div
          className="grid grid-cols-4 gap-2 px-3 pb-3 pt-2.5 sm:px-4"
          role="group"
          aria-label={`Photos of ${outlet.name}, ${outlet.area}`}
        >
          {outlet.images.map((image, imageIndex) => {
            const selected = imageIndex === selectedImageIndex;
            return (
              <button
                key={image.src}
                type="button"
                onClick={() => setSelectedImageIndex(imageIndex)}
                aria-label={`View photo ${imageIndex + 1} of ${outlet.area} outlet`}
                aria-pressed={selected}
                className={`relative aspect-[4/3] overflow-hidden rounded-lg border-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron ${
                  selected
                    ? "border-saffron opacity-100"
                    : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* GMB Profile Details */}
      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-forest-light px-3 py-1 text-xs font-bold uppercase tracking-wide text-forest">
            {outlet.area}
          </span>

          <span className="inline-flex items-center gap-1 rounded-full border border-ink/10 bg-cream px-2.5 py-1 text-xs font-semibold text-ink tabular-nums">
            <Star
              aria-hidden="true"
              className="h-3.5 w-3.5 fill-turmeric text-turmeric"
            />
            <span>{outlet.rating.toFixed(1)}</span>
            <span className="text-ink/65">
              ({outlet.reviewCount} Google reviews)
            </span>
          </span>
        </div>

        <h2 className="mt-3 font-display text-xl font-bold leading-snug text-ink sm:text-2xl">
          {outlet.name}
        </h2>
        <p className="mt-0.5 text-xs font-medium text-ink/60">
          {outlet.gmbCategory} · Google Business Profile
        </p>

        <dl className="mt-4 space-y-3 border-t border-ink/8 pt-4 text-sm">
          <div className="flex items-start gap-2.5">
            <MapPin
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0 text-saffron"
            />
            <div>
              <dt className="sr-only">Full address</dt>
              <dd className="leading-relaxed text-ink/85">{outlet.address}</dd>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Clock
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0 text-forest"
            />
            <div>
              <dt className="sr-only">Opening hours</dt>
              <dd className="text-ink/85">
                <span className="font-semibold text-ink tabular-nums">
                  {outlet.hours}
                </span>
                <span className="text-ink/65"> · {outlet.hoursNote}</span>
              </dd>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Phone
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-saffron"
            />
            <div>
              <dt className="sr-only">Phone number</dt>
              <dd className="font-semibold text-ink tabular-nums">
                {outlet.phoneDisplay}
              </dd>
            </div>
          </div>
        </dl>

        {/* Varieties */}
        <div className="mt-4 border-t border-ink/8 pt-4">
          <p className="text-xs font-bold uppercase tracking-wider text-ink/60">
            Varieties Available
          </p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {outlet.varieties.map((variety) => (
              <li
                key={variety}
                className="rounded-full border border-ink/10 bg-cream px-3 py-1 text-xs font-semibold text-ink/85"
              >
                {variety}
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="mt-auto grid grid-cols-2 gap-3 pt-5">
          <a
            href={outlet.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-forest px-3 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-forest/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
          >
            <Navigation aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span>Get Directions</span>
            <ExternalLink
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0 opacity-80"
            />
          </a>

          <a
            href={outlet.phoneHref}
            aria-label={`Call ${outlet.name}, ${outlet.area} at ${outlet.phoneDisplay}`}
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-saffron/35 bg-saffron-light px-3 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-saffron/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron focus-visible:ring-offset-2"
          >
            <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-saffron" />
            <span>Call</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}
