import { Card, CardContent } from "@/components/ui/card";

export default function StatCard({ icon, title, meta, delta }) {
  return (
    <div className="flex items-center justify-between w-full bg-gradient-to-r from-[#201824] to-[#151216] rounded-full px-4 py-3 shadow-lg backdrop-blur">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-white/6 flex items-center justify-center text-sm font-medium text-white">
          {icon}
        </div>
        <div>
          <div className="text-sm text-zinc-200">{title}</div>
          <div className="text-[12px] text-zinc-400">{meta}</div>
        </div>
      </div>
      <div className="ml-4 inline-flex items-center text-sm font-medium bg-green-400 text-black px-3 py-1 rounded-full">
        {delta}
      </div>
    </div>
  )
}