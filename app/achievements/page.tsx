import Image from "next/image"
import Link from "next/link"
import { Trophy, Medal, Instagram, Mail } from "lucide-react"

export default function AchievementsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-[#116d3f] text-white p-4">
        <div className="container mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">FloraFinder</h1>
            <p className="text-sm">Identify Flora in One Click</p>
          </div>
          <nav className="hidden md:flex space-x-6">
            <Link href="/homepage" className="hover:underline">
              Home Page
            </Link>
            <Link href="/account" className="hover:underline">
              Account Page
            </Link>
            <Link href="/faqs" className="hover:underline">
              FAQs
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow bg-[#f3f3f3] bg-opacity-50 relative">
        <div className="absolute inset-0 z-0">
          <Image
            src="/placeholder.svg?height=800&width=1200"
            alt="Background pattern"
            fill
            className="object-cover opacity-10"
          />
        </div>

        <div className="container mx-auto py-8 relative z-10">
          <div className="bg-white rounded-lg shadow-md max-w-2xl mx-auto p-6">
            <div className="flex items-center justify-center mb-6">
              <Trophy className="w-8 h-8 mr-2" />
              <h2 className="text-2xl font-bold">Achievements</h2>
            </div>

            {/* Achievement Cards */}
            <div className="space-y-4">
              {/* Beginner - Achieved */}
              <div className="bg-[#f3f3f3] rounded-md p-4 flex items-center">
                <Medal className="w-6 h-6 mr-3" />
                <span className="font-medium">Beginner Achieved</span>
              </div>

              {/* Explorer - Not Acquired */}
              <div className="bg-[#cac4d0] rounded-md p-4">
                <p className="font-medium text-[#454545]">Not Acquired Yet</p>
                <p>Explorer: You've collected 20 coins!</p>
              </div>

              {/* Skilled - Not Acquired */}
              <div className="bg-[#cac4d0] rounded-md p-4">
                <p className="font-medium text-[#454545]">Not Acquired Yet</p>
                <p>Skilled: You've collected 40 coins!</p>
              </div>

              {/* Pro - Not Acquired */}
              <div className="bg-[#cac4d0] rounded-md p-4">
                <p className="font-medium text-[#454545]">Not Acquired Yet</p>
                <p>Pro: You've collected 60 coins!</p>
              </div>

              {/* Pagination Dots */}
              <div className="bg-[#cac4d0] rounded-md p-4 flex justify-center space-x-2">
                <div className="w-2 h-2 bg-black rounded-full"></div>
                <div className="w-2 h-2 bg-black rounded-full"></div>
                <div className="w-2 h-2 bg-black rounded-full"></div>
              </div>
            </div>

            {/* User Stats */}
            <div className="mt-6 border-l-2 border-[#dcdcdc] pl-4 space-y-4">
              <div className="flex items-center">
                <Image src="/coins.png" alt="Coins" width={24} height={24} className="mr-2" />
                <span>Coin Count:</span>
              </div>
              <div className="flex items-center">
                <Image src="/level.png" alt="Level" width={24} height={24} className="mr-2" />
                <span>Level:</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-col space-y-3">
              <Link href="/plant_scanner">
                <button className="w-full py-2 bg-[#116d3f] text-white rounded-md hover:bg-[#0a5730] transition-colors">
                  Scan a Plant
                </button>
              </Link>
              <Link href="/account">
                <button className="w-full py-2 bg-[#116d3f] text-white rounded-md hover:bg-[#0a5730] transition-colors">
                  View Profile
                </button>
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white py-6">
        <div className="container mx-auto">
          <h3 className="text-xl font-bold mb-4">Contact us:</h3>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex items-center">
              <Instagram className="w-6 h-6 mr-2" />
              <span>@FloraFinder</span>
            </div>
            <div className="flex items-center">
              <Mail className="w-6 h-6 mr-2" />
              <span>FloraFinder_service@outlook.com</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

