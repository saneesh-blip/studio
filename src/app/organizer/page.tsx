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

export default function OrganizerPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-headline">Event Organizer Panel</CardTitle>
          <CardDescription>
            Create and manage your events here. Fill in the details below to add a new event.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="grid gap-2">
                <Label htmlFor="event-name">Event Name</Label>
                <Input id="event-name" placeholder="e.g., Summer Music Festival" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="category">Category</Label>
                <Select>
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="stage-shows">Stage Shows</SelectItem>
                    <SelectItem value="movies">Movies</SelectItem>
                    <SelectItem value="sports">Sports</SelectItem>
                    <SelectItem value="art-culture">Art & Culture</SelectItem>
                    <SelectItem value="concerts">Concerts</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" placeholder="Tell viewers more about the event" />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="grid gap-2">
                    <Label htmlFor="date">Date</Label>
                    <Input id="date" type="date" />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="time">Time</Label>
                    <Input id="time" type="time" />
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="grid gap-2">
                    <Label htmlFor="poster">Poster Image</Label>
                    <Input id="poster" type="file" accept="image/*" />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="video">Short Video (max 60s)</Label>
                    <Input id="video" type="file" accept="video/*" />
                </div>
            </div>

            <Button type="submit" size="lg" className="w-full md:w-auto justify-self-start">
              Create Event
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
