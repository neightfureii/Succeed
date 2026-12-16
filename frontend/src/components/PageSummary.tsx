import { Users } from "lucide-react";

interface PageSummaryProps {
  title: string;
  tag: string;
  items?: { label: string; count: number }[];
}

const PageSummary = ({ title, tag, items }: PageSummaryProps) => {
  return (
    <div className="bg-main-bg rounded-2xl p-6 flex flex-col gap-8">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Users className="text-main-hover" />
          <span className="text-white font-semibold">{title}</span>
        </div>
        <span className="font-semibold bg-main-hover rounded-full px-3 text-main-bg">
          {tag}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-4 text-white">
        {items?.map((item, index) => (
          <div
            key={index}
            className="flex flex-col border-l border-white/50 pl-4"
          >
            <h1>{item.count}</h1>
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PageSummary;
