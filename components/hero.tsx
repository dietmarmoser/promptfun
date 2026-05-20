
'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Sparkles, Zap, Share, Database } from 'lucide-react'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel'
import { useEffect, useState } from 'react'

export default function Hero() {
  const [api, setApi] = useState<CarouselApi>()

  useEffect(() => {
    if (!api) return

    const intervalId = setInterval(() => {
      api.scrollNext()
    }, 3000)

    return () => clearInterval(intervalId)
  }, [api])
  
  const carouselImages = [
    { src: '/carousel/image1.webp', alt: 'KI-generiertes Kunstwerk 1' },
    { src: '/carousel/image2.webp', alt: 'KI-generiertes Kunstwerk 2' },
    { src: '/carousel/image3.webp', alt: 'KI-generiertes Kunstwerk 3' },
    { src: '/carousel/image4.webp', alt: 'KI-generiertes Kunstwerk 4' },
    { src: '/carousel/image5.webp', alt: 'KI-generiertes Kunstwerk 5' },
    { src: '/carousel/image6.webp', alt: 'KI-generiertes Kunstwerk 6' },
    { src: '/carousel/image7.webp', alt: 'KI-generiertes Kunstwerk 7' },
    { src: '/carousel/image8.webp', alt: 'KI-generiertes Kunstwerk 8' },
    { src: '/carousel/image9.webp', alt: 'KI-generiertes Kunstwerk 9' },
    { src: '/carousel/image10.webp', alt: 'KI-generiertes Kunstwerk 10' },
    { src: '/carousel/image11.webp', alt: 'KI-generiertes Kunstwerk 11' },
    { src: '/carousel/image12.webp', alt: 'KI-generiertes Kunstwerk 12' },
  ]

  return (
    <div className="relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-green-300/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-300/20 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container max-w-7xl mx-auto px-4 py-12 relative">
        {/* Main Layout: Smaller Carousel + Main Content */}
        <div className="flex flex-col lg:flex-row gap-8 items-start mb-16">
          {/* Compact Carousel - 50% smaller */}
          <motion.div 
            className="w-full lg:w-1/3"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <Carousel 
              className="w-full"
              setApi={setApi}
              opts={{
                align: 'start',
                loop: true,
              }}
            >
              <CarouselContent>
                {carouselImages.map((image, index) => (
                  <CarouselItem key={index}>
                    <div className="relative aspect-square w-full bg-gray-100 rounded-lg overflow-hidden shadow-xl">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover"
                        priority={index === 0}
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-2" />
              <CarouselNext className="right-2" />
            </Carousel>
          </motion.div>

          {/* Main Content - Larger */}
          <motion.div 
            className="w-full lg:w-2/3 space-y-8"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="text-center lg:text-left">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Verwalte deine Prompts kreativ
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Organisiere und teile deine KI-Prompts mit beeindruckenden Ergebnissen
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link href="/prompts">
                  <Button size="lg" className="bg-gradient-to-r from-purple-600 to-orange-500 hover:from-purple-700 hover:to-orange-600 text-white px-8 py-3 shadow-lg">
                    <Database className="w-5 h-5 mr-2" />
                    Alle Prompts durchstöbern
                  </Button>
                </Link>
                <Link href="/auth/signup">
                  <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-3">
                    <Sparkles className="w-5 h-5 mr-2" />
                    Jetzt starten
                  </Button>
                </Link>
                <Link href="/auth/login">
                  <Button size="lg" variant="outline" className="border-green-600 text-green-600 hover:bg-green-50 hover:text-green-700 px-8 py-3">
                    Anmelden
                  </Button>
                </Link>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="p-5 text-center bg-white/70 backdrop-blur-sm border-gray-200 shadow-lg hover:shadow-xl hover:bg-white transition-all">
                <div className="w-12 h-12 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                  <Database className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Prompts verwalten</h3>
                <p className="text-sm text-gray-600">
                  Organisiere nach Themen und Plattformen für maximale Übersichtlichkeit
                </p>
              </Card>

              <Card className="p-5 text-center bg-white/70 backdrop-blur-sm border-gray-200 shadow-lg hover:shadow-xl hover:bg-white transition-all">
                <div className="w-12 h-12 mx-auto mb-4 bg-yellow-100 rounded-full flex items-center justify-center">
                  <Zap className="w-6 h-6 text-yellow-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Ergebnisse dokumentieren</h3>
                <p className="text-sm text-gray-600">
                  Speichere Bilder, Dokumente und Links zu deinen generierten Inhalten
                </p>
              </Card>

              <Card className="p-5 text-center bg-white/70 backdrop-blur-sm border-gray-200 shadow-lg hover:shadow-xl hover:bg-white transition-all">
                <div className="w-12 h-12 mx-auto mb-4 bg-lime-100 rounded-full flex items-center justify-center">
                  <Share className="w-6 h-6 text-lime-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-800">Inspiration teilen</h3>
                <p className="text-sm text-gray-600">
                  Teile deine besten Prompts und entdecke kreative Ideen anderer Nutzer
                </p>
              </Card>
            </div>
          </motion.div>
        </div>

        {/* Footer Links */}
        <motion.div 
          className="text-center pt-12 border-t border-gray-200"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
            <Link href="/impressum" className="hover:text-green-600 transition-colors">Impressum</Link>
            <Link href="/datenschutz" className="hover:text-green-600 transition-colors">Datenschutz</Link>
            <Link href="/agb" className="hover:text-green-600 transition-colors">AGB</Link>
            <Link href="/donate" className="hover:text-green-600 transition-colors">Kaffee spenden</Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
