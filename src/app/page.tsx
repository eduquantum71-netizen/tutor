'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Music, Music2, Music3, Music4, Play, Pause, ArrowRight, BookOpen, Users, Award, Clock } from 'lucide-react'
import KoiFish from '@/components/KoiFish'

export default function PortalTutor() {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  // Data for 11 koi fish with realistic koi colors and wider spread patterns
  const koiFish = [
    { id: 1, color: '#FFFFFF', size: 50, speed: 0.4, path: 0, delay: 0 },    // White Kohaku
    { id: 2, color: '#FF6B35', size: 48, speed: 0.5, path: 1, delay: 0.5 },  // Orange Kohaku
    { id: 3, color: '#000000', size: 52, speed: 0.3, path: 2, delay: 1 },    // Black Showa
    { id: 4, color: '#FFD700', size: 46, speed: 0.6, path: 3, delay: 1.5 },  // Gold Yamabuki
    { id: 5, color: '#FF4444', size: 49, speed: 0.4, path: 0, delay: 2 },    // Red Hi Utsuri
    { id: 6, color: '#4169E1', size: 45, speed: 0.7, path: 1, delay: 2.5 },  // Blue Asagi
    { id: 7, color: '#FFA500', size: 47, speed: 0.5, path: 2, delay: 0.8 },  // Orange Ogon
    { id: 8, color: '#C0C0C0', size: 44, speed: 0.6, path: 3, delay: 1.2 },  // Silver Platinum
    { id: 9, color: '#8B4513', size: 51, speed: 0.4, path: 0, delay: 1.8 },  // Brown Chagoi
    { id: 10, color: '#FFB6C1', size: 43, speed: 0.7, path: 1, delay: 2.2 }, // Pink Ginrin
    { id: 11, color: '#FF69B4', size: 46, speed: 0.5, path: 2, delay: 2.8 }, // Hot Pink Tancho
  ]

  useEffect(() => {
    // Auto play after 1 second
    const timer = setTimeout(() => {
      attemptPlay()
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const attemptPlay = async () => {
    const audio = audioRef.current
    if (!audio) return

    try {
      await audio.play()
      setIsPlaying(true)
    } catch (error) {
      console.log('Autoplay prevented, waiting for user interaction')
    }
  }

  const togglePlay = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      try {
        await audio.play()
        setIsPlaying(true)
      } catch (error) {
        console.log('Play prevented, waiting for user interaction')
      }
    }
  }

  const handleOpenWebApp = () => {
    // Ganti dengan URL web app yang sebenarnya
    window.open('https://script.google.com/macros/s/AKfycbwOhLduvxRepreRPKZGoOQ_v8Hm3tv2xYdRbM0XW7Mg2JG9TfKvoBY8CuLtqJXdNE4m/exec', '_blank')
  }

  const handleRichContent = () => {
    // Ganti dengan URL untuk rich content
    window.open('https://your-content-url.com', '_blank')
  }

  const handleExpertTutors = () => {
    // Ganti dengan URL untuk expert tutors
    window.open('https://your-tutors-url.com', '_blank')
  }

  const handleCertification = () => {
    // Ganti dengan URL untuk certification
    window.open('https://your-certification-url.com', '_blank')
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        src="/music/elliot-james-reay-i-think-they-call-this-love.mp3"
        crossOrigin="anonymous"
        loop
        preload="auto"
      />
      
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Koi Fish Swimming */}
        {koiFish.map((fish) => (
          <KoiFish
            key={fish.id}
            id={fish.id}
            color={fish.color}
            size={fish.size}
            speed={fish.speed}
            path={fish.path}
            delay={fish.delay}
          />
        ))}
        
        {/* Floating Orbs */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-40 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
        <div className="absolute bottom-20 right-40 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-6000"></div>
        
        {/* Moving Particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full opacity-50 animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            ></div>
          ))}
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
      </div>

      {/* Music Control */}
      <div className="absolute top-6 right-6 z-50">
        <Button
          variant="ghost"
          size="icon"
          onClick={togglePlay}
          className="bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 h-10 w-10 rounded-full"
        >
          {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
        </Button>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="w-full max-w-4xl">
          {/* Logo and Title */}
          <div className="text-center mb-12">
            <div className="flex justify-center items-center gap-2 mb-6">
              <Music className="h-8 w-8 text-purple-400 animate-pulse" />
              <Music2 className="h-10 w-10 text-blue-400 animate-pulse animation-delay-200" />
              <Music3 className="h-8 w-8 text-purple-400 animate-pulse animation-delay-400" />
              <Music4 className="h-10 w-10 text-blue-400 animate-pulse animation-delay-600" />
            </div>
            <h1 className="text-6xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
              Portal Tutor
            </h1>
            <p className="text-gray-300 text-xl mb-8">
              Gateway to Knowledge Excellence
            </p>
            
            {/* Main CTA Button */}
            <Button 
              onClick={handleOpenWebApp}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-4 px-8 text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl"
            >
              Login Portal Tutor
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Features Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Button
              onClick={handleRichContent}
              className="bg-white/10 backdrop-blur-lg border border-white/20 hover:bg-white/20 p-6 h-auto flex flex-col items-center text-center group transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              <BookOpen className="h-12 w-12 text-purple-400 mb-3 group-hover:text-purple-300 transition-colors" />
              <h3 className="text-white font-semibold text-lg mb-2">Peraturan Tutor</h3>
              <p className="text-gray-300 text-sm">
                Access 
              </p>
              <ArrowRight className="h-4 w-4 text-purple-400 mt-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Button>

            <Button
              onClick={handleExpertTutors}
              className="bg-white/10 backdrop-blur-lg border border-white/20 hover:bg-white/20 p-6 h-auto flex flex-col items-center text-center group transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              <Users className="h-12 w-12 text-blue-400 mb-3 group-hover:text-blue-300 transition-colors" />
              <h3 className="text-white font-semibold text-lg mb-2"> Jurnal Tutors</h3>
              <p className="text-gray-300 text-sm">
                Learn 
              </p>
              <ArrowRight className="h-4 w-4 text-blue-400 mt-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Button>

            <Button
              onClick={handleCertification}
              className="bg-white/10 backdrop-blur-lg border border-white/20 hover:bg-white/20 p-6 h-auto flex flex-col items-center text-center group transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              <Award className="h-12 w-12 text-pink-400 mb-3 group-hover:text-pink-300 transition-colors" />
              <h3 className="text-white font-semibold text-lg mb-2">Certification</h3>
              <p className="text-gray-300 text-sm">
                Earn recognized certificates upon completion
              </p>
              <ArrowRight className="h-4 w-4 text-pink-400 mt-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Button>
          </div>

          {/* Additional Info */}
          <div className="text-center">
            <div className="flex justify-center items-center gap-8 text-gray-300">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span className="text-sm">24/7 Access</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                <span className="text-sm">10,000+ Students</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4" />
                <span className="text-sm">Expert Instructors</span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-16">
            <p className="text-gray-400 text-sm">
              © 2024 Portal Tutor. Empowering Education.
            </p>
            <p className="text-gray-500 text-xs mt-2">
              Click "Enter Learning Portal" to access your learning dashboard
            </p>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-200 {
          animation-delay: 0.2s;
        }
        .animation-delay-400 {
          animation-delay: 0.4s;
        }
        .animation-delay-600 {
          animation-delay: 0.6s;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .animation-delay-6000 {
          animation-delay: 6s;
        }
      `}</style>
    </div>
  )
}