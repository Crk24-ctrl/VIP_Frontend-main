import Image from "next/image"
import Link from "next/link"
import { Instagram, Mail } from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#f5f5f0]">
      {/* Header */}
      <header className="bg-[#116d3f] text-white p-4">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">FloraFinder</h1>
            <p className="text-sm">Identify Flora in One Click</p>
          </div>
          <nav className="mt-4 md:mt-0">
            <ul className="flex space-x-6">
              <li>
                <Link href="/" className="hover:underline">
                  Home Page
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:underline">
                  Account Page
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="hover:underline">
                  FAQs
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="flex-grow container mx-auto p-4 flex flex-col md:flex-row gap-6">
        {/* Sidebar */}
        <aside className="w-full md:w-64 flex flex-col gap-2">
          <div className="bg-[#e6e6e6] p-4">
            <h2 className="text-2xl font-bold">Archive</h2>
          </div>
          <div className="bg-[#116d3f] text-white p-4">
            <h2 className="text-2xl font-bold">Toggle View</h2>
            <Link href="/full-view" className="text-sm underline hover:text-gray-300">
              Go to Full View
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-grow">
          <div className="mb-6">
            <h2 className="text-xl font-semibold">Name: Pyramid Orchid</h2>
            <div className="mt-2 flex justify-center">
              <Image
                src="/placeholder.svg?height=200&width=200&text=Colorful+Flower"
                alt="Random Flower"
                width={200}
                height={200}
                className="border border-gray-300 rounded-md"
              />
            </div>
          </div>

          {/* Accordion Sections */}
          <div className="space-y-4">
            <div className="border border-[#d9d9d9] bg-[#e6e6e6]">
              <button className="w-full p-4 text-left font-semibold text-lg">Name Origin</button>
              <div className="p-4 bg-white hidden">{/* Content would go here */}</div>
            </div>

            <div className="border border-[#d9d9d9] bg-[#e6e6e6]">
              <button className="w-full p-4 text-left font-semibold text-lg">Local Information</button>
              <div className="p-4 bg-white hidden">{/* Content would go here */}</div>
            </div>

            <div className="border border-[#d9d9d9] bg-[#e6e6e6]">
              <button className="w-full p-4 text-left font-semibold text-lg">Medicinal Benefits</button>
              <div className="p-4 bg-white hidden">{/* Content would go here */}</div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="container mx-auto p-6 border-t border-[#d9d9d9]">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
          <p className="text-lg font-medium mb-4 md:mb-0">Contact us:</p>
          <div className="flex flex-col md:flex-row gap-4 md:gap-8">
            <div className="flex items-center gap-2">
              <Instagram className="w-5 h-5 text-[#6f6e6e]" />
              <span className="text-[#6f6e6e]">@FloraFinder</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-[#6f6e6e]" />
              <span className="text-[#6f6e6e]">FloraFinder_service@outlook.com</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
