import { useMemo, useState } from 'react';
import { business, whatsappLink } from '../../config/business';
import { bookingMessage, isValidPhone, nextOpenDays, slotsFor } from '../../lib/booking';
import Icon from './Icon';

/**
 * Reserva rápida sin cuenta: arma el mensaje y abre WhatsApp con los datos.
 * Los clientes con cuenta reservan desde su panel (/client/book).
 */
export default function BookingForm({ initialService }) {
  // Se omiten los días que ya no tienen horas libres (por ejemplo, hoy por la tarde).
  const days = useMemo(() => {
    const shortest = Math.min(...business.services.map((s) => s.minutes));
    return nextOpenDays(business.hours, 11)
      .filter((d) => slotsFor(d, { hours: business.hours, slotMinutes: business.slotMinutes, duration: shortest }).length > 0)
      .slice(0, 10);
  }, []);
  const [serviceId, setServiceId] = useState(initialService || business.services[0].id);
  const [dayIndex, setDayIndex] = useState(0);
  const [time, setTime] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [barber, setBarber] = useState(business.barbers[0]);
  const [touched, setTouched] = useState(false);

  const service = business.services.find((s) => s.id === serviceId);
  const date = days[dayIndex];
  const slots = useMemo(
    () => (date ? slotsFor(date, { hours: business.hours, slotMinutes: business.slotMinutes, duration: service.minutes }) : []),
    [date, service.minutes],
  );

  const errors = {
    name: name.trim().length < 2 ? 'Escribe tu nombre.' : '',
    phone: !isValidPhone(phone) ? 'Escribe un teléfono de 8 dígitos.' : '',
    time: !slots.includes(time) ? 'Elige una hora.' : '',
  };
  const valid = !errors.name && !errors.phone && !errors.time;

  const submit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;
    window.open(whatsappLink(bookingMessage({ name, phone, service, barber, date, time })), '_blank', 'noopener');
  };

  const formatPhone = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, 8);
    return digits.length > 4 ? `${digits.slice(0, 4)}-${digits.slice(4)}` : digits;
  };

  const dayLabel = (d) => ({
    week: d.toLocaleDateString('es-CR', { weekday: 'short' }).replace('.', ''),
    day: d.getDate(),
    month: d.toLocaleDateString('es-CR', { month: 'short' }).replace('.', ''),
  });

  return (
    <form onSubmit={submit} className="rounded-3xl border border-white/10 bg-gray-850/80 p-6 shadow-2xl shadow-black/40 sm:p-8" noValidate>
      <div className="grid gap-3 sm:grid-cols-3">
        {business.services.map((s) => (
          <button
            type="button"
            key={s.id}
            onClick={() => {
              setServiceId(s.id);
              setTime('');
            }}
            className={`rounded-2xl border p-4 text-left transition ${
              s.id === serviceId ? 'border-accent-400 bg-accent-400/10' : 'border-white/10 hover:border-white/25'
            }`}
          >
            <span className="block text-sm font-semibold text-white">{s.name}</span>
            <span className="mt-1 block text-xs text-gray-400">
              {s.minutes} min · desde ${s.price}
            </span>
          </button>
        ))}
      </div>

      <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-gray-400">Día</p>
      <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
        {days.map((d, i) => {
          const l = dayLabel(d);
          return (
            <button
              type="button"
              key={d.toISOString()}
              onClick={() => {
                setDayIndex(i);
                setTime('');
              }}
              className={`flex min-w-16 flex-col items-center rounded-2xl border px-3 py-2.5 transition ${
                i === dayIndex ? 'border-accent-400 bg-accent-400 text-gray-900' : 'border-white/10 text-gray-300 hover:border-white/25'
              }`}
            >
              <span className="text-[11px] font-medium uppercase">{l.week}</span>
              <span className="text-lg font-bold">{l.day}</span>
              <span className="text-[11px] capitalize opacity-80">{l.month}</span>
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-gray-400">Hora</p>
      {slots.length === 0 ? (
        <p className="mt-2 text-sm text-gray-400">No quedan horas libres este día. Prueba con otro.</p>
      ) : (
        <div className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-6">
          {slots.map((s) => (
            <button
              type="button"
              key={s}
              onClick={() => setTime(s)}
              className={`rounded-xl border py-2 text-sm font-medium tabular-nums transition ${
                s === time ? 'border-accent-400 bg-accent-400/15 text-accent-200' : 'border-white/10 text-gray-300 hover:border-white/25'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      )}
      {touched && errors.time && <p className="mt-2 text-xs text-red-400">{errors.time}</p>}

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-400">Nombre</span>
          <input className="public-field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Tu nombre" />
          {touched && errors.name && <span className="mt-1 block text-xs text-red-400">{errors.name}</span>}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-400">Teléfono</span>
          <input
            className="public-field tabular-nums"
            value={phone}
            onChange={(e) => setPhone(formatPhone(e.target.value))}
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="8888-8888"
          />
          {touched && errors.phone && <span className="mt-1 block text-xs text-red-400">{errors.phone}</span>}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-400">Barbero</span>
          <select className="public-field" value={barber} onChange={(e) => setBarber(e.target.value)}>
            {business.barbers.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
      </div>

      <button type="submit" className="btn-gold mt-8 w-full py-3.5 text-base">
        <Icon name="chat" size={18} /> Confirmar por WhatsApp
      </button>
      <p className="mt-3 text-center text-xs text-gray-500">Te abrimos WhatsApp con tu reserva escrita. Solo tienes que enviarla.</p>
    </form>
  );
}
