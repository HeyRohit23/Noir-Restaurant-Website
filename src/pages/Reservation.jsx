import { Clock, Phone, Users } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import Container from '../components/ui/Container.jsx';
import ReservationForm from '../components/ReservationForm.jsx';

const info = [
  { Icon: Clock, title: 'Opening Hours', lines: ['Mon–Thu: 5pm – 11pm', 'Fri–Sun: 12pm – 12am'] },
  { Icon: Phone, title: 'Call to Book', lines: ['+1 (212) 555-0100', 'hello@noir.dining'] },
  { Icon: Users, title: 'Large Parties', lines: ['Groups of 9+?', 'Email our events team.'] },
];

export default function Reservation() {
  return (
    <>
      <PageHeader
        eyebrow="Book Your Table"
        title="Reservations"
        subtitle="Reserve your evening at Noir. We can’t wait to host you."
        image="https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1920&q=80"
      />

      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          {/* Info */}
          <div className="space-y-6">
            <h2 className="font-display text-2xl text-cream">Plan Your Visit</h2>
            <p className="leading-relaxed text-muted">
              Tables can be booked up to 60 days in advance. For same-day requests,
              please call us directly and we’ll do our best to accommodate you.
            </p>
            <div className="space-y-5">
              {info.map(({ Icon, title, lines }) => (
                <div key={title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/30 text-gold">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3 className="font-medium text-cream">{title}</h3>
                    {lines.map((l) => (
                      <p key={l} className="text-sm text-muted">
                        {l}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <ReservationForm />
        </Container>
      </section>
    </>
  );
}
