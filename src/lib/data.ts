import { PlaceHolderImages } from './placeholder-images';

export type Event = {
  id: string;
  name: string;
  category: 'Stage Shows' | 'Movies' | 'Sports' | 'Art & Culture' | 'Government Event' | 'Public Event' | 'Other Events';
  venue: string;
  city: string;
  posterUrl: string;
  videoUrl?: string;
  description: string;
  dateTime: Date;
  organizer: {
    name: string;
    contact: string;
  };
  distance?: number;
};

export type Video = {
  id: string;
  thumbnailUrl: string;
  videoUrl: string;
  title: string;
  uploader: string;
  isTrending: boolean;
  isFromFollowing: boolean;
};

const getImage = (id: string) => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    console.warn(`Image with id "${id}" not found.`);
    return 'https://placehold.co/600x400';
  }
  return image.imageUrl;
};

export const events: Event[] = [
  {
    id: '1',
    name: 'Starlight Symphony Orchestra',
    category: 'Stage Shows',
    venue: 'Grand Concert Hall',
    city: 'Metropolis',
    posterUrl: getImage('event-poster-1'),
    description: 'An unforgettable night of classical music under the stars. The Starlight Symphony Orchestra performs timeless masterpieces.',
    dateTime: new Date('2024-09-15T20:00:00'),
    organizer: { name: 'Metropolis Arts Council', contact: 'contact@metropolisarts.com' },
    distance: 2.5,
  },
  {
    id: '2',
    name: 'Cybernetic Sunset Premiere',
    category: 'Movies',
    venue: 'OmniMax Theatre',
    city: 'Neo-City',
    posterUrl: getImage('event-poster-2'),
    description: 'Be the first to witness the sci-fi epic of the year. A tale of love, loss, and technology in a future gone awry.',
    dateTime: new Date('2024-09-20T19:00:00'),
    organizer: { name: 'Future Films Inc.', contact: 'premieres@futurefilms.com' },
    distance: 5.1,
  },
  {
    id: '3',
    name: 'Titans vs. Giants Championship',
    category: 'Sports',
    venue: 'Victory Stadium',
    city: 'Olympia',
    posterUrl: getImage('event-poster-3'),
    description: 'The final showdown! Watch the Titans and Giants battle for the ultimate championship title in a high-stakes match.',
    dateTime: new Date('2024-10-05T15:00:00'),
    organizer: { name: 'National Sports League', contact: 'tickets@nsl.com' },
    distance: 12.3,
  },
  {
    id: '4',
    name: 'Modern Art & Sculpture Expo',
    category: 'Art & Culture',
    venue: 'The Art Gallery',
    city: 'Metropolis',
    posterUrl: getImage('event-poster-4'),
    description: 'Explore the boundaries of creativity with stunning works from today\'s most innovative artists.',
    dateTime: new Date('2024-10-12T10:00:00'),
    organizer: { name: 'The Art Gallery', contact: 'info@theartgallery.com' },
    distance: 3.0,
  },
   {
    id: '5',
    name: 'City Council Meeting',
    category: 'Government Event',
    venue: 'City Hall',
    city: 'Metropolis',
    posterUrl: getImage('event-poster-5'),
    description: 'Join the city council for a public meeting to discuss local initiatives.',
    dateTime: new Date('2024-11-01T18:00:00'),
    organizer: { name: 'City of Metropolis', contact: 'clerk@metropolis.gov' },
    distance: 1.5,
  },
  {
    id: '6',
    name: 'Annual Park Cleanup',
    category: 'Public Event',
    venue: 'Central Park',
    city: 'Metropolis',
    posterUrl: getImage('event-poster-6'),
    description: 'Volunteer to help keep our city green! A community event for all ages.',
    dateTime: new Date('2024-11-10T09:00:00'),
    organizer: { name: 'Friends of the Park', contact: 'volunteer@friendspark.org' },
    distance: 2.0,
  },
];

export const videos: Video[] = [
  { id: 'v1', thumbnailUrl: getImage('video-thumb-1'), videoUrl: '', title: 'Symphony Orchestra Highlights', uploader: 'ArtsLover22', isTrending: true, isFromFollowing: false },
  { id: 'v2', thumbnailUrl: getImage('video-thumb-2'), videoUrl: '', title: 'Fans go wild for the score!', uploader: 'SportsFanatic', isTrending: true, isFromFollowing: true },
  { id: 'v3', thumbnailUrl: getImage('video-thumb-3'), videoUrl: '', title: 'Behind the scenes of Cybernetic Sunset', uploader: 'MovieBuff_Official', isTrending: true, isFromFollowing: false },
  { id: 'v4', thumbnailUrl: getImage('video-thumb-4'), videoUrl: '', title: 'Interview with the artist', uploader: 'ArtGalleryChannel', isTrending: false, isFromFollowing: true },
  { id: 'v5', thumbnailUrl: getImage('video-thumb-5'), videoUrl: '', title: 'Crazy light show', uploader: 'ConcertGoer', isTrending: true, isFromFollowing: false },
  { id: 'v6', thumbnailUrl: getImage('video-thumb-6'), videoUrl: '', title: 'My backstage pass!', uploader: 'SuperFan99', isTrending: false, isFromFollowing: true },
  { id: 'v7', thumbnailUrl: getImage('video-thumb-7'), videoUrl: '', title: 'Sound check was amazing', uploader: 'MusicIsLife', isTrending: true, isFromFollowing: true },
  { id: 'v8', thumbnailUrl: getImage('video-thumb-8'), videoUrl: '', title: 'Her reaction is priceless!', uploader: 'FanCams', isTrending: true, isFromFollowing: false },
];

export const eventCategories = [
  { name: 'Stage Shows', distance: '2.5km', icon: 'Drama' },
  { name: 'Movies', distance: '5.1km', icon: 'Clapperboard' },
  { name: 'Sports', distance: '12.3km', icon: 'Trophy' },
  { name: 'Art & Culture', distance: '3.0km', icon: 'Palette' },
  { name: 'Government Event', distance: '1.5km', icon: 'Landmark' },
  { name: 'Public Event', distance: '2.0km', icon: 'Users' },
  { name: 'Other Events', distance: 'N/A', icon: 'MoreHorizontal' },
];
