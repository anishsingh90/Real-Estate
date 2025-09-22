import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { featuredProperties } from '@/lib/data';
import PropertyCard from '@/components/property-card';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative w-full h-[60vh] md:h-[70vh]">
        <Image
          src="https://picsum.photos/seed/hero/1920/1080"
          alt="Hero background"
          fill
          className="object-cover"
          data-ai-hint="house luxury"
          priority
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-primary-foreground px-4">
          <h1 className="text-4xl md:text-6xl font-headline font-bold mb-4 drop-shadow-md">
            Find Your Dream Home
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mb-8 drop-shadow">
            Discover the perfect place to call your own. We make finding your next home simple, and enjoyable.
          </p>
          <div className="w-full max-w-xl">
            <Card className="bg-background/80 backdrop-blur-sm border-none">
              <CardContent className="p-4">
                <form className="flex items-center gap-2">
                  <div className="relative flex-grow">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      type="search"
                      placeholder="Search by city, address, or zip code..."
                      className="pl-10 h-12 text-md"
                    />
                  </div>
                  <Button type="submit" size="lg" className="h-12">
                    Search
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-headline font-bold">Featured Properties</h2>
            <Button asChild variant="link" className="text-primary font-semibold">
              <Link href="/properties">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
