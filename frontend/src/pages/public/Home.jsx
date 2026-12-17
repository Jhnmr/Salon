import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { asset, business } from '../../config/business';
import Icon from '../../components/public/Icon';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: 'easeOut' },
};

const reasonIcons = ['award', 'star', 'timer'];

export default function Home() {
  const hero = [business.gallery[0], business.gallery[6], business.gallery[13]];
  const strip = business.gallery.slice(1, 9);
  const hours = business.hours[0];

  return (
    <>
      {/* Portada */}
      <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36">
        <div className="pointer-events-none absolute -top-32 right-0 h-[32rem] w-[32rem] rounded-full bg-accent-500/10 blur-3xl" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="eyebrow">{business.city}</p>
            <h1 className="mt-4 font-display text-5xl font-bold leading-[1.05] text-white sm:text-6xl">
              Tu mejor corte,
              <br />
              <span className="bg-gradient-to-r from-accent-200 to-accent-500 bg-clip-text text-transparent">sin esperar.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-gray-300">
              {business.tagline}. Elige el servicio, el día y la hora, y confirma tu cita en un minuto.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/servicios#reservar" className="btn-gold px-6 py-3.5 text-base">
                <Icon name="calendar" size={18} /> Reservar cita
              </Link>
              <Link to="/galeria" className="btn-line px-6 py-3.5 text-base">
                Ver estilos <Icon name="arrow" size={18} />
              </Link>
            </div>
            <dl className="mt-10 flex flex-wrap gap-8 text-sm">
              <div>
                <dt className="text-gray-500">Horario</dt>
                <dd className="mt-1 font-semibold text-white">
                  {hours.label}, {hours.open}–{hours.close}
                </dd>
              </div>
              <div>
                <dt className="text-gray-500">Desde</dt>
                <dd className="mt-1 font-semibold text-white">${Math.min(...business.services.map((s) => s.price))}</dd>
              </div>
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="grid grid-cols-2 gap-4"
          >
            <img src={asset(hero[0])} alt="Corte degradado" className="row-span-2 h-full w-full rounded-3xl object-cover shadow-2xl shadow-black/50" />
            <img src={asset(hero[1])} alt="Corte con textura" className="aspect-[4/5] w-full rounded-3xl object-cover" />
            <img src={asset(hero[2])} alt="Barba perfilada" className="aspect-[4/5] w-full rounded-3xl object-cover" />
          </motion.div>
        </div>
      </section>

      {/* Servicios */}
      <section className="border-t border-white/5 bg-gray-850 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <motion.div {...fadeUp} className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Servicios</p>
              <h2 className="section-title">Lo que hacemos mejor</h2>
            </div>
            <Link to="/servicios" className="text-sm font-semibold text-accent-300 hover:text-accent-200">
              Ver detalles →
            </Link>
          </motion.div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {business.services.map((s, i) => (
              <motion.article
                key={s.id}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.1 }}
                className={`relative flex flex-col rounded-3xl border p-7 ${
                  s.featured ? 'border-accent-400/50 bg-gradient-to-b from-accent-400/10 to-transparent' : 'border-white/10 bg-gray-800/50'
                }`}
              >
                {s.featured && (
                  <span className="absolute -top-3 left-7 rounded-full bg-accent-400 px-3 py-1 text-xs font-bold text-gray-900">Más pedido</span>
                )}
                <Icon name="scissors" size={26} className="text-accent-300" />
                <h3 className="mt-5 text-xl font-semibold text-white">{s.name}</h3>
                <p className="mt-2 flex-1 text-sm text-gray-400">{s.description}</p>
                <div className="mt-6 flex items-end justify-between">
                  <p>
                    <span className="text-xs text-gray-500">desde</span>
                    <span className="ml-1 font-display text-3xl font-bold text-white">${s.price}</span>
                  </p>
                  <span className="text-sm text-gray-400">{s.minutes} min</span>
                </div>
                <Link to={`/servicios?servicio=${s.id}#reservar`} className={`${s.featured ? 'btn-gold' : 'btn-line'} mt-6`}>
                  Reservar
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Galería */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-5">
          <motion.div {...fadeUp} className="text-center">
            <p className="eyebrow">Galería</p>
            <h2 className="section-title">Estilos para inspirarte</h2>
            <p className="mx-auto mt-3 max-w-lg text-gray-400">Elige uno como referencia y te lo dejamos igual.</p>
          </motion.div>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {strip.map((src, i) => (
              <motion.div key={src} {...fadeUp} transition={{ ...fadeUp.transition, delay: (i % 4) * 0.08 }} className="group overflow-hidden rounded-2xl">
                <img src={asset(src)} alt={`Estilo ${i + 2}`} loading="lazy" className="aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-105" />
              </motion.div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/galeria" className="btn-line">
              Ver los {business.gallery.length} estilos
            </Link>
          </div>
        </div>
      </section>

      {/* Por qué */}
      <section className="border-y border-white/5 bg-gray-850 py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-3">
          {business.reasons.map((r, i) => (
            <motion.div key={r.title} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.1 }} className="flex gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent-400/10 text-accent-300">
                <Icon name={reasonIcons[i % reasonIcons.length]} size={22} />
              </span>
              <div>
                <h3 className="text-base font-semibold text-white">{r.title}</h3>
                <p className="mt-1 text-sm text-gray-400">{r.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Llamado final */}
      <section className="py-20">
        <motion.div
          {...fadeUp}
          className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-accent-400/30 bg-gradient-to-br from-accent-400/20 via-gray-850 to-gray-900 px-6 py-14 text-center sm:px-12"
        >
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">¿Listo para tu próximo corte?</h2>
          <p className="mx-auto mt-3 max-w-md text-gray-300">Reserva en un minuto y llega directo a la silla.</p>
          <Link to="/servicios#reservar" className="btn-gold mt-8 px-8 py-3.5 text-base">
            Reservar ahora
          </Link>
        </motion.div>
      </section>
    </>
  );
}
