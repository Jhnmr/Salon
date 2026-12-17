import { describe, expect, it } from 'vitest';
import { bookingMessage, isValidPhone, nextOpenDays, slotsFor } from './booking';

const hours = [{ days: [0, 1, 2, 3, 4], open: '08:30', close: '17:30' }];

describe('horarios para reservar', () => {
  it('reparte el día según la duración del servicio', () => {
    const monday = new Date(2026, 11, 14);
    const slots = slotsFor(monday, { hours, slotMinutes: 45, duration: 45, now: new Date(2026, 11, 1) });
    expect(slots[0]).toBe('08:30');
    expect(slots.at(-1)).toBe('16:45');
    expect(slots).toHaveLength(12);
  });

  it('no ofrece horas que terminan después del cierre', () => {
    const monday = new Date(2026, 11, 14);
    const slots = slotsFor(monday, { hours, slotMinutes: 45, duration: 75, now: new Date(2026, 11, 1) });
    expect(slots.at(-1)).toBe('16:00');
  });

  it('está cerrado viernes y sábado', () => {
    const friday = new Date(2026, 11, 18);
    expect(slotsFor(friday, { hours, slotMinutes: 45, duration: 45 })).toEqual([]);
  });

  it('hoy descarta las horas que ya pasaron', () => {
    const now = new Date(2026, 11, 14, 15, 0);
    expect(slotsFor(now, { hours, slotMinutes: 45, duration: 45, now })).toEqual(['16:00', '16:45']);
  });

  it('lista solo los días que abre', () => {
    const days = nextOpenDays(hours, 5, new Date(2026, 11, 17)); // jueves
    expect(days.map((d) => d.getDay())).toEqual([4, 0, 1, 2, 3]);
  });
});

describe('datos de contacto', () => {
  it('valida teléfonos de 8 dígitos', () => {
    expect(isValidPhone('7046-9306')).toBe(true);
    expect(isValidPhone('70469306')).toBe(true);
    expect(isValidPhone('7046')).toBe(false);
  });

  it('arma el mensaje de WhatsApp', () => {
    const msg = bookingMessage({
      name: ' Ana ',
      phone: '8888-0000',
      service: { name: 'Corte clásico', minutes: 45, price: 20 },
      barber: 'Daniel',
      date: new Date(2026, 11, 14),
      time: '09:15',
    });
    expect(msg).toContain('Hola, soy Ana.');
    expect(msg).toContain('Corte clásico (45 min, desde $20)');
    expect(msg).toContain('Hora: 09:15');
  });
});
