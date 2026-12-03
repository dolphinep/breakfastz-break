import { useEffect, useState } from "react";

/**
 * The fitting-room photo. A new choice loads in the background and fades in over the last one,
 * so the model never blinks out between looks.
 */
export function FitPhoto({ src, alt, preload }: { src: string; alt: string; preload: string[] }) {
  const [shown, setShown] = useState(src);
  const [prev, setPrev] = useState<string | null>(null);

  useEffect(() => {
    if (src === shown) return;
    let live = true;
    const img = new Image();
    img.src = src;
    img.decode().catch(() => undefined).then(() => {
      if (!live) return;
      setPrev(shown);
      setShown(src);
    });
    return () => { live = false; };
  }, [src, shown]);

  // warm the cache with the photos one click away
  useEffect(() => {
    const t = setTimeout(() => preload.forEach((p) => { new Image().src = p; }), 400);
    return () => clearTimeout(t);
  }, [preload]);

  return (
    <div className="fit-photo">
      {prev && <img key={`p-${prev}`} className="fit-photo__img" src={prev} alt="" aria-hidden="true" />}
      <img key={shown} className="fit-photo__img fit-photo__img--in" src={shown} alt={alt} width={832} height={1248} onAnimationEnd={() => setPrev(null)} />
      <span className="fit-photo__note">Generated model and photo</span>
    </div>
  );
}
