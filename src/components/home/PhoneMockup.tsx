import Image from "next/image";

interface PhoneMockupProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function PhoneMockup({ src, alt, className = "", priority = false }: PhoneMockupProps) {
  return (
    <div
      className={`relative rounded-[32px] border border-black/5 bg-[#152321] p-2 shadow-[0_20px_45px_-20px_rgba(21,35,33,0.35)] ${className}`}
    >
      <div className="overflow-hidden rounded-[24px] bg-white">
        <Image
          src={src}
          alt={alt}
          width={780}
          height={1688}
          sizes="(max-width: 640px) 220px, 300px"
          priority={priority}
          className="h-auto w-full"
        />
      </div>
    </div>
  );
}
