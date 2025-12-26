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
import { Share2, RefreshCw, Sparkles, MapPin, Calendar, Clock, Map, Phone, Globe } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

export default function GeneratePlanPage() {
  const [generation, setGeneration] =
    React.useState<GenerateCustomPlanOutput | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const { toast } = useToast();

  const handleGenerate = React.useCallback(async () => {
    setIsLoading(true);
    setGeneration(null);
    try {
      // Using the more detailed custom plan generator
      const result = await generateCustomPlan({
        location: 'nearby',
        activity: 'a fun and interesting day out with a mix of activities',
      });
      setGeneration(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error Generating Plans',
        description: 'An unexpected error occurred. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  React.useEffect(() => {
    handleGenerate();
  }, [handleGenerate]);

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

  const generateMultiStopUrl = () => {
    if (!generation || !generation.plans || generation.plans.length === 0) return '#';

    const baseUrl = 'https://www.google.com/maps/dir/';
    const locations = generation.plans
      .map(p => p.locationName)
      .map(loc => encodeURIComponent(loc))
      .join('/');
      
    return `${baseUrl}${locations}`;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div className="flex items-center gap-4">
          <Sparkles className="h-8 w-8 text-primary" />
          <h1 className="text-4xl font-bold font-headline">AI Generated Plans</h1>
        </div>
        <div className="flex gap-2">
            {generation && generation.plans.length > 0 && (
                <Button asChild>
                    <Link href={generateMultiStopUrl()} target="_blank" rel="noopener noreferrer">
                        <Map className="mr-2 h-4 w-4" />
                        Show All on Map
                    </Link>
                </Button>
            )}
            <Button onClick={handleGenerate} disabled={isLoading}>
              <RefreshCw
                className={`mr-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`}
              />
              {isLoading ? 'Generating...' : 'Regenerate'}
            </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading && !generation
          ? Array.from({ length: 9 }).map((_, i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-6 w-3/4" />
                </CardHeader>
                <CardContent className="space-y-4">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                </CardContent>
              </Card>
            ))
          : generation?.plans.map((plan, index) => (
              <Card key={index} className="flex flex-col">
                <CardHeader>
                  <CardTitle className="flex justify-between items-start">
                    <span className="group-hover:text-primary transition-colors">
                      {plan.title}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        handleShare(plan.title, plan.description)
                      }
                    >
                      <Share2 className="h-5 w-5" />
                    </Button>
                  </CardTitle>
                  <CardDescription>{plan.category}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{plan.description}</p>
                </CardContent>
                <CardFooter className="flex flex-col items-start gap-3 text-sm text-muted-foreground p-4 pt-0">
                  {plan.suggestedDateTime && (
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{plan.suggestedDateTime}</span>
                    </div>
                  )}
                  {(plan.openingTime || plan.closingTime) && (
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>{plan.openingTime} - {plan.closingTime}</span>
                    </div>
                  )}
                  {plan.organizerPhone && (
                    <a
                      href={`tel:${plan.organizerPhone}`}
                      className="flex items-center gap-2 hover:text-primary"
                    >
                      <Phone className="h-4 w-4" />
                      <span>{plan.organizerPhone}</span>
                    </a>
                  )}
                  {plan.websiteUrl && (
                    <a
                      href={plan.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 hover:text-primary"
                    >
                      <Globe className="h-4 w-4" />
                      <span>Visit Website</span>
                    </a>
                  )}
                  {plan.googleMapsUrl && plan.locationName && (
                    <Link
                      href={plan.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 hover:text-primary"
                    >
                      <MapPin className="h-4 w-4" />
                      <span>{plan.locationName}</span>
                    </Link>
                  )}
                </CardFooter>
              </Card>
            ))}
      </div>

      {!isLoading && generation?.plans.length === 0 && (
        <div className="text-center py-16 col-span-full">
          <h2 className="text-2xl font-semibold mb-2">No Plans Generated</h2>
          <p className="text-muted-foreground">
            The AI couldn't generate plans. Please try regenerating.
          </p>
        </div>
      )}
    </div>
  );
}
