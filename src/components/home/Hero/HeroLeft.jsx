import Stats from "./Stats";

const HeroLeft = () => {
  return (
    <div className="max-w-xl">
      {/* Small Heading */}

      <p className="mb-6 text-lg font-semibold text-pink-500">
        Because every woman deserves to feel safe
      </p>

      {/* Main Heading */}

      <h1 className="leading-tight font-bold">
        <span className="block text-6xl text-[#181818]">Be Safe.</span>

        <span className="block text-6xl text-pink-500">Be Fearless.</span>

        <span className="block text-6xl text-pink-500">Be You.</span>
      </h1>

      {/* Description */}

      <p className="mt-8 text-lg leading-9 text-gray-600">
        SafeSphere empowers women with community-driven safety alerts, emergency
        SOS, and secure evidence storage—all in one trusted platform.
      </p>

      {/* Buttons */}

      <div className="mt-10 flex gap-5">
        <button className="rounded-2xl bg-pink-500 px-8 py-4 text-lg font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-pink-600">
          Get Started
        </button>

        <button className="rounded-2xl border border-pink-300 bg-white px-8 py-4 text-lg font-semibold text-pink-500 transition hover:bg-pink-50">
          Learn More
        </button>
      </div>

      <Stats />
    </div>
  );
};

export default HeroLeft;
