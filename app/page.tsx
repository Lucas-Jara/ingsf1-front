import { Navbar } from "./_components/Navbar";
import { HeroSlider } from "./_components/HeroSlider";
// import { AnimatedStats } from "./_components/AnimatedStats";
// import { TrainersCarousel } from "./_components/TrainersCarousel";
// import { ClassesCarrousel } from "./_components/ClassesCarrousel";
// import { MembershipPlans } from "./_components/MembershipPlans";
// import { Footer } from "./_components/Footer";

export default function Home() {
  return (
    <div className="min-h-[150vh] flex flex-col selection:text-white selection:bg-[hsl(var(--gym-primary-dark))]">
      <Navbar />
      <HeroSlider />
      {/* <AnimatedStats /> */}
      {/* <TrainersCarousel /> */}
      {/* <ClassesCarrousel /> */}
      {/* <MembershipPlans /> */}
      {/* <Footer /> */}
    </div>
  );
}
