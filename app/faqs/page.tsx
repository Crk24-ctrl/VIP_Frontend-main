import Image from "next/image"
import Link from "next/link"
import { Clock, Zap } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-[#f5f5f0]">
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

      {/* Main Content */}
      <div className="flex-1 bg-[#f5f5f0]">
        <div className="container mx-auto py-8 px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-[#116d3f] mb-2">How to use the Application?</h2>
            <p className="text-[#116d3f]">Please make sure to follow the below</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Left side - Camera examples */}
            <div className="flex flex-col space-y-6 items-center">
              {/* First camera example */}
              <div className="relative bg-black rounded-3xl overflow-hidden w-full max-w-md aspect-[16/9]">
                <Image
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDywx0Itzb_qnHXYVOeerdopgyP1VKCYf5YjrwM1NueA4HFEDN"
                  alt="Incorrect plant identification example"
                  width={600}
                  height={400}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Second camera example with selection */}
              <div className="relative bg-black rounded-3xl overflow-hidden w-full max-w-md aspect-[16/9]">
                <Image
                  src="https://i.pinimg.com/736x/f8/e0/de/f8e0de8e09fe84ad016930673420097e.jpg"
                  alt="Correct plant identification example"
                  width={600}
                  height={400}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right side - Instructions */}
            <div className="flex flex-col justify-center space-y-12">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-2xl font-bold text-center mb-4">Don'ts:</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li className="text-lg">Unclear plant view (not centered)</li>
                  <li className="text-lg">Multiple plants showing - Which plant to choose from?</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-2xl font-bold text-center mb-4">Dos:</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li className="text-lg">Clear plant view for accurate identification</li>
                  <li className="text-lg">Variety Identified - User chooses which of the plants to examine</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
