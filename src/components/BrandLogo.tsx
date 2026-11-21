import Image from 'next/image';
export function BrandLogo() {
  return <Image className="brand-logo" src="/images/brand/ruhul-logo.png" width={326} height={126} alt="Ruhul Engineering — original logo" priority />;
}
