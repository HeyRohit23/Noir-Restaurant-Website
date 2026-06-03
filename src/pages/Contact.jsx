import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { contactService } from '../services/contactService.js';
import PageHeader from '../components/PageHeader.jsx';
import Container from '../components/ui/Container.jsx';
import Field from '../components/ui/Input.jsx';
import Button from '../components/ui/Button.jsx';

const details = [
  { Icon: MapPin, title: 'Address', text: '12 Lumière Avenue, Downtown, NY 10013' },
  { Icon: Phone, title: 'Phone', text: '+1 (212) 555-0100' },
  { Icon: Mail, title: 'Email', text: 'hello@noir.dining' },
  { Icon: Clock, title: 'Hours', text: 'Mon–Sun · 12pm – 12am' },
];

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await contactService.send(data);
      toast.success('Message sent — we’ll be in touch soon!');
      reset();
    } catch (err) {
      toast.error(err.message || 'Could not send your message.');
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact Us"
        subtitle="Questions, feedback or special requests — we’d love to hear from you."
        image="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80"
      />

      <section className="py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          {/* Details + map */}
          <div className="space-y-8">
            <div className="grid gap-5 sm:grid-cols-2">
              {details.map(({ Icon, title, text }) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-surface p-6">
                  <Icon className="mb-3 text-gold" size={22} />
                  <h3 className="font-medium text-cream">{title}</h3>
                  <p className="text-sm text-muted">{text}</p>
                </div>
              ))}
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10">
              <iframe
                title="Noir location map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-74.012%2C40.708%2C-73.998%2C40.718&layer=mapnik"
                className="h-72 w-full grayscale"
                loading="lazy"
              />
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid gap-5 rounded-2xl border border-white/10 bg-surface p-6 sm:p-8"
            noValidate
          >
            <Field
              id="name"
              label="Name"
              placeholder="Your name"
              error={errors.name && 'Please enter your name'}
              {...register('name', { required: true })}
            />
            <Field
              id="email"
              type="email"
              label="Email"
              placeholder="you@email.com"
              error={errors.email && 'Enter a valid email'}
              {...register('email', { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ })}
            />
            <Field
              id="subject"
              label="Subject"
              placeholder="How can we help?"
              error={errors.subject && 'Please add a subject'}
              {...register('subject', { required: true })}
            />
            <Field
              id="message"
              as="textarea"
              label="Message"
              placeholder="Your message…"
              error={errors.message && 'Please write a message'}
              {...register('message', { required: true, minLength: 10 })}
            />
            <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Sending…' : 'Send Message'}
            </Button>
          </form>
        </Container>
      </section>
    </>
  );
}
