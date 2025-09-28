"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import {
  Camera,
  Upload,
  X,
  RefreshCw,
  ImageIcon,
  BookmarkIcon,
  MapPin,
  FileText,
  Instagram,
  Mail,
  ZoomIn,
  ZoomOut,
  RotateCw,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import Link from "next/link"

type AppView = "home" | "camera" | "upload"

export default function PlantScannerPage() {
  // App state
  const [view, setView] = useState<AppView>("home")
  const [isCameraActive, setIsCameraActive] = useState(false)
  const [isScanning, setIsScanning] = useState(false)
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  // Image processing state
  const [brightness, setBrightness] = useState(100)
  const [contrast, setContrast] = useState(100)
  const [zoom, setZoom] = useState(100)
  const [rotation, setRotation] = useState(0)

  // Refs
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const scanIntervalRef = useRef<number | null>(null)
  const scanningAnimationRef = useRef<number | null>(null)

  // Initialize camera
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false,
      })

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        videoRef.current.onloadedmetadata = () => {
          setIsCameraActive(true)
          setError(null)
          startScanning()
        }
      }
    } catch (err) {
      setError("Camera access denied or not available. Please check your permissions.")
      console.error("Error accessing camera:", err)
    }
  }

  // Stop camera stream
  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks()
      tracks.forEach((track) => track.stop())
      videoRef.current.srcObject = null
      setIsCameraActive(false)
    }

    stopScanning()
  }

  // Start continuous scanning
  const startScanning = () => {
    // Clear any existing interval first
    stopScanning()

    setIsScanning(true)

    // Set up scanning interval (every 1 second)
    scanIntervalRef.current = window.setInterval(() => {
      if (videoRef.current && canvasRef.current && videoRef.current.readyState === 4) {
        processVideoFrame()
      }
    }, 1000) as unknown as number

    // Start scanning animation
    animateScanLine()
  }

  // Stop scanning
  const stopScanning = () => {
    setIsScanning(false)

    // Clear scanning interval
    if (scanIntervalRef.current) {
      clearInterval(scanIntervalRef.current)
      scanIntervalRef.current = null
    }

    // Cancel animation frame
    if (scanningAnimationRef.current) {
      cancelAnimationFrame(scanningAnimationRef.current)
      scanningAnimationRef.current = null
    }
  }

  // Animate scanning line
  const animateScanLine = () => {
    const scanLine = document.getElementById("scan-line")
    if (!scanLine) return

    let position = 0
    let direction = 1 // 1 for down, -1 for up

    const animate = () => {
      if (!isScanning) return

      position += direction * 2

      // Reverse direction at top and bottom
      if (position >= 100) direction = -1
      if (position <= 0) direction = 1

      scanLine.style.top = `${position}%`

      scanningAnimationRef.current = requestAnimationFrame(animate)
    }

    animate()
  }

  // Process video frame to capture image
  const processVideoFrame = () => {
    if (!videoRef.current || !canvasRef.current) return

    const video = videoRef.current
    const canvas = canvasRef.current
    const context = canvas.getContext("2d")

    if (!context) return

    // Set canvas dimensions to match video
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight

    // Draw current video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height)

    // Save the captured image
    const imageDataUrl = canvas.toDataURL("image/jpeg")
    setCapturedImage(imageDataUrl)
  }

  // Handle file upload
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    // Check if file is an image
    if (!file.type.match("image.*")) {
      alert("Please select an image file")
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result as string
      setCapturedImage(result)
      setView("upload")

      // Reset image processing values
      setBrightness(100)
      setContrast(100)
      setZoom(100)
      setRotation(0)
    }
    reader.readAsDataURL(file)
  }

  // Process the image with current settings
  const processImage = () => {
    if (!capturedImage) return

    const img = new Image()
    img.crossOrigin = "anonymous"
    img.onload = () => {
      if (!canvasRef.current) return

      const canvas = canvasRef.current
      const ctx = canvas.getContext("2d")

      if (!ctx) return

      // Set canvas size to image dimensions
      canvas.width = img.width
      canvas.height = img.height

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Apply rotation
      ctx.save()
      ctx.translate(canvas.width / 2, canvas.height / 2)
      ctx.rotate((rotation * Math.PI) / 180)

      // Apply zoom
      const scale = zoom / 100
      ctx.scale(scale, scale)

      // Draw image centered
      ctx.drawImage(img, -img.width / 2, -img.height / 2, img.width, img.height)

      ctx.restore()

      // Apply brightness/contrast
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const data = imageData.data

      const brightnessValue = (brightness - 100) * 2.55
      const contrastFactor = (259 * (contrast + 255)) / (255 * (259 - contrast))

      for (let i = 0; i < data.length; i += 4) {
        // Apply brightness
        data[i] += brightnessValue
        data[i + 1] += brightnessValue
        data[i + 2] += brightnessValue

        // Apply contrast
        data[i] = truncateColor(contrastFactor * (data[i] - 128) + 128)
        data[i + 1] = truncateColor(contrastFactor * (data[i + 1] - 128) + 128)
        data[i + 2] = truncateColor(contrastFactor * (data[i + 2] - 128) + 128)
      }

      ctx.putImageData(imageData, 0, 0)

      // Update captured image with processed version
      setCapturedImage(canvas.toDataURL("image/jpeg"))
    }

    img.src = capturedImage
  }

  // Helper function to keep color values in range
  const truncateColor = (value: number) => {
    if (value < 0) return 0
    if (value > 255) return 255
    return value
  }

  // Reset all adjustments
  const resetAdjustments = () => {
    setBrightness(100)
    setContrast(100)
    setZoom(100)
    setRotation(0)

    if (capturedImage) {
      processImage()
    }
  }

  // Capture a photo manually
  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return

    const video = videoRef.current
    const canvas = canvasRef.current
    const context = canvas.getContext("2d")

    if (!context) return

    // Set canvas dimensions to match video
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight

    // Draw current video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height)

    // Save the captured image
    const imageDataUrl = canvas.toDataURL("image/jpeg")
    setCapturedImage(imageDataUrl)

    // Stop scanning and camera
    stopScanning()
    stopCamera()
    setView("upload")
  }

  // Reset the scanner and continue scanning
  const resetScanner = () => {
    setCapturedImage(null)
    setPlantMatches([])
    setSelectedMatch(null)
    setView("home")
  }

  // Handle take photo button click
  const handleTakePhoto = () => {
    setView("camera")
    startCamera()
  }

  // Handle upload photo click
  const handleUploadPhoto = () => {
    fileInputRef.current?.click()
  }

  // Go back to home
  const goToHome = () => {
    stopCamera()
    setView("home")
    setCapturedImage(null)
  }

  // Clean up on unmount
  useEffect(() => {
    if (view === "camera" && isCameraActive && videoRef.current && isScanning) {
      const timeout = setTimeout(() => {
        capturePhoto();
      }, 2000);
  
      return () => clearTimeout(timeout);
    }
  }, [view, isCameraActive, isScanning]);
  
  

  // Apply image processing when settings change
  useEffect(() => {
    if (view === "upload" && capturedImage) {
      processImage();
    }
  }, [view, capturedImage, brightness, contrast, zoom, rotation]);
  

  // These are placeholders to maintain the UI structure without functionality
  const [plantMatches, setPlantMatches] = useState<any[]>([])
  const [selectedMatch, setSelectedMatch] = useState<any | null>(null)

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-green-700 text-white py-4 px-8">
        <div className="flex justify-between items-center">
          <div className="flex flex-col">
            <div className="text-2xl font-bold">FloraFinder</div>
            <div className="text-sm">Identify Flora in One Click</div>
          </div>
          <nav className="flex gap-6">
            <ul className="flex space-x-6">
              <li><Link href="/" className="hover:underline">Home Page</Link></li>
              <li><Link href="/account" className="hover:underline">Account Page</Link></li>
              <li><Link href="/faqs" className="hover:underline">FAQs</Link></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4" style={{ backgroundColor: "#faf7f1" }}>
        <Card className="w-full max-w-md mx-auto bg-white p-6 rounded-lg shadow-lg">
          {view === "home" && (
            <div className="flex flex-col items-center">
              <h1 className="text-3xl font-bold mb-8">
                Flora<span className="text-green-700">Finder</span>
              </h1>

              <div className="w-full space-y-3">
                <Button
                  onClick={handleTakePhoto}
                  className="w-full py-6 bg-green-700 hover:bg-green-800 flex items-center justify-center gap-2"
                >
                  <Camera className="h-5 w-5" />
                  <span className="text-base">Take a Photo</span>
                </Button>

                <Button
                  onClick={handleUploadPhoto}
                  className="w-full py-6 bg-green-700 hover:bg-green-800 flex items-center justify-center gap-2"
                >
                  <Upload className="h-5 w-5" />
                  <span className="text-base">Upload from Gallery</span>
                </Button>

                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept="image/*"
                  className="hidden"
                />

                <div className="space-y-4 w-full px-8"></div>
                <Link href="/archive">
                  <Button className="w-full py-6 bg-green-700 hover:bg-green-800 flex items-center justify-center gap-2">
                    <ImageIcon className="h-5 w-5" />
                    <span className="text-base">View Archive</span>
                  </Button>
                </Link>

                <div className="space-y-4 w-full px-8"></div>
                <Link href="/favorites">
                  <Button className="w-full py-6 bg-green-700 hover:bg-green-800 flex items-center justify-center gap-2">
                    <BookmarkIcon className="h-5 w-5" />
                    <span className="text-base">Favorites</span>
                  </Button>
                </Link>

                <div className="space-y-4 w-full px-8"></div>
                <Link href="/map">
                  <Button className="w-full py-6 bg-green-700 hover:bg-green-800 flex items-center justify-center gap-2">
                    <MapPin className="h-5 w-5" />
                    <span className="text-base">View Map</span>
                  </Button>
                </Link>

                <div className="space-y-4 w-full px-8"></div>
                <Link href="/sites">
                  <Button className="w-full py-6 bg-green-700 hover:bg-green-800 flex items-center justify-center gap-2">
                    <FileText className="h-5 w-5" />
                    <span className="text-base">View Sites</span>
                  </Button>
                </Link>
              </div>
            </div>
          )}

          {view === "camera" && (
            <div className="flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <Button variant="ghost" onClick={goToHome} className="text-green-700">
                  <X className="h-5 w-5 mr-1" /> Cancel
                </Button>
                <h2 className="text-lg font-semibold">Scan Plant</h2>
                <Button variant="ghost" onClick={capturePhoto} className="text-green-700">
                  Capture
                </Button>
              </div>

              <div className="relative w-full aspect-[4/3] bg-slate-100 rounded-md overflow-hidden">
                {/* Video element for camera feed */}
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {!isCameraActive && !error && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="animate-pulse mb-4">
                        <Camera className="h-12 w-12 mx-auto text-green-700" />
                      </div>
                      <p className="text-gray-500">Initializing camera...</p>
                    </div>
                  </div>
                )}

                {error && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-red-50 text-red-500 p-4 rounded-md max-w-xs text-center">
                      <p className="font-medium mb-2">Camera Error</p>
                      <p className="text-sm">{error}</p>
                      <Button onClick={goToHome} className="mt-4 bg-red-500 hover:bg-red-600">
                        Go Back
                      </Button>
                    </div>
                  </div>
                )}

                {/* Scanning overlay */}
                {isCameraActive && isScanning && (
                  <div className="absolute inset-0 pointer-events-none">
                    {/* Scanning frame */}
                    <div className="absolute inset-0 border-2 border-green-500 opacity-70 rounded-md"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 border-2 border-green-500 rounded-md">
                      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-green-500 rounded-tl"></div>
                      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-green-500 rounded-tr"></div>
                      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-green-500 rounded-bl"></div>
                      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-green-500 rounded-br"></div>
                    </div>

                    {/* Scanning line animation */}
                    <div
                      id="scan-line"
                      className="absolute left-0 right-0 h-0.5 bg-green-500 opacity-80"
                      style={{ boxShadow: "0 0 8px rgba(34, 197, 94, 0.8)" }}
                    ></div>

                    <div className="absolute bottom-4 left-0 right-0 text-center text-white text-sm bg-black/50 py-1">
                      Point camera at a plant to scan
                    </div>
                  </div>
                )}

                {/* Hidden canvas for image processing */}
                <canvas ref={canvasRef} className="hidden" />
              </div>

              {isCameraActive && isScanning && (
                <div className="mt-4 text-center text-sm text-gray-500">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span>Scanning for plants... Hold camera steady</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {view === "upload" && capturedImage && (
            <div className="flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <Button variant="ghost" onClick={goToHome} className="text-green-700">
                  <X className="h-5 w-5 mr-1" /> Cancel
                </Button>
                <h2 className="text-lg font-semibold">Scanned Plant</h2>
                <Button variant="ghost" onClick={goToHome} className="text-green-700">
                  Done
                </Button>
              </div>

              <div className="relative w-full aspect-[4/3] bg-slate-100 rounded-md overflow-hidden mb-4">
                <img
                  src={capturedImage || "/placeholder.svg"}
                  alt="Scanned Plant"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          )}
        </Card>
      </main>

      {/* Footer */}
      <footer className="py-4 px-8 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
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
  )
}
