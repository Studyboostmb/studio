import Image from "next/image";
import { galleryImages } from "@/lib/data";

export const metadata = {
    title: 'Gallery',
};

export default function GalleryPage() {
    return (
        <div className="bg-background animate-in fade-in duration-500">
            <div className="container mx-auto px-4 py-16 md:py-24">
                <div className="text-center">
                    <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground">
                        Our Gallery
                    </h1>
                    <p className="mt-4 text-muted-foreground text-lg max-w-3xl mx-auto">
                        Explore our Greek-themed rooftop restaurant, the city's largest function hall, and our elegant rooms.
                    </p>
                </div>

                <div className="mt-12 columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
                    {galleryImages.map((image) => (
                        <div key={image.id} className="overflow-hidden rounded-lg break-inside-avoid shadow-sm hover:shadow-xl transition-shadow duration-300">
                            <Image
                                src={image.src}
                                alt={image.alt}
                                width={800}
                                height={600}
                                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                                data-ai-hint={image.hint}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
