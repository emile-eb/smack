import Button from "./Button";

export default function FinalCTA() {
  return (
    <section className="section bg-brand-black text-brand-white">
      <div className="container flex flex-col items-center gap-6 text-center">
        <h2 className="text-3xl font-black uppercase tracking-tight md:text-5xl">
          READY TO GET SMACKED?
        </h2>
        <Button variant="primaryRed" asChild href="#order" className="h-14 px-10 text-sm">
          ORDER NOW
        </Button>
      </div>
    </section>
  );
}
