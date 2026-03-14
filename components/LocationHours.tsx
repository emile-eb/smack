import Button from "./Button";
import SectionHeader from "./SectionHeader";
import { hours, locationInfo } from "../lib/constants";

export default function LocationHours() {
  return (
    <section className="section bg-brand-light" id="location">
      <div className="container">
        <SectionHeader title="FIND YOUR SMACK" align="left" />
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div className="relative h-[360px] overflow-hidden rounded-3xl md:h-[420px]">
            <iframe
              title="Smack Burger map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3025.5663303490155!2d-73.96906302348327!3d40.683523339357706!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25b75ba75e13b%3A0xd43f63fec825e457!2sSmack%20Burger!5e0!3m2!1sen!2sus!4v1771596989895!5m2!1sen!2sus"
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="flex flex-col gap-6">
            <div>
              <h3 className="text-lg font-black uppercase tracking-[0.2em]">Location</h3>
              <p className="mt-2 text-sm uppercase tracking-[0.12em] text-brand-black/70">
                {locationInfo.address}
              </p>
              <p className="mt-2 text-sm uppercase tracking-[0.12em] text-brand-black/70">
                {locationInfo.phone}
              </p>
              <p className="text-sm uppercase tracking-[0.12em] text-brand-black/70">
                {locationInfo.email}
              </p>
            </div>
            <div id="hours">
              <h3 className="text-lg font-black uppercase tracking-[0.2em]">Hours</h3>
              <div className="mt-4 flex flex-col gap-2">
                {hours.map((item) => (
                  <div key={item.day} className="flex justify-between text-sm uppercase tracking-[0.12em] text-brand-black/70">
                    <span>{item.day}</span>
                    <span>{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary" asChild href="#">
                GET DIRECTIONS
              </Button>
              <Button variant="secondary" asChild href="#">
                CALL STORE
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
