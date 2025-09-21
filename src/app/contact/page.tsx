import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { InquiryForm } from "./_components/inquiry-form";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export const metadata = {
  title: 'Contact & Inquiry',
};

export default function ContactPage() {
  const mapImage = PlaceHolderImages.find((img) => img.id === 'map');

  return (
    <div className="bg-background animate-in fade-in duration-500">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground">
            Contact Us & Make an Inquiry
          </h1>
          <p className="mt-4 text-muted-foreground text-lg max-w-3xl mx-auto">
            We're here to help you plan your perfect stay. Reach out to us with any questions or use the form below to submit a booking inquiry.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-secondary p-8 rounded-lg">
            <h2 className="text-2xl font-bold font-headline mb-6">Booking Inquiry</h2>
            <InquiryForm />
          </div>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold font-headline mb-4">Contact Information</h3>
              <ul className="space-y-4 text-muted-foreground text-lg">
                <li className="flex items-start">
                  <MapPin className="w-6 h-6 mr-3 mt-1 shrink-0 text-primary" />
                  <span>Nagar Road, Near Ahinsa Cranes, Beed, Maharashtra 431122</span>
                </li>
                <li className="flex items-center">
                  <Phone className="w-6 h-6 mr-3 shrink-0 text-primary" />
                  <a href="tel:+911234567890" className="hover:text-primary transition-colors">
                    +91 123 456 7890
                  </a>
                </li>
                <li className="flex items-center">
                  <Mail className="w-6 h-6 mr-3 shrink-0 text-primary" />
                  <a href="mailto:contact@olivehotelbeed.com" className="hover:text-primary transition-colors">
                    contact@olivehotelbeed.com
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold font-headline mb-4">Our Location</h3>
              {mapImage && (
                 <div className="aspect-[4/3] w-full overflow-hidden rounded-lg shadow-md">
                    <Image
                        src={mapImage.imageUrl}
                        alt={mapImage.description}
                        fill
                        className="object-cover"
                        data-ai-hint={mapImage.imageHint}
                    />
                 </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
