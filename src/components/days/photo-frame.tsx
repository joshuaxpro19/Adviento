import Image from "next/image";
import { cn } from "@/lib/cn";

type PhotoFrameProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  className?: string;
};

export function PhotoFrame({
  src,
  alt,
  width,
  height,
  caption,
  className,
}: PhotoFrameProps) {
  return (
    <figure
      className={cn(
        "mx-auto max-w-[18rem] rounded-[12px] border border-gold/40 bg-[#fbf6ee] p-2.5 pb-4 shadow-soft",
        className,
      )}
    >
      <div className="overflow-hidden rounded-[7px] bg-espresso/10">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          quality={85}
          sizes="(max-width: 640px) 70vw, 288px"
          className="h-auto w-full object-cover"
        />
      </div>
      <figcaption className="mt-3 text-center font-script text-base italic leading-snug text-espresso/60">
        {caption}
      </figcaption>
    </figure>
  );
}
