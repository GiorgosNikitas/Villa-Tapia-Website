'use client';

import { Mail, MapPin, Phone } from 'lucide-react';
import {
  FacebookIcon,
  FacebookShareButton,
  TwitterIcon,
  TwitterShareButton,
  WhatsappIcon,
  WhatsappShareButton,
} from 'react-share';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const shareUrl = 'https://villatapia.com';
  const title = 'Discover Villa Tapia – Luxury Stay in Greece';

  return (
    <footer className="w-full border-t bg-background text-foreground">
      {/* Top accent line */}
      <div className="h-[1px] w-full bg-secondary" />

      <div className="mx-auto px-6 py-6 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* --- Brand --- */}
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-bold tracking-tight">Villa Tapia</h2>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
            Experience luxury, comfort, and tranquility in the heart of Greece. Discover your
            private getaway surrounded by stunning landscapes and modern amenities.
          </p>
        </div>

        {/* --- Explore --- */}
        <div>
          <h3 className="font-semibold mb-4 text-primary uppercase tracking-wide text-sm">
            Explore
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#about" className="hover:text-primary transition-colors">
                About
              </a>
            </li>
            <li>
              <a href="#gallery" className="hover:text-primary transition-colors">
                Gallery
              </a>
            </li>
            <li>
              <a href="#amenities" className="hover:text-primary transition-colors">
                Amenities
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-primary transition-colors">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* --- Contact --- */}
        <div>
          <h3 className="font-semibold mb-4 text-primary uppercase tracking-wide text-sm">
            Contact
          </h3>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex justify-center items-center gap-3">
              <MapPin size={18} className="text-primary shrink-0 mt-[2px]" />
              <span>Villa Tapia, Greece</span>
            </li>
            <li className="flex justify-center items-center gap-3">
              <Phone size={18} className="text-primary shrink-0 mt-[2px]" />
              <span>+30 690 000 0000</span>
            </li>
            <li className="flex justify-center items-center gap-3">
              <Mail size={18} className="text-primary shrink-0 mt-[2px]" />
              <span>info@villatapia.com</span>
            </li>
          </ul>
        </div>

        {/* --- Share --- */}
        <div>
          <h3 className="font-semibold mb-4 text-primary uppercase tracking-wide text-sm">Share</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {/* Facebook */}
            <FacebookShareButton url={shareUrl} title={title}>
              <div className="p-2 rounded-full bg-primary hover:opacity-90 transition">
                <FacebookIcon
                  size={28}
                  round={false}
                  bgStyle={{ fill: 'transparent' }}
                  iconFillColor="#fff"
                />
              </div>
            </FacebookShareButton>

            {/* Twitter / X */}
            <TwitterShareButton url={shareUrl} title={title}>
              <div className="p-2 rounded-full bg-primary hover:opacity-90 transition">
                <TwitterIcon
                  size={28}
                  round={false}
                  bgStyle={{ fill: 'transparent' }}
                  iconFillColor="#fff"
                />
              </div>
            </TwitterShareButton>

            {/* WhatsApp */}
            <WhatsappShareButton url={shareUrl} title={title} separator=" - ">
              <div className="p-2 rounded-full bg-primary hover:opacity-90 transition">
                <WhatsappIcon
                  size={28}
                  round={false}
                  bgStyle={{ fill: 'transparent' }}
                  iconFillColor="#fff"
                />
              </div>
            </WhatsappShareButton>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-muted-primary py-6 text-center text-xs text-muted-foreground">
        © {currentYear} Villa Tapia. All rights reserved.
      </div>
    </footer>
  );
}
