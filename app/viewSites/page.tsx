import Image from "next/image"
import Link from "next/link"
import { ChevronRight, ChevronLeft, Instagram, Mail } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen bg-flora-bg">
      {/* Header */}
      <header className="bg-[#116d3f] w-full py-4 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-white text-3xl font-bold">FloraFinder</h1>
            <p className="text-white text-sm">Identify Flora in One Click</p>
          </div>
          <nav className="flex space-x-6">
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
      <div className="container mx-auto p-4 bg-flora-pattern">
        <h2 className="text-2xl font-bold text-center my-6">
          "Discover Lebanon's hidden gems: Nature at its most breathtaking!"
        </h2>

        {/* First Row of Nature Reserves */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative mb-12">
          {/* Reserve 1 */}
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="text-xl font-bold text-center mb-4">Al Shouf Cedar Nature Reserve</h3>
            <div className="mb-4 h-48 relative overflow-hidden">
              <Image
                src="https://upload.wikimedia.org/wikipedia/commons/4/48/Barouk_Mountain.JPG"
                alt="Al Shouf Cedar Nature Reserve"
                fill
                className="object-cover rounded"
              />
            </div>
            <p className="text-center">
              As the largest nature reserve in Lebanon, it encompasses vast cedar forests, diverse wildlife, and picturesque hiking trails.
            </p>
          </div>

          {/* Reserve 2 */}
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="text-xl font-bold text-center mb-4">Horsh Ehden Nature Reserve</h3>
            <div className="mb-4 h-48 relative overflow-hidden">
              <Image
                src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0b/c0/3b/55/screenshot-20160626-165837.jpg?w=1200&h=-1&s=1"
                alt="Horsh Ehden Nature Reserve"
                fill
                className="object-cover rounded"
              />
            </div>
            <p className="text-center">
              Located in Northern Lebanon, this reserve boasts a rich mix of cedar, fir, and juniper forests. It's a haven for rare plants.
            </p>
          </div>

          {/* Reserve 3 */}
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="text-xl font-bold text-center mb-4">Jabal Moussa Biosphere Reserve (Keserwan-Jbeil)</h3>
            <div className="mb-4 h-48 relative overflow-hidden">
              <Image
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAG7u-7CCFUObGbBn2mfwvWLzr-0qAZ-UP2A&s"
                alt="Jabal Moussa Biosphere Reserve"
                fill
                className="object-cover rounded"
              />
            </div>
            <p className="text-center">
              Jabal Moussa Reserve is a UNESCO site with over 700 plant species. Its forest trails are perfect for spotting wildflowers and enjoying mountain views.
            </p>
          </div>
        </div>

        {/* Second Row of Nature Reserves */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative mb-12">
          {/* Reserve 4 */}
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="text-xl font-bold text-center mb-4">Taanayel Lake & Domaine (Bekaa Valley)</h3>
            <div className="mb-4 h-48 relative overflow-hidden">
              <Image
                src="https://ucarecdn.com/c6336540-35a2-45b1-b396-249d97d418c8/-/crop/678x381/0,65/-/preview/"
                alt="Taanayel Lake & Domaine"
                fill
                className="object-cover rounded"
              />
            </div>
            <p className="text-center">
              Taanayel offers scenic walking paths through poplar trees, lavender fields, and farmland. Seasonal wildflowers bloom around the lake, making it a calm spot for nature walks.
            </p>
          </div>

          {/* Reserve 5 */}
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="text-xl font-bold text-center mb-4">Ramlieh Forest (Aley District)</h3>
            <div className="mb-4 h-48 relative overflow-hidden">
              <Image src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTaj17WKa6z0oRsumXRGT_mc9hHZOnvX2JTg&s" alt="Ramlieh Forest" fill className="object-cover rounded" />
            </div>
            <p className="text-center">
              A quiet, shaded area known for its pine and oak trees. In spring, the forest floor is dotted with wildflowers, offering a serene escape for plant lovers.
            </p>
          </div>

          {/* Reserve 6 */}
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="text-xl font-bold text-center mb-4">Ammiq Wetlands</h3>
            <div className="mb-4 h-48 relative overflow-hidden">
              <Image src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdZZp8_2hdalZizygIae5yokHVO4UQo6IFrw&s" alt="Ammiq Wetlands" fill className="object-cover rounded" />
            </div>
            <p className="text-center">
              One of Lebanon's last freshwater wetlands. It's rich in wild grasses, reeds, and seasonal flowers, and great for spotting birds and unique plants.
            </p>
          </div>
        </div>

        {/* Third Row of Nature Reserves */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative mb-12">
          {/* Reserve 7 */}
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="text-xl font-bold text-center mb-4">Tannourine Cedars Forest Nature Reserve</h3>
            <div className="mb-4 h-48 relative overflow-hidden">
              <Image
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4NXRzIl6XqdNVIxgJj3U4zJj1WXJjQAJC1Q&s"
                alt="Tannourine Cedars Forest"
                fill
                className="object-cover rounded"
              />
            </div>
            <p className="text-center">
              This mountainous reserve is known for its cedar trees and plant life. Winding trails take you through rocky terrain where wild herbs grow among centuries-old cedars.
            </p>
          </div>

          {/* Reserve 8 */}
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="text-xl font-bold text-center mb-4">Qadisha Valley (Kadisha Gorge)</h3>
            <div className="mb-4 h-48 relative overflow-hidden">
              <Image src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTElwaQ8iucky79pUwKtI46yX2sDFij8lmswg&s" alt="Qadisha Valley" fill className="object-cover rounded" />
            </div>
            <p className="text-center">
              A gorge rich in both history and nature. Plants like wild figs and seasonal flowers thrive along the river and near ancient monasteries carved into the cliffs.
            </p>
          </div>

          {/* Reserve 9 */}
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h3 className="text-xl font-bold text-center mb-4">Baskinta and Qanat Bakish Trails</h3>
            <div className="mb-4 h-48 relative overflow-hidden">
              <Image
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNPeqphK1Zo6IJiqrp7F-TVPD2bcbHEWX-qg&s"
                alt="Baskinta and Qanat Bakish Trails"
                fill
                className="object-cover rounded"
              />
            </div>
            <p className="text-center">
              High-altitude trails with sweeping views and plenty of native plants, especially in spring. Expect to see wild thyme, poppies, and other blooms!
            </p>
          </div>
        </div>

        {/* Footer */}
        <footer className="py-8 px-10 bg-white border-t border-gray-100 mt-10">
          <div className="max-w-10xl mx-auto">
            <p className="font-medium text-gray-800 mb-2">Contact us:</p>
            <div className="flex flex-col md:flex-row gap-4 md:gap-8 text-gray-600">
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
    </main>
  )
}
