import React from 'react';
import { Volume2, Sparkles } from 'lucide-react';

export function AnimatedGoldfinchCard() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-[#1B4332]/20 bg-white shadow-md transition-all duration-300 hover:shadow-lg">
      {/* Decorative Animated Glow Header */}
      <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-[#1B4332] via-[#FACC15] to-[#DC2626]" />

      <div className="p-4">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1B4332] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1B4332]"></span>
            </span>
            <span className="text-xs font-bold text-[#1B4332]">
              الحسون الأوروبي والجزائري (Chardonneret Européen)
            </span>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-[#1B4332]/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#1B4332]">
            <Sparkles className="h-3 w-3 text-[#FACC15]" />
            معرض حي متحرك
          </span>
        </div>

        {/* Animated Image Container */}
        <div className="group relative overflow-hidden rounded-lg border border-[#E4DFD5] bg-[#FAF9F6]">
          <img
            src="/src/assets/images/european_goldfinch_hero_1796942602196.jpg"
            alt="Chardonneret européen - الحسون الجزائري"
            className="h-64 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />

          {/* Floating Live Badge Overlay */}
          <div className="absolute bottom-3 start-3 end-3 flex items-center justify-between rounded-lg bg-black/60 backdrop-blur-md px-3.5 py-2 text-white">
            <div className="flex items-center gap-2">
              <Volume2 className="h-4 w-4 text-[#FACC15] animate-pulse" />
              <div>
                <p className="text-xs font-semibold">Carduelis carduelis parva</p>
                <p className="text-[10px] text-gray-300">تغريد أصيل · الشوك البري</p>
              </div>
            </div>
            <span className="rounded bg-[#1B4332] px-2 py-1 font-mono text-[10px] font-bold text-white">
              HD Live
            </span>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between text-[11px] text-[#5C635C]">
          <span>قناع أحمر قاني · قلنسوة سوداء · شريط أصفر</span>
          <span className="font-mono italic text-[#1B4332]">شمال إفريقيا</span>
        </div>
      </div>
    </div>
  );
}
