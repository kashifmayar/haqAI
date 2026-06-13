import Link from "next/link";
import { Scale, Heart, Github, Mail } from "lucide-react";
import { SITE, DISCLAIMER } from "@/lib/constants";
import { Disclaimer } from "@/components/disclaimer";

export function Footer() {
  return (
    <footer className="border-t bg-haq-blue text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <Disclaimer className="border-amber-400/30 bg-amber-950/30 text-amber-100" />
        </div>

        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="mb-4 flex items-center gap-2 font-bold">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-haq-green">
                <Scale className="h-5 w-5" />
              </div>
              <span className="text-xl">HaqAI</span>
            </div>
            <p className="mb-3 max-w-md text-sm leading-relaxed text-blue-100">
              {SITE.description}
            </p>
            <p className="text-sm font-medium text-green-200">{SITE.tagline}</p>
          </div>

          <div>
            <h4 className="mb-3 font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm text-blue-100">
              <li><Link href="/ask" className="hover:text-white">Ask HaqAI</Link></li>
              <li><Link href="/library" className="hover:text-white">Rights Library</Link></li>
              <li><Link href="/complaint" className="hover:text-white">Complaint Generator</Link></li>
              <li><Link href="/about" className="hover:text-white">About</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-semibold">Contact & Resources</h4>
            <ul className="space-y-2 text-sm text-blue-100">
              <li>
                <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white">
                  <Github className="h-4 w-4" /> GitHub
                </a>
              </li>
              <li>
                <a href="mailto:kashifmayar7@gmail.com" className="inline-flex items-center gap-1 hover:text-white">
                  <Mail className="h-4 w-4" /> Contact
                </a>
              </li>
              <li>Police: 15</li>
              <li>Women Helpline: 1099</li>
              <li>NADRA: 051-111-786-100</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 space-y-2 border-t border-blue-800 pt-8 text-sm text-blue-200">
          <p><strong className="text-white">Privacy:</strong> Conversations are not stored. Each request is processed in real-time.</p>
          <p><strong className="text-white">Disclaimer:</strong> {DISCLAIMER}</p>
          <div className="flex flex-col items-center justify-between gap-4 pt-4 md:flex-row">
            <p>© {new Date().getFullYear()} HaqAI. Built for the AI for Civic Innovation Hackathon.</p>
            <p className="flex items-center gap-1">
              Made with <Heart className="h-4 w-4 text-red-400" /> for Pakistan
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
