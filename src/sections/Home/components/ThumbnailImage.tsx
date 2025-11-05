import { Skeleton } from '@/components/ui/skeleton';
import { IMAGE_BASE_URL } from '@/globals';
import { useState } from 'react';

const ThumbnailImage = () => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative h-full w-full">
      {!loaded && <Skeleton className="absolute inset-0 h-full w-full" />}
      <img
        src={`${IMAGE_BASE_URL}/thumbnail.webp`}
        alt="Villa Thumbnail"
        className={`h-full w-full object-cover transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
        onLoad={() => setLoaded(true)}
      />
      <div className="absolute inset-0 bg-black/30" />
    </div>
  );
};

export default ThumbnailImage;
