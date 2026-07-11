import { Users, ShieldAlert, Lock } from "lucide-react";

import woman from "../../../assets/images/women-Photoroom.png";

const HeroRight = () => {
  return (
    <div className="relative flex w-1/2 items-center justify-center">

      {/* Background Glow */}
      <div className="absolute h-[520px] w-[520px] rounded-full bg-pink-100 blur-3xl opacity-60" />

      {/* Woman */}
      <img
        src={woman}
        alt="Woman"
        className="relative right-16 z-10 w-[560px]"
      />


      {/* Floating Cards */}

      <div className="absolute right-[-45px] top-12 z-30">
        <FloatingCard
          icon={<Users size={28} />}
          title="Community"
        />
      </div>

      <div className="absolute right-[-25px] top-60 z-30">
        <FloatingCard
          icon={<ShieldAlert size={28} />}
          title="Smart SOS"
        />
      </div>

      <div className="absolute bottom-8 right-[-40px] z-30">
        <FloatingCard
          icon={<Lock size={28} />}
          title="Evidence"
        />
      </div>

    </div>
  );
};

const FloatingCard = ({ icon, title }) => {
  return (
    <div className="flex h-28 w-40 flex-col items-center justify-center rounded-3xl bg-white shadow-xl">

      <div className="mb-3 rounded-full bg-pink-100 p-3 text-pink-500">
        {icon}
      </div>

      <p className="font-semibold">
        {title}
      </p>

    </div>
  );
};

export default HeroRight;