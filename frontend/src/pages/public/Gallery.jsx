import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { asset, business } from '../../config/business';
import Icon from '../../components/public/Icon';

export default function Gallery() {
  const [open, setOpen] = useState(null);
  const total = business.gallery.length;
  const move = useCallback((step) => setOpen((i) => (i === null ? i : (i + step + total) % total)), [total]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') move(1);
      if (e.key === 'ArrowLeft') move(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, move]);

  return (
    <section className="pt-32 pb-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="text-center">
          <p className="eyebrow">Galería</p>
          <h1 className="section-title sm:text-5xl">Encuentra tu estilo</h1>
          <p className="mx-auto mt-4 max-w-lg text-gray-400">Toca una foto para verla en grande y reservar con ese estilo como referencia.</p>
        </div>

        <div className="mt-12 columns-2 gap-4 sm:columns-3 lg:columns-4">
          {business.gallery.map((src, i) => (
            <button key={src} onClick={() => setOpen(i)} className="group mb-4 block w-full overflow-hidden rounded-2xl">
              <img src={asset(src)} alt={`Estilo ${i + 1}`} loading="lazy" className="w-full transition duration-500 group-hover:scale-105" />
            </button>
          ))}
        </div>
      </div>

      {open !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
          <button className="absolute right-5 top-5 rounded-full bg-white/10 p-2 text-white" aria-label="Cerrar">
            <Icon name="x" size={22} />
          </button>
          <button
            className="absolute left-3 rounded-full bg-white/10 p-3 text-white sm:left-8"
            onClick={(e) => (e.stopPropagation(), move(-1))}
            aria-label="Anterior"
          >
            <Icon name="arrow" size={20} className="rotate-180" />
          </button>
          <figure className="flex max-h-full flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img src={asset(business.gallery[open])} alt={`Estilo ${open + 1}`} className="max-h-[75vh] rounded-2xl object-contain" />
            <figcaption className="mt-4 flex items-center gap-4 text-sm text-gray-300">
              Estilo {open + 1} de {total}
              <Link to="/servicios?servicio=corte#reservar" className="btn-gold">
                Quiero este estilo
              </Link>
            </figcaption>
          </figure>
          <button
            className="absolute right-3 rounded-full bg-white/10 p-3 text-white sm:right-8"
            onClick={(e) => (e.stopPropagation(), move(1))}
            aria-label="Siguiente"
          >
            <Icon name="arrow" size={20} />
          </button>
        </div>
      )}
    </section>
  );
}
