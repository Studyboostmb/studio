import Image from "next/image";
import { rooms } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bed, CheckCircle, Maximize } from "lucide-react";

export const metadata = {
  title: 'Rooms & Suites',
};

export default function RoomsPage() {
  return (
    <div className="bg-background animate-in fade-in duration-500">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground">
            Our Rooms & Suites
          </h1>
          <p className="mt-4 text-muted-foreground text-lg max-w-3xl mx-auto">
            Discover a sanctuary of comfort and elegance. Each of our rooms and suites is thoughtfully designed to provide a restful and luxurious stay, complete with modern amenities and beautiful decor.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12">
          {rooms.map((room) => (
            <Card key={room.id} className="grid md:grid-cols-2 overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="relative h-80 md:h-full min-h-[300px]">
                <Image
                  src={room.imageUrl}
                  alt={room.name}
                  fill
                  className="object-cover"
                  data-ai-hint={room.imageHint}
                />
              </div>
              <div className="flex flex-col">
                <CardHeader>
                  <CardTitle className="text-3xl font-headline">{room.name}</CardTitle>
                  <CardDescription className="text-base">{room.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col flex-grow justify-between">
                  <div>
                    <h4 className="font-semibold text-lg mb-2 text-foreground">Key Features:</h4>
                    <ul className="space-y-2 text-muted-foreground mb-6">
                      {room.features.map((feature) => (
                        <li key={feature} className="flex items-center">
                          <CheckCircle className="w-4 h-4 mr-2 text-primary" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="grid grid-cols-2 gap-4 text-muted-foreground">
                      <div className="flex items-center">
                        <Bed className="w-5 h-5 mr-2 text-primary" />
                        <span>{room.bedding}</span>
                      </div>
                      <div className="flex items-center">
                        <Maximize className="w-5 h-5 mr-2 text-primary" />
                        <span>{room.size}</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 pt-6 border-t">
                    <p className="text-2xl font-bold text-foreground">
                      Starting from ₹{room.price.toLocaleString()}
                      <span className="text-sm font-normal text-muted-foreground">/night</span>
                    </p>
                  </div>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
