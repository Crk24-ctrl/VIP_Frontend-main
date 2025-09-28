import Image from "next/image"
import Link from "next/link"
import { Instagram, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#ffffff]">
      {/* Header */}
      <header className="bg-[#116d3f] text-white p-4">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-start md:items-center">
          <div>
            <h1 className="text-3xl font-bold">FloraFinder</h1>
            <p className="text-lg">Identify Flora in One Click</p>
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

      {/* Main Content */}
      <main className="flex-grow">
        <div className="container mx-auto p-4">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left Sidebar - Archive and Full View */}
            <div className="w-full lg:w-1/5">
              <div className="bg-[#d9d9d9] p-4">
                <h2 className="text-2xl font-bold">Archive</h2>
              </div>

              <div className="bg-[#116d3f] text-white p-4 mt-4">
                <h3 className="text-2xl font-bold">Full View</h3>
              </div>
            </div>

            {/* Main Content Area - Plant Grid */}
            <div className="w-full lg:w-3/5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-white p-4 rounded shadow">
                  <Image
                    src="/placeholder.svg?height=200&width=200"
                    alt="Purple flower"
                    width={200}
                    height={200}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="bg-white p-4 rounded shadow">
                  <Image
                    src="/placeholder.svg?height=200&width=200"
                    alt="Pink flower"
                    width={200}
                    height={200}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="bg-white p-4 rounded shadow">
                  <Image
                    src="/placeholder.svg?height=200&width=200"
                    alt="Black plant"
                    width={200}
                    height={200}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="bg-white p-4 rounded shadow">
                  <Image
                    src="/placeholder.svg?height=200&width=200"
                    alt="Tree"
                    width={200}
                    height={200}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Sidebar - Filters */}
            <div className="w-full lg:w-1/5">
              <div className="bg-white p-4 rounded">
                <div className="mb-4">
                  <h3 className="text-[#116d3f] font-medium mb-2">Refine By:</h3>
                  <div className="flex flex-col space-y-2">
                    <Button variant="outline" className="w-full justify-center rounded-full border-[#d9d9d9]">
                      Type
                    </Button>
                    <Button variant="outline" className="w-full justify-center rounded-full border-[#d9d9d9]">
                      Date
                    </Button>
                  </div>
                </div>
                <div className="text-[#454545]">No filters applied</div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white py-8 mt-auto">
        <div className="container mx-auto px-4">
          <h3 className="text-xl font-medium mb-4">Contact us:</h3>
          <div className="flex flex-col md:flex-row gap-4 md:gap-12">
            <div className="flex items-center gap-2">
              <Instagram className="w-5 h-5" />
              <span>@FloraFinder</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-5 h-5" />
              <span>FloraFinder_service@outlook.com</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
