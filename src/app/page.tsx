import PageTransition from "@/components/PageTransition";

export default function Home() {
  return (
    <PageTransition>
      <section className="min-h-screen flex flex-col items-center justify-center gap-4 p-8 pt-32">
        <h1 className="font-display text-accent text-8xl tracking-wide text-center">
          Better Call Mohamed.
        </h1>
        <p className="font-body text-white/50 text-2xl tracking-widest uppercase">
          Full Stack Developer · MERN Specialist
        </p>
      </section>
    </PageTransition>
  );
}