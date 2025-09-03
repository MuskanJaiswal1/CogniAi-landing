export default function CentralEmblem() {
  return (
    // hide on small, show on medium and above
    <div className="hidden md:flex relative justify-center items-center">
      <div className="relative flex items-center justify-center">
        {/* concentric rings */}
        <div className="relative flex items-center justify-center">
          <div className="absolute rounded-full bg-gradient-to-br from-[#2f1b3f] to-[#6b4bd1] 
            shadow-[0_30px_80px_rgba(107,75,209,0.18)] blur-[0.6px] 
            flex items-center justify-center
            w-36 h-36 lg:w-44 lg:h-44">
            
            <div className="rounded-full bg-white/10 flex items-center justify-center 
              text-white font-semibold
              w-20 h-20 lg:w-28 lg:h-28 
              text-lg lg:text-xl">
              C
            </div>
          </div>

          {/* faint rings */}
          <div className="absolute rounded-full border border-white/5 
            w-52 h-52 lg:w-60 lg:h-60" />
          <div className="absolute rounded-full border border-white/10 
            w-64 h-64 lg:w-72 lg:h-72 opacity-20" />
        </div>
      </div>
    </div>
  );
}
