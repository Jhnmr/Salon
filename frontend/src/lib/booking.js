/**
 * Cálculo de horarios disponibles para reservar, a partir del horario del negocio.
 * Funciones puras: se prueban en booking.test.js.
 */

const toMinutes = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

const pad = (n) => String(n).padStart(2, '0');
export const toHHMM = (minutes) => `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;

/** Horario del día de la semana (0 = domingo) o null si está cerrado. */
export function hoursFor(day, hours) {
  return hours.find((h) => h.days.includes(day)) || null;
}

/**
 * Horas de inicio posibles para un servicio de `duration` minutos en la fecha `date`.
 * Si la fecha es hoy, descarta las horas que ya pasaron (con `now`).
 */
export function slotsFor(date, { hours, slotMinutes, duration, now = new Date() }) {
  const schedule = hoursFor(date.getDay(), hours);
  if (!schedule) return [];
  const open = toMinutes(schedule.open);
  const close = toMinutes(schedule.close);
  const sameDay = date.toDateString() === now.toDateString();
  const earliest = sameDay ? now.getHours() * 60 + now.getMinutes() + 30 : 0;

  const slots = [];
  for (let start = open; start + duration <= close; start += slotMinutes) {
    if (start >= earliest) slots.push(toHHMM(start));
  }
  return slots;
}

/** Próximos `count` días en que el negocio abre, empezando hoy. */
export function nextOpenDays(hours, count = 14, now = new Date()) {
  const days = [];
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  for (let i = 0; days.length < count && i < 60; i++) {
    if (hoursFor(cursor.getDay(), hours)) days.push(new Date(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

/** Valida un teléfono de 8 dígitos (Costa Rica) con o sin guion. */
export const isValidPhone = (phone) => /^\d{4}-?\d{4}$/.test(phone.trim());

/** Mensaje de WhatsApp con los datos de la reserva. */
export function bookingMessage({ name, phone, service, barber, date, time }) {
  const day = date.toLocaleDateString('es-CR', { weekday: 'long', day: 'numeric', month: 'long' });
  return [
    `Hola, soy ${name.trim()}. Quiero reservar una cita:`,
    `• Servicio: ${service.name} (${service.minutes} min, desde $${service.price})`,
    `• Barbero: ${barber}`,
    `• Día: ${day}`,
    `• Hora: ${time}`,
    `• Mi teléfono: ${phone.trim()}`,
  ].join('\n');
}
