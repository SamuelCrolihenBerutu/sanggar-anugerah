import Image from "next/image";

export default function Logo({
  className = "",
  invert = false,
}: {
  className?: string;
  invert?: boolean;
}) {
  return (
    <span className={`relative block h-12 w-44 sm:h-14 sm:w-56 lg:h-16 lg:w-72 ${className}`}>
      <Image
        src="/images/logo.png"
        alt="Logo Sanggar Anugerah"
        fill
        priority
        sizes="(min-width: 1024px) 288px, 224px"
        className={`object-cover object-center ${invert ? "brightness-0 invert" : ""}`}
      />
    </span>
  );
}