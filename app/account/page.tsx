"use client";

import Link from "next/link";
import { useRef, ChangeEvent } from "react";
import { User } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ProfilePage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      console.log("Selected file:", file.name);
      // You can preview or upload the file here
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f9f9f4]">
      {/* Header */}
      <header className="bg-primary w-full py-4 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-white text-3xl font-bold">FloraFinder</h1>
            <p className="text-white text-sm">Identify Flora in One Click</p>
          </div>
          <nav>
            <ul className="flex space-x-6 text-white">
              <li><Link href="/" className="hover:underline">Home Page</Link></li>
              <li><Link href="/account" className="hover:underline">Account Page</Link></li>
              <li><Link href="/faqs" className="hover:underline">FAQs</Link></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden max-w-md w-full">
          <div className="bg-primary h-32 relative"></div>

          {/* Profile Image */}
          <div className="flex flex-col items-center -mt-16">
            <div className="relative">
              <div className="w-32 h-32 bg-[#dcdcdc] rounded-full flex items-center justify-center border-4 border-white">
                <User className="w-16 h-16 text-[#6f6e6e]" />
              </div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute inset-0 w-32 h-32 rounded-full flex items-center justify-center text-black text-sm font-medium bg-black/0 hover:bg-black/10 transition-colors"
              >
                Change Profile
              </button>
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>
          </div>

          {/* Info */}
          <div className="mt-4 text-center">
            <h2 className="text-xl font-semibold">Username/Name: </h2>
            <p className="text-[#6f6e6e] text-sm">Active Since: </p>
          </div>

          {/* Buttons */}
          <div className="mt-4 space-y-4 w-full px-8">
            <Link href="/achievements">
              <Button className="w-full py-2">View Achievements</Button>
            </Link>
            <div className="space-y-4 w-full px-8"></div>
            <Link href="/">
              <Button className="w-full py-2">Home Page</Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="p-6 space-y-3 text-[#454545]">
            <div className="flex items-center gap-2">
              <svg className="text-[#6f6e6e]" width="20" height="20" viewBox="0 0 24 24" fill="none"
                   stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 5.08c3.05.33 5.5 2.77 5.83 5.83" />
                <path d="M18.5 2.08c4.56.49 8.22 4.15 8.72 8.72" />
                <path d="M10 5a7 7 0 0 0-7 7v3a1 1 0 0 0 1 1h3v-9a3 3 0 0 1 3-3z" />
                <path d="M7 13v-2a3 3 0 0 1 3-3h.17" />
                <path d="M10 17v.5a2.5 2.5 0 0 0 5 0v-.5" />
                <path d="M14 17v-3a3 3 0 0 0-3-3" />
              </svg>
              <span>Level: </span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="text-[#6f6e6e]" width="20" height="20" viewBox="0 0 24 24" fill="none"
                   stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
              </svg>
              <span>Streak Count: </span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-xl font-semibold mb-4">Contact us:</h3>
          <div className="flex flex-col md:flex-row gap-4 md:gap-12 text-[#6f6e6e]">
            <div className="flex items-center gap-2">
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"
                   strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="18" cy="6" r="1.5" />
              </svg>
              @FloraFinder
            </div>
            <div className="flex items-center gap-2">
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"
                   strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              FloraFinder_service@outlook.com
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
