import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Wand, CalendarPlus, Filter } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function PlanPage() {
    const communityPlanImage = PlaceHolderImages.find(img => img.id === 'event-poster-4');

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-4xl font-bold font-headline mb-6">whereismyshow.in</h1>
            <div className="flex flex-col space-y-4 mb-8">
                <Button size="lg" className="justify-start" asChild>
                    <Link href="/plan/generate">
                        <Sparkles className="mr-4 h-5 w-5" />
                        Explore AI auto generate plan
                    </Link>
                </Button>
                <Button size="lg" className="justify-start" asChild>
                    <Link href="/plan/custom">
                        <Wand className="mr-4 h-5 w-5" />
                        Plan with AI
                    </Link>
                </Button>
                <Button size="lg" className="justify-start" asChild>
                    <Link href="/organizer">
                        <CalendarPlus className="mr-4 h-5 w-5" />
                        Host a Plan
                    </Link>
                </Button>
            </div>

            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold font-headline">Community Plans</h2>
                <Button variant="outline">
                    <Filter className="mr-2 h-4 w-4" />
                    Filter
                </Button>
            </div>

            <div className="grid grid-cols-1 gap-6">
                <Link href="#">
                    <Card className="overflow-hidden group hover:shadow-xl transition-shadow duration-300">
                        <div className="relative">
                            <div className="aspect-[16/9] relative">
                                {communityPlanImage && (
                                    <Image
                                        src={communityPlanImage.imageUrl}
                                        alt="Community Mural Painting"
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                                        data-ai-hint={communityPlanImage.imageHint}
                                    />
                                )}
                                <div className="absolute top-2 right-2">
                                    <Badge>5km away</Badge>
                                </div>
                            </div>
                        </div>
                        <CardContent className="p-4">
                            <p className="text-sm text-muted-foreground">ART & CULTURE</p>
                            <h3 className="font-bold text-lg leading-tight truncate group-hover:text-primary transition-colors">
                                Community Mural Painting
                            </h3>
                        </CardContent>
                    </Card>
                </Link>
            </div>
        </div>
    );
}
