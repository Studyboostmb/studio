import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronRight,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { amenities, rooms } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');
  const aboutImage = PlaceHolderImages.find((img) => img.id === 'about-us');
  const whatsappNumber = "8149004200";
  const whatsappMessage = encodeURIComponent("मला याबद्दल अधिक माहिती मिळू शकेल का?");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div className="flex flex-col animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="relative h-[70vh] md:h-[90vh] w-full">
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
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-transparent" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white p-4">
          <p className="mb-4 text-lg tracking-widest uppercase text-primary-foreground/80">
            A World of Unmatched Luxury
          </p>
          <h1 className="text-5xl md:text-7xl font-bold font-headline leading-tight tracking-tight">
            Experience Tranquility at Olive Hotel BEED
          </h1>
          <p className="mt-6 max-w-3xl text-lg md:text-xl text-primary-foreground/90">
            Your serene getaway awaits. Discover comfort, elegance, and
            unparalleled hospitality in the heart of the city.
          </p>
          <Button asChild size="lg" className="mt-8 rounded-full">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              Book Your Stay <ArrowRight className="ml-2" />
            </a>
          </Button>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <p className="text-primary font-semibold tracking-wider mb-2">DISCOVER OUR STORY</p>
              <h2 className="text-4xl md:text-5xl font-bold font-headline text-foreground mb-6">
                About Olive Hotel BEED
              </h2>
              <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
                Nestled in the heart of the city, Olive Hotel BEED offers a
                perfect blend of modern luxury and serene comfort. Our mission is
                to provide an unforgettable experience for every guest, with
                meticulously designed rooms, top-class amenities, and warm,
                personal service.
              </p>
              <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
                Whether you're here for business or leisure, our hotel is your
                ideal sanctuary for relaxation and rejuvenation.
              </p>
            </div>
            <div className="order-1 md:order-2 h-96 w-full relative rounded-lg overflow-hidden shadow-2xl">
                {aboutImage && <Image
                    src={aboutImage.imageUrl}
                    alt={aboutImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={aboutImage.imageHint}
                />}
            </div>
          </div>
        </div>
      </section>

      {/* Rooms & Suites Preview */}
      <section className="py-20 md:py-32 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-primary font-semibold tracking-wider mb-2">ACCOMMODATION</p>
            <h2 className="text-4xl md:text-5xl font-bold font-headline text-foreground">
              Our Rooms & Suites
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Each room is a testament to comfort, designed with your relaxation in
              mind, blending elegance with modern amenities.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rooms.slice(0, 3).map((room) => (
              <Card key={room.id} className="overflow-hidden transition-all duration-300 hover:shadow-2xl group border-none">
                <CardHeader className="p-0">
                  <div className="relative h-80 w-full">
                    <Image
                      src={room.imageUrl}
                      alt={room.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      data-ai-hint={room.imageHint}
                    />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  </div>
                </CardHeader>
                <CardContent className="p-6 bg-background">
                  <CardTitle className="font-headline text-2xl">{room.name}</CardTitle>
                  <CardDescription className="mt-2 text-base text-muted-foreground">{room.description}</CardDescription>
                  <div className="mt-4 text-lg font-semibold text-primary">
                    Starting from ₹{room.price.toLocaleString()}/night
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-16">
            <Button asChild variant="outline" size="lg" className="rounded-full">
              <Link href="/rooms">
                View All Rooms <ChevronRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Amenities Preview */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container mx-auto px-4 text-center">
          <p className="text-primary font-semibold tracking-wider mb-2">FACILITIES</p>
          <h2 className="text-4xl md:text-5xl font-bold font-headline text-foreground">
            Unmatched Amenities
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
            We provide a range of facilities designed to make your stay comfortable,
            memorable, and truly exceptional.
          </p>
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-y-12 gap-x-8">
            {amenities.slice(0, 6).map((amenity) => (
              <div key={amenity.id} className="flex flex-col items-center gap-4 group">
                <div className="bg-secondary p-5 rounded-full transition-all duration-300 group-hover:bg-primary group-hover:scale-110">
                  <amenity.icon className="w-10 h-10 text-primary transition-colors duration-300 group-hover:text-primary-foreground" />
                </div>
                <span className="font-medium text-foreground text-lg">{amenity.name}</span>
              </div>
            ))}
          </div>
           <div className="text-center mt-20">
            <Button asChild variant="outline" size="lg" className="rounded-full">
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
