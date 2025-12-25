"use client";

import * as React from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { eventCategories, events } from "@/lib/data";
import { Drama, Clapperboard, Trophy, Palette, Landmark, Users, MoreHorizontal, Icon, Car, Sparkles, Wand, CalendarPlus } from 'lucide-react';
import type { Event } from '@/lib/data';

const iconMap: { [key: string]: Icon } = {
  Drama,
  Clapperboard,
  Trophy,
  Palette,
  Landmark,
  Users,
  MoreHorizontal,
};

export default function DiscoverPage() {
  const [dateFilter, setDateFilter] = React.useState('');
  const [timeFilter, setTimeFilter] = React.useState('');
  const [distanceFilter, setDistanceFilter] = React.useState([25]);


  const getCategoryCount = (categoryName: string) => {
    if (categoryName === 'Other Events') {
      const allCategorizedEvents = new Set(events.map(e => e.id));
      return events.length - allCategorizedEvents.size;
    }
    return events.filter(event => event.category === categoryName).length;
  };

  const constructQueryString = () => {
    const params = new URLSearchParams();
    if(dateFilter) params.append('date', dateFilter);
    if(timeFilter) params.append('time', timeFilter);
    if(distanceFilter[0]) params.append('distance', distanceFilter[0].toString());
    return params.toString();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8 flex justify-between items-start">
        <div>
            <h1 className="text-4xl font-bold font-headline">Discover Near Me</h1>
            <p className="text-muted-foreground mt-2">
              Find and follow categories to personalize your event feed.
            </p>
        </div>
        <div className="flex flex-col space-y-2">
            <Button asChild>
                <Link href="/plan">
                    <Sparkles className="mr-2 h-4 w-4" /> Plan together
                </Link>
            </Button>
            <Button asChild>
                <Link href="/plan/go-together">
                  <Car className="mr-2 h-4 w-4" /> Go together
                </Link>
            </Button>
        </div>
      </header>

      <div className="mb-8 p-4 border rounded-lg bg-card">
        <h3 className="text-lg font-semibold mb-4">Filter Events</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input 
                  type="date" 
                  value={dateFilter} 
                  onChange={(e) => setDateFilter(e.target.value)}
                  placeholder="Select date"
                />
                <Input 
                  type="time" 
                  value={timeFilter}
                  onChange={(e) => setTimeFilter(e.target.value)}
                  placeholder="Select time"
                />
            </div>
          </div>

          <div className="space-y-2">
              <div className="flex justify-between items-center">
                  <label htmlFor="distance" className="text-sm font-medium">Distance</label>
                  <span className="text-sm text-muted-foreground">{distanceFilter[0]} km</span>
              </div>
              <Slider
                id="distance"
                min={1}
                max={100}
                step={1}
                value={distanceFilter}
                onValueChange={setDistanceFilter}
                className="w-full"
              />
          </div>
        </div>
         <div className="mt-4 flex justify-end">
            <Button onClick={() => { setDateFilter(''); setTimeFilter(''); setDistanceFilter([25])}}>Clear Filters</Button>
          </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {eventCategories.map((category) => {
          const LucideIcon = iconMap[category.icon];
          const eventCount = getCategoryCount(category.name);
          const categorySlug = category.name.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
          
          return (
            <Link href={`/discover/${categorySlug}?${constructQueryString()}`} key={category.name}>
              <Card className="flex flex-col justify-between h-full hover:bg-accent/50 transition-colors">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <div className="flex items-center gap-4">
                    {LucideIcon && <LucideIcon className="h-8 w-8 text-primary" />}
                    <CardTitle className="text-xl">{category.name}</CardTitle>
                  </div>
                   <p className="text-sm text-muted-foreground">{category.distance}</p>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-2">
                    <div className="bg-primary text-primary-foreground rounded-full h-8 w-8 flex items-center justify-center font-bold">
                        {eventCount}
                    </div>
                    <span className="text-muted-foreground">Events</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
