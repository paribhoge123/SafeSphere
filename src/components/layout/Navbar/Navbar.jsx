import { ShieldCheck } from "lucide-react";

const Navbar = () => {
  return (
    <header className="fixed top-5 left-0 w-full z-50 px-6">
      <div className="mx-auto flex max-w-[1450px] items-center justify-between rounded-3xl border border-pink-100 bg-white/95 px-8 py-4 shadow-[0_10px_35px_rgba(0,0,0,0.08)] backdrop-blur-md">
        {/* Logo */}

        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-500 text-white">
            <ShieldCheck size={24} />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-black">SafeSphere</h1>

            <p className="text-sm text-gray-500">Your Safety. Our Priority.</p>
          </div>
        </div>

        {/* Navigation */}

        <nav>
          <ul className="flex items-center gap-12 text-[17px] font-medium">
            <li className="cursor-pointer text-pink-500">Home</li>

            <li className="cursor-pointer hover:text-pink-500 transition">
              Features
            </li>

            <li className="cursor-pointer hover:text-pink-500 transition">
              Community
            </li>

            <li className="cursor-pointer hover:text-pink-500 transition">
              How It Works
            </li>

            <li className="cursor-pointer hover:text-pink-500 transition">
              About Us
            </li>

            <li className="cursor-pointer hover:text-pink-500 transition">
              Contact
            </li>
          </ul>
        </nav>

        {/* Buttons */}

        <div className="flex items-center gap-5">
          <button className="rounded-2xl border border-pink-300 px-8 py-3 font-semibold text-pink-500 transition hover:bg-pink-50">
            Login
          </button>

          <button className="rounded-2xl bg-gradient-to-r from-pink-500 to-pink-600 px-8 py-3 font-semibold text-white shadow-lg transition hover:scale-105">
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
