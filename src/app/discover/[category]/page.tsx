import Link from 'next/link';
import { notFound } from 'next/navigation';
import { events, eventCategories } from '@/lib/data';
import { EventCard } from '@/components/event-card';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';
import { format } from 'date-fns';

type CategoryPageProps = {
  params: {
    category: string;
  };
  searchParams: {
    date?: string;
    time?: string;
    distance?: string;
  };
};

export default function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const categorySlug = params.category;
  const categoryInfo = eventCategories.find(
    (c) => c.name.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-') === categorySlug
  );

  if (!categoryInfo) {
    notFound();
  }

  let filteredEvents = events.filter((event) => event.category === categoryInfo.name);

  if (searchParams.date) {
    filteredEvents = filteredEvents.filter(event => format(event.dateTime, 'yyyy-MM-dd') === searchParams.date);
  }

  if (searchParams.time) {
    filteredEvents = filteredEvents.filter(event => format(event.dateTime, 'HH:mm') === searchParams.time);
  }

  if (searchParams.distance) {
    filteredEvents = filteredEvents.filter(event => event.distance && event.distance <= Number(searchParams.distance));
  }


  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center mb-8">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/discover">
            <ChevronLeft />
          </Link>
        </Button>
        <h1 className="text-3xl font-bold font-headline ml-4">{categoryInfo.name}</h1>
      </div>

      { (searchParams.date || searchParams.distance) && 
        <p className="text-muted-foreground mb-4">
            Showing events
            {searchParams.distance && ` within ${searchParams.distance}km`}
            {searchParams.date && ` for: ${format(new Date(searchParams.date), "MMMM d, yyyy")}`}
            {searchParams.time && ` at ${searchParams.time}`}
        </p>
      }

      {filteredEvents.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="text-2xl font-semibold mb-2">No Events Found</h2>
          <p className="text-muted-foreground">There are no events matching your criteria in this category.</p>
          <Button asChild className="mt-4">
            <Link href="/discover">Back to Discover</Link>
          </Button>
        </div>
      )}
    </div>
  );
}

export async function generateStaticParams() {
  return eventCategories.map((category) => ({
    category: category.name.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-'),
  }));
}
