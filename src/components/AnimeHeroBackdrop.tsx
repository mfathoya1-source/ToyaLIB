interface AnimeHeroBackdropProps {
  accentHex?: string;
  imageSrc?: string;
}

export function AnimeHeroBackdrop({
  accentHex = '#ff7a00',
  imageSrc = '/assets/aistudio/1_613cd088.png',
}: AnimeHeroBackdropProps) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none bg-black">
      {/* Per-collection Hero Image (1..5) */}
      <img
        key={imageSrc}
        src={imageSrc}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500"
      />

      {/* Subtle slide-reactive aura */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${accentHex}22 0%, transparent 58%)`,
        }}
      />

      {/* Top gradient scrim so header nav remains readable over bright skies */}
      <div
        className="absolute inset-x-0 top-0 h-32"
        style={{
          background:
            'linear-gradient(to bottom, rgba(6,13,25,0.86) 0%, rgba(6,13,25,0.42) 60%, rgba(6,13,25,0) 100%)',
        }}
      />

      {/* Left-side gradient scrim for text readability across all 5 anime artworks */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(6,13,25,0.92) 0%, rgba(6,13,25,0.68) 38%, rgba(6,13,25,0.18) 70%, rgba(6,13,25,0.35) 100%)',
        }}
      />

      {/* Bottom smooth transition into Midnight Navy catalog toolbar */}
      <div
        className="absolute inset-x-0 bottom-0 h-36"
        style={{
          background:
            'linear-gradient(to top, rgba(12,24,44,0.94) 0%, rgba(6,13,25,0.45) 55%, rgba(6,13,25,0) 100%)',
        }}
      />
    </div>
  );
}
