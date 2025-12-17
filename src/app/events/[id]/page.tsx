import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { events } from "@/lib/data";
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from "@/components/ui/button";
import { format } from 'date-fns';
import { Calendar, MapPin, User, Mail, Share2 } from "lucide-react";

type EventPageProps = {
  params: {
    id: string;
  };
};

export default function EventPage({ params }: EventPageProps) {
  const event = events.find((e) => e.id === params.id);
  const mapImage = PlaceHolderImages.find(img => img.id === 'map-placeholder');

  if (!event) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid md:grid-cols-3 gap-8 md:gap-12">
        <div className="md:col-span-1">
          <div className="sticky top-24">
            <div className="aspect-[3/4] relative w-full rounded-lg overflow-hidden shadow-lg">
              <Image
                src={event.posterUrl}
                alt={event.name}
                fill
                className="object-cover"
                data-ai-hint="event poster"
              />
            </div>
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">{event.name}</h1>
            <p className="text-lg text-muted-foreground">{event.description}</p>
            
            <div className="my-8 border-t pt-8 space-y-4">
              <div className="flex items-center gap-4">
                <Calendar className="h-6 w-6 text-primary" />
                <div>
                  <h3 className="font-semibold">Date & Time</h3>
                  <p className="text-muted-foreground">{format(event.dateTime, "EEEE, MMMM d, yyyy 'at' h:mm a")}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <MapPin className="h-6 w-6 text-primary" />
                <div>
                  <h3 className="font-semibold">Venue</h3>
                  <p className="text-muted-foreground">{event.venue}, {event.city}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <User className="h-6 w-6 text-primary" />
                <div>
                  <h3 className="font-semibold">Organizer</h3>
                  <p className="text-muted-foreground">{event.organizer.name}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="h-6 w-6 text-primary" />
                <div>
                  <h3 className="font-semibold">Contact</h3>
                  <Link href={`mailto:${event.organizer.contact}`} className="text-primary hover:underline">
                    {event.organizer.contact}
                  </Link>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="w-full sm:w-auto flex-1">Book Tickets</Button>
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                    <Share2 className="mr-2 h-5 w-5" />
                    Share
                </Button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-12">
        <h2 className="text-2xl font-bold font-headline mb-4">Location</h2>
        {mapImage && (
             <div className="aspect-video relative w-full rounded-lg overflow-hidden">
             <Image
                src={mapImage.imageUrl}
                alt="Map placeholder"
                fill
                className="object-cover"
                data-ai-hint={mapImage.imageHint}
              />
            </div>
        )}
      </div>
    </div>
  );
}
