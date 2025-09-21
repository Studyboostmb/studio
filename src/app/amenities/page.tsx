import { amenities } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = {
    title: 'Amenities',
};

export default function AmenitiesPage() {
    return (
        <div className="bg-background animate-in fade-in duration-500">
            <div className="container mx-auto px-4 py-16 md:py-24">
                <div className="text-center">
                    <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground">
                        Our Premier Facilities
                    </h1>
                    <p className="mt-4 text-muted-foreground text-lg max-w-3xl mx-auto">
                        From our signature rooftop restaurant to the grandest function hall in the city, we provide a range of amenities to make your stay and events unforgettable.
                    </p>
                </div>

                <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {amenities.map((amenity) => (
                        <Card key={amenity.id} className="text-center hover:shadow-lg hover:scale-105 transition-all duration-300">
                            <CardHeader>
                                <div className="mx-auto bg-secondary p-5 rounded-full w-24 h-24 flex items-center justify-center">
                                    <amenity.icon className="w-12 h-12 text-primary" />
                                </div>
                            </CardHeader>
                            <CardContent>
                                <CardTitle className="text-xl font-semibold font-headline">{amenity.name}</CardTitle>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
