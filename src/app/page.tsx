"use client";

import React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from '@/components/ui/carousel';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { EventCard } from '@/components/event-card';
import { VideoCard } from '@/components/video-card';
import { events, videos } from '@/lib/data';

export default function Home() {
  const upcomingEvents = events.slice(0, 4);
  const trendingVideos = videos.filter((v) => v.isTrending);
  const followingVideos = videos.filter((v) => v.isFromFollowing);

  return (
    <div className="flex flex-col gap-8 md:gap-12">
      <div className="container mx-auto px-4 space-y-12 my-8">
        <section>
          <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="grid w-full grid-cols-3 md:w-1/2">
              <TabsTrigger value="upcoming">Upcoming Shows</TabsTrigger>
              <TabsTrigger value="trending">Trending Now</TabsTrigger>
              <TabsTrigger value="following">From Following</TabsTrigger>
            </TabsList>
            <TabsContent value="upcoming">
              <div className="pt-4 relative">
                <Carousel
                  opts={{
                    align: 'start',
                    loop: true,
                  }}
                  className="w-full"
                >
                  <CarouselContent>
                    {upcomingEvents.map((event) => (
                      <CarouselItem
                        key={event.id}
                        className="basis-full sm:basis-1/2 lg:basis-1/4"
                      >
                        <div className="p-1">
                          <EventCard event={event} />
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2" />
                  <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2" />
                </Carousel>
              </div>
            </TabsContent>
            <TabsContent value="trending">
              <div className="pt-4 relative">
                <Carousel
                  opts={{
                    align: 'start',
                    loop: true,
                  }}
                  className="w-full"
                >
                  <CarouselContent>
                    {trendingVideos.map((video) => (
                      <CarouselItem
                        key={video.id}
                        className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5"
                      >
                        <div className="p-1">
                          <VideoCard video={video} />
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2" />
                  <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2" />
                </Carousel>
              </div>
            </TabsContent>
            <TabsContent value="following">
              <div className="pt-4 relative">
                <Carousel
                  opts={{
                    align: 'start',
                    loop: true,
                  }}
                  className="w-full"
                >
                  <CarouselContent>
                    {followingVideos.map((video) => (
                      <CarouselItem
                        key={video.id}
                        className="basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5"
                      >
                        <div className="p-1">
                          <VideoCard video={video} />
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                   <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2" />
                  <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2" />
                </Carousel>
              </div>
            </TabsContent>
          </Tabs>
        </section>
      </div>
    </div>
  );
}
