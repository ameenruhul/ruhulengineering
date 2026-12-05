import Image from 'next/image';
export function BrandLogo() {
  return <span className="brand-mark"><Image className="brand-logo" src="/images/brand/ruhul-engineering-wordmark.png" width={1351} height={424} sizes="(max-width: 700px) 240px, 360px" alt="Ruhul Engineering — Global in Vision. Local at Heart." loading="eager" /></span>;
}
