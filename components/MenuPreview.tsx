import Button from "./Button";
import SectionHeader from "./SectionHeader";
import { menuPreview } from "../lib/constants";

const categories = [
  { key: "burgers", title: "BURGERS" },
  { key: "sides", title: "SIDES" },
  { key: "drinks", title: "DRINKS" }
] as const;

export default function MenuPreview() {
  return (
    <section className="section bg-brand-black text-brand-white" id="order">
      <div className="container">
        <SectionHeader title="MENU PREVIEW" tone="light" />
        <div className="grid gap-10 lg:grid-cols-3">
          {categories.map((category) => (
            <div key={category.key} className="flex flex-col gap-4">
              <h3 className="text-sm font-bold uppercase tracking-[0.4em] text-brand-red">
                {category.title}
              </h3>
              <div className="flex flex-col gap-3">
                {menuPreview[category.key].map((item) => (
                  <div key={item.name} className="flex items-center justify-between gap-4">
                    <span className="text-xs font-bold uppercase tracking-[0.2em]">
                      {item.name}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-white/70">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
              <div className="h-px w-full bg-brand-white/15" />
            </div>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <Button variant="secondaryInvert" asChild href="#menu">
            FULL MENU
          </Button>
        </div>
      </div>
    </section>
  );
}
