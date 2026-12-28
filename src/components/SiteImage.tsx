import Image, { type ImageProps } from "next/image";
import { IMAGE_SIZES } from "@/lib/imageSizes";

type SiteImageProps = Omit<ImageProps, "src" | "width" | "height" | "fill"> & { src: string };

export default function SiteImage({ src, alt, sizes = "(max-width: 640px) 100vw, 640px", ...rest }: SiteImageProps) {
  const [width, height] = IMAGE_SIZES[src];
  return <Image src={src} alt={alt} width={width} height={height} sizes={sizes} {...rest} />;
}
