"use client";

import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { eventCategories } from "@/lib/data";
import { Drama, Clapperboard, Trophy, Palette, Music, Laugh, Icon } from 'lucide-react';

const iconMap: { [key: string]: Icon } = {
  Drama,
  Clapperboard,
  Trophy,
  Palette,
  Music,
  Laugh,
};

export default function DiscoverPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold font-headline">Discover Near Me</h1>
        <p className="text-muted-foreground mt-2">
          Find and follow categories to personalize your event feed.
        </p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {eventCategories.map((category) => {
          const LucideIcon = iconMap[category.icon];
          return (
            <Card key={category.name} className="flex flex-col justify-between">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div className="flex items-center gap-4">
                  {LucideIcon && <LucideIcon className="h-8 w-8 text-primary" />}
                  <CardTitle className="text-xl">{category.name}</CardTitle>
                </div>
                <p className="text-sm text-muted-foreground">{category.distance}</p>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-2">
                  <Switch id={`follow-${category.name}`} />
                  <Label htmlFor={`follow-${category.name}`}>Follow</Label>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
