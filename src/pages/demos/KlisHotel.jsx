import React from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function KlisHotel() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col">
      {/* Top Bar */}
      <div className="h-12 px-4 sm:px-6 bg-[#18181B] text-[#FAF9F6] flex items-center justify-between border-b border-white/10 shrink-0">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#FAF9F6]/90 hover:text-white transition-colors"
        >
          <ArrowLeft size={15} />
          <span>Kembali ke Portofolio</span>
        </Link>

        <div className="flex items-center gap-4">
          <span className="hidden sm:inline text-xs text-zinc-400">
            Kli&apos;s Hotel Bali — Live Preview
          </span>
          <a
            href="/demos/klis-hotel/index.html"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FAF9F6] hover:text-[#93C5FD] transition-colors"
          >
            <span>Buka Tab Penuh</span>
            <ExternalLink size={13} />
          </a>
        </div>
      </div>

      {/* Isolated Static Site Preview */}
      <iframe
        src="/demos/klis-hotel/index.html"
        title="Kli's Hotel Bali — Modern Art-Inspired Boutique Sanctuary"
        className="w-full flex-1 border-0 min-h-[calc(100vh-3rem)] bg-white"
      />
    </div>
  );
}
