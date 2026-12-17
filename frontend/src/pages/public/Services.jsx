import { useEffect } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { business } from '../../config/business';
import BookingForm from '../../components/public/BookingForm';
import Icon from '../../components/public/Icon';

export default function Services() {
  const [params] = useSearchParams();
  const { hash } = useLocation();
  const initial = business.services.some((s) => s.id === params.get('servicio')) ? params.get('servicio') : undefined;

  useEffect(() => {
    if (hash === '#reservar') {
      setTimeout(() => document.getElementById('reservar')?.scrollIntoView({ behavior: 'smooth' }), 50);
    }
  }, [hash]);

  return (
    <>
      <section className="pt-32 pb-12">
        <div className="mx-auto max-w-6xl px-5 text-center">
          <p className="eyebrow">Servicios</p>
          <h1 className="section-title sm:text-5xl">Calidad en cada corte</h1>
          <p className="mx-auto mt-4 max-w-xl text-gray-400">Precios de referencia; el final depende del largo y del estilo.</p>
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-5 px-5 md:grid-cols-3">
          {business.services.map((s) => (
            <article key={s.id} className="rounded-3xl border border-white/10 bg-gray-850 p-7">
              <div className="flex items-start justify-between">
                <h2 className="text-xl font-semibold text-white">{s.name}</h2>
                <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-gray-300">{s.minutes} min</span>
              </div>
              <p className="mt-2 text-sm text-gray-400">{s.description}</p>
              <p className="mt-5">
                <span className="text-xs text-gray-500">desde</span>
                <span className="ml-1 font-display text-4xl font-bold text-white">${s.price}</span>
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-white/5 pt-6 text-sm text-gray-300">
                {s.includes.map((x) => (
                  <li key={x} className="flex items-center gap-2.5">
                    <Icon name="check" size={16} className="text-accent-300" /> {x}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="reservar" className="scroll-mt-20 border-t border-white/5 bg-gray-850/50 py-20">
        <div className="mx-auto max-w-4xl px-5">
          <div className="mb-8 text-center">
            <p className="eyebrow">Reserva</p>
            <h2 className="section-title">Aparta tu espacio</h2>
          </div>
          <BookingForm key={initial} initialService={initial} />
        </div>
      </section>
    </>
  );
}
