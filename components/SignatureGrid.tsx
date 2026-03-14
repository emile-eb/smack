import Image from "next/image";
import Button from "./Button";
import SectionHeader from "./SectionHeader";
import { signatureItems } from "../lib/constants";

export default function SignatureGrid() {
  return (
    <section className="section" id="menu">
      <div className="container">
        <SectionHeader title="OUR SIGNATURE SMACKS" />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {signatureItems.map((item) => (
            <article
              key={item.name}
              className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-hover"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6">
                <div>
                  <h3 className="text-lg font-black uppercase tracking-[0.15em]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm uppercase tracking-[0.1em] text-brand-black/60">
                    {item.description}
                  </p>
                </div>
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-base font-bold tracking-[0.2em] text-brand-red">
                    {item.price}
                  </span>
                  <Button variant="primary" className="h-10 px-4 text-[10px]">
                    ORDER
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
