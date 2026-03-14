import SectionHeader from "./SectionHeader";
import { reviews } from "../lib/constants";

export default function Reviews() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeader title="BROOKLYN APPROVED." />
        <div className="grid gap-8 md:grid-cols-3">
          {reviews.map((review) => (
            <article
              key={review.name}
              className="flex h-full flex-col gap-4 rounded-2xl bg-brand-light p-8"
            >
              <div className="flex gap-1">
                {Array.from({ length: review.rating }).map((_, index) => (
                  <span key={index} className="text-brand-red">*</span>
                ))}
              </div>
              <p className="text-sm uppercase tracking-[0.12em] text-brand-black/70">
                "{review.quote}"
              </p>
              <span className="mt-auto text-xs font-bold uppercase tracking-[0.25em]">
                {review.name}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
