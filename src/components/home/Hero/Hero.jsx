import HeroLeft from "./HeroLeft";
import HeroRight from "./HeroRight";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-[#FFF9FB] pt-36 pb-20">
      {/* Background Blur Circle */}
      <div className="absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-pink-200/30 blur-[120px]" />

      <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-pink-100/40 blur-[150px]" />

      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-8">
        <HeroLeft />

        <HeroRight />
      </div>
    </section>
  );
};

export default Hero;
