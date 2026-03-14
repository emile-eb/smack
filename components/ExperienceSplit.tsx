import Image from "next/image";
import Button from "./Button";

export default function ExperienceSplit() {
  return (
    <section className="section">
      <div className="container grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="relative h-[420px] overflow-hidden rounded-3xl lg:h-[520px]">
          <Image
            src="/assets/burger%20prep.png"
            alt="Burger prep"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-red px-4 py-2 text-xs font-bold uppercase tracking-[0.3em] text-brand-red">
            The Smack Experience
          </span>
          <h2 className="text-3xl font-black uppercase tracking-tight md:text-4xl">
            NO GIMMICKS. JUST GOOD BURGERS.
          </h2>
          <div className="h-0.5 w-16 bg-brand-red" />
          <p className="text-sm uppercase tracking-[0.12em] text-brand-black/70">
            Born in Brooklyn, Smack Burger is a no-nonsense counter serving crisp-edged smash
            patties, house sauces, and fresh-cut fries. We keep it tight, fast, and built for
            everyday cravings.
          </p>
          <Button variant="primary" asChild href="#order" className="w-fit">
            OUR STORY
          </Button>
        </div>
      </div>
    </section>
  );
}
