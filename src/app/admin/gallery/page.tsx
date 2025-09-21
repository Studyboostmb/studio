import Image from "next/image"
import { PlusCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { galleryImages } from "@/lib/data"


export default function GalleryAdminPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Gallery Management</CardTitle>
                <CardDescription>
                    Manage your website's image gallery.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {galleryImages.map((image) => (
                        <div key={image.id} className="relative group overflow-hidden rounded-lg">
                            <Image
                                src={image.src}
                                alt={image.alt}
                                width={300}
                                height={200}
                                className="w-full h-auto object-cover aspect-square transition-transform duration-300 group-hover:scale-105"
                                data-ai-hint={image.hint}
                            />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <Button variant="destructive" size="sm">Delete</Button>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
            <CardFooter className="border-t px-6 py-4">
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Image
                </Button>
            </CardFooter>
        </Card>
    )
}