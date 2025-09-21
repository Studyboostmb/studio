import Image from "next/image";
import { Mail, MapPin, Phone, MessageSquare } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: 'Contact Us',
};

export default function ContactPage() {
  const mapImage = PlaceHolderImages.find((img) => img.id === 'map');
  const whatsappNumber = "8149004200";
  const whatsappMessage = encodeURIComponent("मला याबद्दल अधिक माहिती मिळू शकेल का?");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div className="bg-background animate-in fade-in duration-500">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground">
            Contact Us
          </h1>
          <p className="mt-4 text-muted-foreground text-lg max-w-3xl mx-auto">
            We're here to help you plan your perfect stay. Reach out to us with any questions.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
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
                  <a href="tel:+918149004200" className="hover:text-primary transition-colors">
                    +91 8149004200
                  </a>
                </li>
                <li className="flex items-center">
                  <MessageSquare className="w-6 h-6 mr-3 shrink-0 text-primary" />
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                    Chat on WhatsApp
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
             <div className="bg-secondary p-8 rounded-lg text-center">
                <h2 className="text-2xl font-bold font-headline mb-4">Have Questions?</h2>
                <p className="text-muted-foreground mb-6">
                    Click the button below to start a conversation with us on WhatsApp.
                </p>
                <Button asChild size="lg">
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                        Inquire on WhatsApp
                    </a>
                </Button>
            </div>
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
  );
}
