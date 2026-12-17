import { business, whatsappLink } from '../../config/business';
import Icon from '../../components/public/Icon';

export default function Contact() {
  const items = [
    { icon: 'pin', title: 'Dirección', text: business.city },
    { icon: 'phone', title: 'Teléfono y WhatsApp', text: business.phoneLabel, href: whatsappLink('Hola, tengo una consulta.') },
    ...business.hours.map((h) => ({ icon: 'clock', title: 'Horario', text: `${h.label}, ${h.open} a ${h.close}` })),
  ];

  return (
    <section className="pt-32 pb-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="text-center">
          <p className="eyebrow">Contacto</p>
          <h1 className="section-title sm:text-5xl">Te esperamos</h1>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            {items.map((it) => {
              const body = (
                <>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent-400/10 text-accent-300">
                    <Icon name={it.icon} size={22} />
                  </span>
                  <span>
                    <span className="block text-sm text-gray-400">{it.title}</span>
                    <span className="mt-0.5 block font-semibold text-white">{it.text}</span>
                  </span>
                </>
              );
              return it.href ? (
                <a key={it.title} href={it.href} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-3xl border border-white/10 bg-gray-850 p-5 transition hover:border-accent-400/40">
                  {body}
                </a>
              ) : (
                <div key={it.title} className="flex items-center gap-4 rounded-3xl border border-white/10 bg-gray-850 p-5">
                  {body}
                </div>
              );
            })}
            <a href={whatsappLink('Hola, quiero reservar una cita.')} target="_blank" rel="noreferrer" className="btn-gold w-full py-3.5 text-base">
              <Icon name="chat" size={18} /> Escribir por WhatsApp
            </a>
          </div>
          <iframe
            title={`Mapa de ${business.name}`}
            src={business.mapsEmbed}
            className="min-h-[22rem] w-full rounded-3xl border border-white/10 grayscale-[30%]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
