import Image from "next/image";

export default function Thumb({ src, alt }: { src?: string; alt: string }) {
  return (
    <span className="relative block h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-forest-100">
      {src && <Image src={src} alt={alt} fill sizes="64px" className="object-cover" />}
    </span>
  );
}
