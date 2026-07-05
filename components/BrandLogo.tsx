import Image from "next/image";

type BrandLogoProps = { priority?: boolean };

export function BrandLogo({ priority = false }: BrandLogoProps) {
  return (
    <div className="relative h-14 w-48 overflow-hidden">
      <Image
        src="/scopenest-logo.png"
        alt="ScopeNest"
        width={1536}
        height={1024}
        priority={priority}
        className="absolute w-[350px] max-w-none -start-[72px] -top-[84px]"
      />
    </div>
  );
}

export function BrandMark() {
  return (
    <div className="relative h-[136px] w-[136px] overflow-hidden" aria-hidden="true">
      <Image
        src="/scopenest-logo.png"
        alt=""
        width={1536}
        height={1024}
        className="absolute -left-[164px] -top-[195px] w-[811px] max-w-none"
      />
    </div>
  );
}
