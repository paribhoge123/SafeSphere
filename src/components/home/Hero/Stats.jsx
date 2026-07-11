import {
  Users,
  FileText,
  ShieldCheck,
  Clock3,
} from "lucide-react";

const stats = [
  {
    icon: Users,
    number: "10K+",
    label: "Community Members",
  },
  {
    icon: FileText,
    number: "1.2K+",
    label: "Safety Reports",
  },
  {
    icon: ShieldCheck,
    number: "500+",
    label: "Verified Alerts",
  },
  {
    icon: Clock3,
    number: "24/7",
    label: "Support",
  },
];

const Stats = () => {
  return (
    <div className="mt-16 grid grid-cols-4 gap-10">

      {stats.map((item, index) => {
        const Icon = item.icon;

        return (
          <div key={index}>

            <Icon
              className="mb-2 text-pink-500"
              size={28}
            />

            <h3 className="text-2xl font-bold">
              {item.number}
            </h3>

            <p className="text-sm text-gray-500">
              {item.label}
            </p>

          </div>
        );
      })}
    </div>
  );
};

export default Stats;