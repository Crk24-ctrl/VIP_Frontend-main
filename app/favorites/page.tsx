import Image from "next/image"
import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-[#116d3f] text-white p-4">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex flex-col">
            <h1 className="text-3xl font-bold">FloraFinder</h1>
            <p className="text-sm">Identify Flora in One Click</p>
          </div>
          <nav className="space-x-6">
            <Link href="/" className="hover:underline">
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
      <main className="container mx-auto p-4 relative">
        <div className="absolute inset-0 -z-10">
          <div className="w-full h-full bg-[url('/leaf-pattern.png')] bg-repeat opacity-20"></div>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar with Archive and Favorites */}
          <div className="md:w-60 flex-shrink-0">
            {/* Archive Section */}
            <div className="mb-8">
              <div className="bg-[#e6e6e6] p-4 w-full">
                <h2 className="text-3xl font-bold text-black">Archive</h2>
              </div>
            </div>

            {/* Favorites Section */}
            <div className="mb-8">
              <div className="bg-[#116d3f] p-4 w-full">
                <h2 className="text-3xl font-bold text-white">Favorites</h2>
              </div>
            </div>
          </div>

          {/* Plant Grid - Main Content Area */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((item, index) => (
                <div key={index} className="bg-white p-4 shadow-md">
                  <Image
                    src={`/placeholder.svg?height=150&width=150`}
                    alt="Pyramid Orchid"
                    width={150}
                    height={150}
                    className="w-full h-auto mb-2"
                  />
                  <h3 className="font-bold text-center">Pyramid Orchid</h3>
                  <p className="text-center mb-2">
                    Discovery Date: <br />
                    DD/MM/YYYY
                  </p>
                  <div className="text-center">
                    <Link href="/toggle-view" className="text-[#116d3f] hover:underline">
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="container mx-auto p-4 border-t border-[#d9d9d9]">
        <p className="text-lg mb-4">Contact us:</p>
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-instagram"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
            </svg>
            <span>@FloraFinder</span>
          </div>
          <div className="flex items-center space-x-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-mail"
            >
              <rect width="20" height="16" x="2" y="4" rx="2"></rect>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
            </svg>
            <span>FloraFinder_service@outlook.com</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
