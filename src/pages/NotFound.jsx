import Container from '../components/ui/Container.jsx';
import Button from '../components/ui/Button.jsx';

export default function NotFound() {
  return (
    <section className="flex min-h-screen items-center justify-center">
      <Container className="flex flex-col items-center gap-6 text-center">
        <p className="font-display text-7xl font-bold text-gradient-gold sm:text-9xl">404</p>
        <h1 className="font-display text-3xl text-cream">Page Not Found</h1>
        <p className="max-w-md text-muted">
          The page you’re looking for has slipped off the menu. Let’s get you back to
          something delicious.
        </p>
        <Button to="/">Back to Home</Button>
      </Container>
    </section>
  );
}
