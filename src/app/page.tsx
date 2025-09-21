import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronRight,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { amenities, rooms, galleryImages } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <div className="flex flex-col animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[80vh] w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white p-4">
          <h1 className="text-4xl md:text-6xl font-bold font-headline leading-tight tracking-tight">
            Experience Tranquility at Olive Hotel BEED
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/90">
            Your serene getaway awaits. Discover comfort, elegance, and
            unparalleled hospitality.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/contact">
              Book an Inquiry <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
                About Olive Hotel BEED
              </h2>
              <p className="mt-4 text-muted-foreground text-lg">
                Nestled in the heart of the city, Olive Hotel BEED offers a
                perfect blend of modern luxury and serene comfort. Our mission is
                to provide an unforgettable experience for every guest, with
                meticulously designed rooms, top-class amenities, and warm,
                personal service.
              </p>
              <p className="mt-4 text-muted-foreground text-lg">
                Whether you're here for business or leisure, our hotel is your
                ideal sanctuary for relaxation and rejuvenation.
              </p>
            </div>
            <div className="order-1 md:order-2 h-80 w-full relative rounded-lg overflow-hidden shadow-lg">
                <Image
                    src={galleryImages[1].src}
                    alt={galleryImages[1].alt}
                    fill
                    className="object-cover"
                    data-ai-hint={galleryImages[1].hint}
                />
            </div>
          </div>
        </div>
      </section>

      {/* Rooms & Suites Preview */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
              Our Rooms & Suites
            </h2>
            <p className="mt-2 text-muted-foreground text-lg max-w-2xl mx-auto">
              Each room is a testament to comfort, designed with your relaxation in
              mind.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rooms.slice(0, 3).map((room) => (
              <Card key={room.id} className="overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                <CardHeader className="p-0">
                  <div className="relative h-60 w-full">
                    <Image
                      src={room.imageUrl}
                      alt={room.name}
                      fill
                      className="object-cover"
                      data-ai-hint={room.imageHint}
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="font-headline">{room.name}</CardTitle>
                  <CardDescription className="mt-2 text-base text-muted-foreground">{room.description}</CardDescription>
                  <div className="mt-4 text-lg font-semibold text-foreground">
                    Starting from ₹{room.price.toLocaleString()}/night
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/rooms">
                View All Rooms <ChevronRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Amenities Preview */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
            Key Amenities
          </h2>
          <p className="mt-2 text-muted-foreground text-lg max-w-2xl mx-auto">
            We provide a range of facilities to make your stay comfortable and
            memorable.
          </p>
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {amenities.slice(0, 6).map((amenity) => (
              <div key={amenity.id} className="flex flex-col items-center gap-3">
                <div className="bg-secondary p-4 rounded-full">
                  <amenity.icon className="w-8 h-8 text-primary" />
                </div>
                <span className="font-medium text-foreground">{amenity.name}</span>
              </div>
            ))}
          </div>
           <div className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/amenities">
                Explore All Amenities <ChevronRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
