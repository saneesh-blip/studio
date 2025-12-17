import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { Calendar, MapPin } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Event } from "@/lib/data";

type EventCardProps = {
  event: Event;
};

export function EventCard({ event }: EventCardProps) {
  return (
    <Link href={`/events/${event.id}`}>
      <Card className="overflow-hidden h-full flex flex-col group hover:shadow-xl transition-shadow duration-300">
        <CardHeader className="p-0 relative">
          <div className="aspect-[3/4] relative">
            <Image
              src={event.posterUrl}
              alt={event.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              data-ai-hint="event poster"
            />
             <div className="absolute top-2 right-2">
              <Badge>{event.category}</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <h3 className="font-bold text-lg leading-tight truncate group-hover:text-primary transition-colors">
            {event.name}
          </h3>
        </CardContent>
        <CardFooter className="flex flex-col items-start gap-2 text-sm text-muted-foreground p-4 pt-0">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>{format(event.dateTime, "MMM d, yyyy 'at' h:mm a")}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            <span>{event.venue}</span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
