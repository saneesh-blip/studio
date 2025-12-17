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
  const upcomingEvents = events.slice(0, 4);
  const trendingVideos = videos.filter((v) => v.isTrending);
  const followingVideos = videos.filter((v) => v.isFromFollowing);
  const heroImages = PlaceHolderImages.filter((img) =>
    img.id.startsWith('hero-carousel')
  );

  return (
    <div className="flex flex-col gap-8 md:gap-12">
      <section className="w-full">
        <Carousel
          className="w-full"
          opts={{ loop: true }}
          data-testid="hero-carousel"
        >
          <CarouselContent>
            {heroImages.map((image, index) => (
              <CarouselItem key={index}>
                <div className="relative h-[40vh] md:h-[60vh] w-full">
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    fill
                    className="object-cover"
                    data-ai-hint={image.imageHint}
                    priority={index === 0}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8 md:p-12 text-white">
                    <h1 className="text-3xl md:text-5xl font-bold font-headline mb-2 drop-shadow-lg">
                      Discover Your Next Event
                    </h1>
                    <p className="text-lg md:text-xl max-w-2xl drop-shadow-md">
                      From concerts to theater, find and book tickets to the best shows.
                    </p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="hidden md:block">
            <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2" />
            <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2" />
          </div>
        </Carousel>
      </section>

      <div className="container mx-auto px-4 space-y-12">
        <section>
          <h2 className="text-2xl font-bold font-headline mb-6">
            Upcoming Shows
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </section>

        <section>
          <Button asChild size="lg" className="w-full py-8 text-lg bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="/discover">
              <Compass className="mr-4 h-8 w-8" />
              Discover Events Near Me
            </Link>
          </Button>
        </section>

        <section>
          <Tabs defaultValue="trending">
            <TabsList className="grid w-full grid-cols-2 md:w-1/3">
              <TabsTrigger value="trending">Trending Now</TabsTrigger>
              <TabsTrigger value="following">From Following</TabsTrigger>
            </TabsList>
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
