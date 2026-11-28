import type { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
  iconColor: string;
}

function MetricCard({
  title,
  value,
  description,
  icon: Icon,
  iconColor,
}: MetricCardProps) {
  return (
    <div className="rounded-xl border border-white/5 bg-[#151821] p-5 transition-colors hover:border-white/10">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-400">{title}</p>

        <Icon size={19} className={iconColor} />
      </div>

      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white">
        {value}
      </h2>

      <p className="mt-2 text-xs text-gray-500">{description}</p>
    </div>
  );
}

export default MetricCard;