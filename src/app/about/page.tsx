import PageTransition from "@/components/PageTransition";

export default function About() {
  return (
    <PageTransition>
      <section className="min-h-screen flex items-center justify-center pt-32">
        <h1 className="font-display text-white text-8xl tracking-wide">
          About
        </h1>
      </section>
    </PageTransition>
  );
}