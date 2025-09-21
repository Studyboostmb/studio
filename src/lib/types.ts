export interface Room {
  id: string;
  name: string;
  description: string;
  features: string[];
  bedding: string;
  size: string;
  price: number;
  imageUrl: string;
  imageHint: string;
}

export interface Amenity {
  id:string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  hint: string;
}
