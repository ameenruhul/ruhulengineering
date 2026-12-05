import Image from 'next/image';
export function BrandLogo() {
  return <span className="brand-mark"><Image className="brand-logo" src="/images/brand/ruhul-global-vision-logo.png" width={2172} height={724} sizes="(max-width: 700px) 240px, 360px" alt="Ruhul Engineering — Global in Vision, Local at Heart" loading="eager" /></span>;
}
