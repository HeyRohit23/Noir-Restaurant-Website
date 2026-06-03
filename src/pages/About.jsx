import { motion } from 'framer-motion';
import PageHeader from '../components/PageHeader.jsx';
import Container from '../components/ui/Container.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import CtaBand from '../components/CtaBand.jsx';

const values = [
  { title: 'Craft', text: 'Every plate is composed with intention, technique, and respect for the ingredient.' },
  { title: 'Hospitality', text: 'Warm, attentive service that makes every guest feel like the only one.' },
  { title: 'Sustainability', text: 'Locally sourced, seasonally driven, and mindful of our footprint.' },
];

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title="The Heart Behind Noir"
        subtitle="A decade and a half of devotion to the craft of fine dining."
        image="https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?auto=format&fit=crop&w=1920&q=80"
      />

      {/* Story */}
      <section className="py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <motion.img
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1000&q=80"
            alt="Noir dining experience"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-3xl object-cover"
          />
          <div className="space-y-5">
            <SectionHeading
              align="left"
              eyebrow="Since 2009"
              title="From a Small Kitchen to a City Landmark"
            />
            <p className="leading-relaxed text-muted">
              Noir began with a simple belief: that a meal can be a moment of art. What
              started as an intimate eight-table room has grown into one of the city’s
              most celebrated dining destinations — yet our obsession with detail has
              never wavered.
            </p>
            <p className="leading-relaxed text-muted">
              We source from local growers, change our menu with the seasons, and treat
              every guest as part of the Noir family.
            </p>
          </div>
        </Container>
      </section>

      {/* Chef */}
      <section className="bg-surface py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 space-y-5 lg:order-1">
            <SectionHeading align="left" eyebrow="The Chef" title="Antoine Laurent" />
            <p className="leading-relaxed text-muted">
              Trained in the kitchens of Lyon and Tokyo, Chef Antoine brings a rare blend
              of French precision and Japanese restraint. His tasting menus are a
              narrative — each course a chapter in an evening designed to surprise and
              delight.
            </p>
            <p className="italic text-cream/80">
              “Cooking is generosity made visible. I want every guest to leave feeling
              cared for.”
            </p>
          </div>
          <motion.img
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1000&q=80"
            alt="Chef Antoine Laurent"
            loading="lazy"
            className="order-1 aspect-[4/3] w-full rounded-3xl object-cover lg:order-2"
          />
        </Container>
      </section>

      {/* Values */}
      <section className="py-24">
        <Container>
          <SectionHeading
            eyebrow="What We Stand For"
            title="Our Mission & Values"
            subtitle="The principles that guide every service, every plate, every guest."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl border border-white/10 bg-surface p-8 text-center"
              >
                <p className="mb-3 font-display text-2xl text-gold">0{i + 1}</p>
                <h3 className="mb-2 font-display text-xl text-cream">{v.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{v.text}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
