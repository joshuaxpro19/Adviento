import Image from "next/image";
import { cn } from "@/lib/cn";

type GalleryPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type PhotoGalleryProps = {
  photos: GalleryPhoto[];
  caption?: string;
};

export function PhotoGallery({ photos, caption }: PhotoGalleryProps) {
  return (
    <figure className="my-8">
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {photos.map((photo, index) => (
          <div
            key={photo.src}
            className={cn(
              "rounded-[10px] border border-gold/40 bg-[#fbf6ee] p-2 pb-3 shadow-soft",
              index % 2 === 0 ? "sm:-rotate-1" : "sm:rotate-1",
            )}
          >
            <div className="overflow-hidden rounded-[6px] bg-espresso/10">
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                quality={85}
                sizes="(max-width: 640px) 45vw, 220px"
                className="aspect-[3/4] h-full w-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>
      {caption ? (
        <figcaption className="mt-4 text-center font-script text-base italic leading-snug text-espresso/60">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
