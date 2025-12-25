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
import { Car, Sparkles, Users, Image as ImageIcon } from 'lucide-react';
import { generateEventDescription, GenerateEventDescriptionOutput } from '@/ai/flows/generate-event-description-flow';
import { generateImage, GenerateImageOutput } from '@/ai/flows/generate-image-flow';
import Image from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';

export default function GoTogetherPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [eventName, setEventName] = useState('');
  const [eventDescription, setEventDescription] = useState('');
  const [isGeneratingDesc, setIsGeneratingDesc] = useState(false);
  const [isGeneratingImg, setIsGeneratingImg] = useState(false);
  const [imagePrompt, setImagePrompt] = useState('');
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);


  const handleGenerateDescription = async () => {
    if (!eventName) {
      toast({
        variant: 'destructive',
        title: 'Event Name Required',
        description: 'Please enter an event name to generate a description.',
      });
      return;
    }
    setIsGeneratingDesc(true);
    try {
      const result: GenerateEventDescriptionOutput = await generateEventDescription({
        prompt: eventName,
      });
      setEventDescription(result.description);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error Generating Description',
        description: 'An unexpected error occurred. Please try again.',
      });
    } finally {
      setIsGeneratingDesc(false);
    }
  };

  const handleGenerateImage = async () => {
     if (!imagePrompt) {
      toast({
        variant: 'destructive',
        title: 'Image Prompt Required',
        description: 'Please enter a description for the image you want to generate.',
      });
      return;
    }
    setIsGeneratingImg(true);
    setGeneratedImageUrl(null);
    try {
        const result: GenerateImageOutput = await generateImage({ prompt: imagePrompt });
        setGeneratedImageUrl(result.imageUrl);
    } catch (error) {
        console.error(error);
        toast({
            variant: 'destructive',
            title: 'Error Generating Image',
            description: 'An unexpected error occurred. Please try again.',
        });
    } finally {
        setIsGeneratingImg(false);
    }
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    // Here you would typically handle form submission, e.g., send data to a server.
    // For this example, we'll just simulate a delay and show a toast.
    setTimeout(() => {
      toast({
        title: 'Event Created!',
        description: 'Your event has been successfully created and is now public.',
      });
      setIsSubmitting(false);
      (event.target as HTMLFormElement).reset();
      setEventName('');
      setEventDescription('');
      setImagePrompt('');
      setGeneratedImageUrl(null);
    }, 1500);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Car className="h-8 w-8 text-primary" />
        <h1 className="text-4xl font-bold font-headline">Go Together</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Create a Public Event</CardTitle>
          <CardDescription>
            Create your own event and invite others to join you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="grid gap-8" onSubmit={handleSubmit}>
            
            <fieldset className="grid gap-6 rounded-lg border p-4">
              <legend className="-ml-1 px-1 text-lg font-semibold">Event Details</legend>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="event-name">Event Name</Label>
                  <Input 
                    id="event-name" 
                    placeholder="e.g., Beach Cleanup Day" 
                    value={eventName}
                    onChange={(e) => setEventName(e.target.value)}
                    required 
                  />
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
              
              <div className="grid gap-2 relative">
                <Label htmlFor="description">Description</Label>
                <Textarea 
                  id="description" 
                  placeholder="Tell people more about your event..." 
                  value={eventDescription}
                  onChange={(e) => setEventDescription(e.target.value)}
                  required 
                />
                <Button 
                    type="button" 
                    variant="outline" 
                    size="sm" 
                    className="absolute bottom-2 right-2"
                    onClick={handleGenerateDescription}
                    disabled={isGeneratingDesc}
                >
                    <Sparkles className={`mr-2 h-4 w-4 ${isGeneratingDesc ? 'animate-spin' : ''}`} />
                    {isGeneratingDesc ? 'Generating...' : 'Generate with AI'}
                </Button>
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

               <div className="grid md:grid-cols-2 gap-6">
                <div className="grid gap-2">
                    <Label htmlFor="participants">Number of Participants</Label>
                    <div className="relative flex items-center">
                        <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input id="participants" type="number" placeholder="e.g., 10" className="pl-9" required />
                    </div>
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="phone">Your Phone Number (Optional)</Label>
                    <Input id="phone" type="tel" placeholder="For coordination" />
                </div>
              </div>
            </fieldset>

            <fieldset className="grid gap-6 rounded-lg border p-4">
              <legend className="-ml-1 px-1 text-lg font-semibold">Location</legend>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="venue">Venue / Place Name</Label>
                  <Input id="venue" placeholder="e.g., Sunnyvale Park" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" placeholder="e.g., Metropolis" required />
                </div>
              </div>
               <div className="grid gap-2">
                  <Label htmlFor="map-url">Google Maps URL</Label>
                  <Input id="map-url" type="url" placeholder="https://maps.app.goo.gl/..." required />
              </div>
            </fieldset>
            
            <fieldset className="grid gap-6 rounded-lg border p-4">
              <legend className="-ml-1 px-1 text-lg font-semibold">Media Uploads</legend>
              
               <div className="grid gap-4">
                <Label>Generate Poster with AI</Label>
                <div className="flex gap-2">
                   <Input 
                      id="image-prompt"
                      placeholder="e.g., A vibrant music festival at sunset"
                      value={imagePrompt}
                      onChange={e => setImagePrompt(e.target.value)}
                   />
                   <Button type="button" onClick={handleGenerateImage} disabled={isGeneratingImg}>
                     <Sparkles className={`mr-2 h-4 w-4 ${isGeneratingImg ? 'animate-spin' : ''}`} />
                     {isGeneratingImg ? 'Generating...' : 'Generate'}
                   </Button>
                </div>
                {isGeneratingImg && <Skeleton className="aspect-video w-full" />}
                {generatedImageUrl && (
                  <div className="relative aspect-video w-full rounded-md overflow-hidden border">
                    <Image src={generatedImageUrl} alt="Generated event poster" fill className="object-contain" />
                  </div>
                )}
              </div>

              <div className='text-center text-muted-foreground text-sm'>- OR -</div>

              <div className="grid md:grid-cols-2 gap-6">
                  <div className="grid gap-2">
                      <Label htmlFor="poster">Upload Poster Image</Label>
                      <Input id="poster" type="file" accept="image/*" />
                  </div>
                  <div className="grid gap-2">
                      <Label htmlFor="video">Short Video (optional, max 60s)</Label>
                      <Input id="video" type="file" accept="video/*" />
                  </div>
              </div>
            </fieldset>
            
            <div className='flex justify-between items-center'>
                <Button type="submit" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? 'Creating Event...' : 'Create Event & Go Public'}
                </Button>
                <p className='text-sm text-muted-foreground'>Viewers will be able to join your event.</p>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
