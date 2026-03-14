import HeroSlideshow from "../components/HeroSlideshow";
import ValueStrip from "../components/ValueStrip";
import SignatureGrid from "../components/SignatureGrid";
import ExperienceSplit from "../components/ExperienceSplit";
import MenuPreview from "../components/MenuPreview";
import Reviews from "../components/Reviews";
import LocationHours from "../components/LocationHours";
import FinalCTA from "../components/FinalCTA";
import CheckerStrip from "../components/CheckerStrip";

export default function HomePage() {
  return (
    <div>
      <HeroSlideshow />
      <CheckerStrip />
      <ValueStrip />
      <SignatureGrid />
      <CheckerStrip />
      <ExperienceSplit />
      <CheckerStrip />
      <MenuPreview />
      <Reviews />
      <LocationHours />
      <FinalCTA />
    </div>
  );
}
