import type { ImgHTMLAttributes } from 'react';
import type { StaticImageData } from 'next/image';

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'width' | 'height'> & {
  src: StaticImageData;
  widths: number[];
  sizes: string;
  alt: string;
};

export default function Picture({ src, widths, sizes, alt, ...props }: Props) {
  const name = src.src.split('/').pop()?.split('.')[0];
  const candidates = [...new Set(widths.map((width) => Math.min(width, src.width)))];
  const srcSet = (extension: string) => candidates.map((width) => `/media/${name}-${width}.${extension} ${width}w`).join(', ');

  return (
    <picture>
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <img {...props} src={src.src} width={src.width} height={src.height} srcSet={srcSet('webp')} sizes={sizes} alt={alt} />
    </picture>
  );
}
