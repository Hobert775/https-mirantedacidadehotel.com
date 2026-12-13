import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useHotel } from './hotel-context';

type CinematicMediaProps = {
  src: string;
  poster: string;
  alt: string;
  eager?: boolean;
};

export function CinematicMedia({ src, poster, alt, eager = false }: CinematicMediaProps) {
  const { t } = useHotel();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.pause();
      setPlaying(false);
      return;
    }
    video.play().catch(() => setPlaying(false));
  }, [src]);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  return <>
    {src ? <video
      ref={videoRef}
      className="cinematic-media"
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay
      preload={eager ? 'auto' : 'metadata'}
      aria-hidden="true"
      tabIndex={-1}
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
    /> : <img className="cinematic-media" src={poster} alt={alt} width={1792} height={1008} fetchPriority={eager ? 'high' : 'auto'} />}
    {src && <button type="button" className="film-control" onClick={togglePlayback} aria-label={playing ? t('Pause background film', 'Pausar o vídeo de fundo') : t('Play background film', 'Reproduzir o vídeo de fundo')}>
      {playing ? <Pause size={13} fill="currentColor" /> : <Play size={13} fill="currentColor" />}
      <span>{playing ? t('Pause film', 'Pausar') : t('Play film', 'Reproduzir')}</span>
    </button>}
  </>;
}
