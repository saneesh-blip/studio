import Image from "next/image";
import {
  Card,
  CardContent
} from "@/components/ui/card";
import type { Video } from "@/lib/data";

type VideoCardProps = {
  video: Video;
};

export function VideoCard({ video }: VideoCardProps) {
  return (
    <Card className="overflow-hidden group">
      <div className="aspect-[3/4] relative">
        <Image
          src={video.thumbnailUrl}
          alt={video.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          data-ai-hint="event video"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <CardContent className="absolute bottom-0 left-0 p-2 w-full">
           <p className="text-white text-xs font-semibold truncate drop-shadow-md">
            {video.title}
          </p>
          <p className="text-white/80 text-xs truncate drop-shadow-md">
            @{video.uploader}
          </p>
        </CardContent>
      </div>
    </Card>
  );
}
