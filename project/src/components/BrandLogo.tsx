interface BrandLogoProps {
  compact?: boolean;
}

export default function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <span className={`flex items-center ${compact ? 'gap-3' : 'gap-4'}`}>
      
      <span className="font-serif text-base tracking-[0.08em] text-ivory-50 sm:text-lg">
        THE ROY WEDDING FILMS
      </span>
    </span>
  );
}
