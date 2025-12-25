'use client';

import * as React from 'react';
import {
  generateCustomPlan,
  type GenerateCustomPlanOutput,
} from '@/ai/flows/generate-custom-plan-flow';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Share2, Wand, MapPin, Calendar } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

export default function CustomPlanPage() {
  const [generation, setGeneration] =
    React.useState<GenerateCustomPlanOutput | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [location, setLocation] = React.useState('');
  const [activity, setActivity] = React.useState('');
  const { toast } = useToast();

  const handleGenerate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!location || !activity) {
      toast({
        variant: 'destructive',
        title: 'Missing Information',
        description: 'Please provide both a location and an activity.',
      });
      return;
    }
    setIsLoading(true);
    setGeneration(null);
    try {
      const result = await generateCustomPlan({ location, activity });
      setGeneration(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error Generating Plan',
        description: 'An unexpected error occurred. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleShare = (planTitle: string, planDescription: string) => {
    if (navigator.share) {
      navigator
        .share({
          title: `Check out this plan: ${planTitle}`,
          text: planDescription,
          url: window.location.href,
        })
        .then(() => console.log('Successful share'))
        .catch((error) => console.log('Error sharing', error));
    } else {
      navigator.clipboard.writeText(`${planTitle}\n\n${planDescription}`);
      toast({
        title: 'Plan Copied!',
        description: 'The plan has been copied to your clipboard.',
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Wand className="h-8 w-8 text-primary" />
        <h1 className="text-4xl font-bold font-headline">Plan with AI</h1>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Create Your Perfect Outing</CardTitle>
          <CardDescription>
            Tell us where you are and what you want to do.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleGenerate} className="grid sm:grid-cols-2 gap-6">
            <div className="grid gap-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                placeholder="e.g., San Francisco, CA"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="activity">Activity</Label>
              <Input
                id="activity"
                placeholder="e.g., Live Music, Hiking, Family Fun"
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
                required
              />
            </div>
            <div className="sm:col-span-2 flex justify-end">
              <Button type="submit" disabled={isLoading}>
                <Wand
                  className={`mr-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`}
                />
                {isLoading ? 'Generating...' : 'Generate Plan'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {isLoading && (
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-3/4" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </CardContent>
        </Card>
      )}

      {generation?.plan && (
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="flex justify-between items-start">
              <span className="group-hover:text-primary transition-colors">
                {generation.plan.title}
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() =>
                  handleShare(generation.plan!.title, generation.plan!.description)
                }
              >
                <Share2 className="h-5 w-5" />
              </Button>
            </CardTitle>
            <CardDescription>{generation.plan.category}</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-muted-foreground">
              {generation.plan.description}
            </p>
          </CardContent>
          <CardFooter className="flex flex-col items-start gap-3 text-sm text-muted-foreground p-4 pt-0">
            {generation.plan.suggestedDateTime && (
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{generation.plan.suggestedDateTime}</span>
              </div>
            )}
            {generation.plan.googleMapsUrl && generation.plan.locationName && (
              <Link
                href={generation.plan.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-primary"
              >
                <MapPin className="h-4 w-4" />
                <span>{generation.plan.locationName}</span>
              </Link>
            )}
          </CardFooter>
        </Card>
      )}

      {!isLoading && generation && !generation.plan && (
        <div className="text-center py-16 col-span-full">
          <h2 className="text-2xl font-semibold mb-2">
            No Plan Generated
          </h2>
          <p className="text-muted-foreground">
            The AI couldn't generate a plan. Please try different inputs.
          </p>
        </div>
      )}
    </div>
  );
}
