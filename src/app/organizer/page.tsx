
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

export default function OrganizerPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    // Here you would typically handle form submission, e.g., send data to a server.
    // For this example, we'll just simulate a delay and show a toast.
    setTimeout(() => {
      toast({
        title: 'Event Created!',
        description: 'Your event has been successfully submitted for review.',
      });
      setIsSubmitting(false);
      (event.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-headline">Event Organizer Panel</CardTitle>
          <CardDescription>
            Register your event by filling out the details below.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-8" onSubmit={handleSubmit}>
            
            <fieldset className="grid gap-6 rounded-lg border p-4">
              <legend className="-ml-1 px-1 text-lg font-semibold">Event Details</legend>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="event-name">Event Name</Label>
                  <Input id="event-name" placeholder="e.g., Summer Music Festival" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="category">Category</Label>
                  <Select required>
                    <SelectTrigger id="category">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="stage-shows">Stage Shows</SelectItem>
                      <SelectItem value="movies">Movies</SelectItem>
                      <SelectItem value="sports">Sports</SelectItem>
                      <SelectItem value="art-culture">Art & Culture</SelectItem>
                      <SelectItem value="government-event">Government Event</SelectItem>
                      <SelectItem value="public-event">Public Event</SelectItem>
                      <SelectItem value="other">Other Events</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Tell viewers more about the event" required />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                  <div className="grid gap-2">
                      <Label htmlFor="date">Date</Label>
                      <Input id="date" type="date" required />
                  </div>
                  <div className="grid gap-2">
                      <Label htmlFor="time">Time</Label>
                      <Input id="time" type="time" required />
                  </div>
              </div>
            </fieldset>

            <fieldset className="grid gap-6 rounded-lg border p-4">
              <legend className="-ml-1 px-1 text-lg font-semibold">Location</legend>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="venue">Venue</Label>
                  <Input id="venue" placeholder="e.g., Grand Concert Hall" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" placeholder="e.g., Metropolis" required />
                </div>
              </div>
            </fieldset>
            
            <fieldset className="grid gap-6 rounded-lg border p-4">
              <legend className="-ml-1 px-1 text-lg font-semibold">Media Uploads</legend>
              <div className="grid md:grid-cols-2 gap-6">
                  <div className="grid gap-2">
                      <Label htmlFor="poster">Poster Image</Label>
                      <Input id="poster" type="file" accept="image/*" required />
                  </div>
                  <div className="grid gap-2">
                      <Label htmlFor="video">Short Video (optional, max 60s)</Label>
                      <Input id="video" type="file" accept="video/*" />
                  </div>
              </div>
            </fieldset>
            
            <Button type="submit" size="lg" className="w-full md:w-auto justify-self-start" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Create Event'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
