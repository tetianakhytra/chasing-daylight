import Button from '@/components/Button';

export default function Home() {
  return (
    <>
      <section style={{ padding: '96px' }}>
        <h1>Headline from Figma</h1>
        <p className="lead">Lead text from Figma.</p>
        <Button href="/book-a-demo">Book a demo</Button>
      </section>
      <section id="how-it-works" style={{ padding: '96px' }}>
        <h2>How it works</h2>
      </section>
    </>
  );
}