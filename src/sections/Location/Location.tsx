'use client';

import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { motion } from 'framer-motion';
import { Landmark, MapPin, Sun } from 'lucide-react';

export default function LocationSection() {
  const beaches = [
    { src: '/images/beach1.jpg', name: 'Golden Bay' },
    { src: '/images/beach2.jpg', name: 'Azure Cove' },
    { src: '/images/beach3.jpg', name: 'Sunset Beach' },
  ];

  const landmarks = [
    { src: '/images/landmark1.jpg', name: 'Ancient Ruins of Tapia' },
    { src: '/images/landmark2.jpg', name: 'Old Harbor' },
    { src: '/images/landmark3.jpg', name: 'Mountain Viewpoint' },
  ];

  return (
    <section
      id="location"
      className="relative w-full py-20 bg-background text-foreground overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-muted/20 via-transparent to-muted/20 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
            Explore Our Location
          </h2>
          <p className="text-muted-foreground mt-3 max-w-2xl mx-auto text-lg">
            Discover the surroundings of Villa Tapia — from golden beaches to timeless landmarks.
          </p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="general" className="w-full">
          <TabsList className="flex justify-center gap-4 bg-muted/40 backdrop-blur-md p-2 rounded-2xl w-fit mx-auto">
            <TabsTrigger
              value="general"
              className="flex items-center gap-2 px-5 py-2.5 text-sm md:text-base rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all"
            >
              <MapPin className="w-4 h-4" />
              General
            </TabsTrigger>
            <TabsTrigger
              value="beaches"
              className="flex items-center gap-2 px-5 py-2.5 text-sm md:text-base rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all"
            >
              <Sun className="w-4 h-4" />
              Beaches
            </TabsTrigger>
            <TabsTrigger
              value="sightseeing"
              className="flex items-center gap-2 px-5 py-2.5 text-sm md:text-base rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all"
            >
              <Landmark className="w-4 h-4" />
              Sightseeing
            </TabsTrigger>
          </TabsList>

          {/* General */}
          <TabsContent value="general" className="mt-10">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Card className="border-none bg-card/60 backdrop-blur-lg shadow-lg rounded-3xl p-6 md:p-10">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="space-y-4 text-left">
                    <h3 className="text-2xl font-semibold">
                      The Perfect Balance of Calm and Convenience
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Nestled among olive groves, Villa Tapia offers tranquility while being just
                      minutes from the vibrant coastline. Enjoy the best of both worlds — peaceful
                      nature and easy access to restaurants, beaches, and attractions.
                    </p>
                  </div>

                  <div className="aspect-video rounded-2xl overflow-hidden border border-border shadow-sm">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!..." // replace with your villa's Google Maps embed link
                      width="100%"
                      height="100%"
                      loading="lazy"
                      allowFullScreen
                      className="rounded-2xl"
                    ></iframe>
                  </div>
                </div>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Beaches */}
          <TabsContent value="beaches" className="mt-10">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Card className="border-none bg-card/60 backdrop-blur-lg shadow-lg rounded-3xl p-6 md:p-10">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-semibold mb-2">Beaches Nearby</h3>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    Dive into crystal-clear waters and discover beaches that suit every mood — from
                    peaceful coves to lively seaside spots.
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  {beaches.map((b, i) => (
                    <div key={i} className="relative rounded-2xl overflow-hidden group">
                      <img
                        src={b.src}
                        alt={b.name}
                        className="object-cover w-full h-64 transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-all flex items-end justify-start p-4">
                        <p className="text-white font-medium text-lg">{b.name}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Sightseeing */}
          <TabsContent value="sightseeing" className="mt-10">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Card className="border-none bg-card/60 backdrop-blur-lg shadow-lg rounded-3xl p-6 md:p-10">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-semibold mb-2">Sightseeing</h3>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    Uncover the cultural and historical treasures around Villa Tapia — from ancient
                    ruins to breathtaking viewpoints.
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  {landmarks.map((l, i) => (
                    <div key={i} className="relative rounded-2xl overflow-hidden group">
                      <img
                        src={l.src}
                        alt={l.name}
                        className="object-cover w-full h-64 transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-all flex items-end justify-start p-4">
                        <p className="text-white font-medium text-lg">{l.name}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
