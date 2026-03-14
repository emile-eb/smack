import { valueProps } from "../lib/constants";

export default function ValueStrip() {
  return (
    <section className="bg-brand-black text-brand-white">
      <div className="container py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-3">
          {valueProps.map((item) => (
            <div key={item.title} className="flex flex-col gap-4">
              <div className="h-10 w-10 rounded-full border border-brand-red" />
              <h3 className="text-lg font-black uppercase tracking-[0.2em]">
                {item.title}
              </h3>
              <p className="text-sm uppercase tracking-[0.12em] text-brand-white/70">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
