"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { EventCard } from '@/components/event-card';
import { VideoCard } from '@/components/video-card';
import { events, videos } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Compass } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState('upcoming');

  const upcomingEvents = events.slice(0, 4);
  const trendingVideos = videos.filter((v) => v.isTrending);
  const followingVideos = videos.filter((v) => v.isFromFollowing);
  const heroImages = PlaceHolderImages.filter((img) =>
    img.id.startsWith('hero-carousel')
  );

  return (
    <div className="flex flex-col gap-8 md:gap-12">
      <div className="container mx-auto px-4 space-y-12 my-8">
        <section>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 md:w-1/2">
              <TabsTrigger value="upcoming">Upcoming Shows</TabsTrigger>
              <TabsTrigger value="trending">Trending Now</TabsTrigger>
              <TabsTrigger value="following">From Following</TabsTrigger>
            </TabsList>
            <TabsContent value="upcoming">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
                {upcomingEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </TabsContent>
            <TabsContent value="trending">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6 pt-4">
                {trendingVideos.map((video) => (
                  <VideoCard key={video.id} video={video} />
                ))}
              </div>
            </TabsContent>
            <TabsContent value="following">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6 pt-4">
                {followingVideos.map((video) => (
                  <VideoCard key={video.id} video={video} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </section>
      </div>
    </div>
  );
}
