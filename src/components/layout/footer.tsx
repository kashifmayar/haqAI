import Link from "next/link";
import { Scale, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-haq-blue text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="mb-4 flex items-center gap-2 font-bold">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-haq-green">
                <Scale className="h-5 w-5" />
              </div>
              <span className="text-xl">HaqAI</span>
            </div>
            <p className="max-w-md text-sm text-blue-100">
              Empowering Pakistani citizens with practical civic guidance. Know your rights,
              find the right authority, and take action — in simple language everyone understands.
            </p>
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
            <h4 className="mb-3 font-semibold">Emergency Helplines</h4>
            <ul className="space-y-2 text-sm text-blue-100">
              <li>Police: 15</li>
              <li>Women Helpline: 1099</li>
              <li>NADRA: 051-111-786-100</li>
              <li>Citizen Portal: citizenportal.gov.pk</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-blue-800 pt-8 text-sm text-blue-200 md:flex-row">
          <p>© {new Date().getFullYear()} HaqAI. Built for Pakistani citizens.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="h-4 w-4 text-red-400" /> for Pakistan
          </p>
        </div>
      </div>
    </footer>
  );
}
