'use client';

import Image from 'next/image';
import { Bath, BedDouble, Heart, MapPin, Ruler } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Property } from '@/lib/types';
import { useState } from 'react';
import { cn } from '@/lib/utils';

type PropertyCardProps = {
  property: Property;
};

export default function PropertyCard({ property }: PropertyCardProps) {
  const [isFavorite, setIsFavorite] = useState(property.isSaved || false);

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  return (
    <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
      <CardHeader className="p-0 relative">
        <Image
          src={property.imageUrl}
          alt={property.title}
          width={600}
          height={400}
          className="object-cover w-full h-48"
          data-ai-hint={property.imageHint}
        />
        <Button
          size="icon"
          variant="ghost"
          className="absolute top-2 right-2 bg-background/70 hover:bg-background"
          onClick={toggleFavorite}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart className={cn('h-5 w-5', isFavorite ? 'fill-red-500 text-red-500' : 'text-foreground')} />
        </Button>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <Badge variant="secondary" className="mb-2">{property.type}</Badge>
        <CardTitle className="text-xl font-headline mb-2">{property.title}</CardTitle>
        <div className="flex items-center text-muted-foreground text-sm mb-4">
          <MapPin className="h-4 w-4 mr-1" />
          <span>{property.address}, {property.city}</span>
        </div>
        <div className="flex justify-between items-center text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <BedDouble className="h-4 w-4 text-primary" />
            <span>{property.bedrooms} Beds</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath className="h-4 w-4 text-primary" />
            <span>{property.bathrooms} Baths</span>
          </div>
          <div className="flex items-center gap-1">
            <Ruler className="h-4 w-4 text-primary" />
            <span>{property.sqft.toLocaleString()} sqft</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 bg-muted/50 flex justify-between items-center">
        <p className="text-xl font-bold text-primary">
          ${property.price.toLocaleString()}
        </p>
        <Button>View Details</Button>
      </CardFooter>
    </Card>
  );
}
