import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Cpu, Flame, Gauge, Headphones, ShieldCheck } from 'lucide-react';
import type { AutomotiveBrand } from '../../types/italy';
import { ImageCredit } from '../ImageCredit';

interface SupercarShowroomSectionProps {
  brands: AutomotiveBrand[];
  selectedBrandId?: string;
  onSelectBrand?: (brandId: string) => void;
  onNarrateShowroom: (stopId: string) => void;
}

export function SupercarShowroomSection({
  brands,
  selectedBrandId: controlledBrandId,
  onSelectBrand,
  onNarrateShowroom,
}: SupercarShowroomSectionProps) {
  const [internalBrandId, setInternalBrandId] = useState(brands[0].id);
  const selectedBrandId = controlledBrandId ?? internalBrandId;
  const setSelectedBrandId = (id: string) => {
    setInternalBrandId(id);
    onSelectBrand?.(id);
  };
  const activeBrand =
    brands.find((b) => b.id === selectedBrandId) ?? brands[0];

  const telemetryMeters = [
    { label: 'Di sản đường đua', value: activeBrand.stats.heritageScore },
    { label: 'Kỹ thuật & Công nghệ', value: activeBrand.stats.engineeringScore },
    { label: 'Nghệ thuật Thiết kế', value: activeBrand.stats.designScore },
  ];

  return (
    <section
      id="supercars"
      className="relative overflow-hidden border-b border-white/10 bg-[#0B0D10] py-24 text-white"
    >
      {/* Ambient Showroom Spotlight */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full blur-3xl"
        style={{ backgroundColor: `${activeBrand.accentColor}22` }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A84C]/50 bg-[#14181F] px-3.5 py-1 text-xs font-semibold tracking-widest text-[#E8D59B] uppercase">
              <Flame className="h-3.5 w-3.5 text-[#CD212A]" />
              Chuyên mục E • Showroom Siêu xe & Công nghiệp Ô tô Ý
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold text-white sm:text-5xl">
              Motor Valley —{' '}
              <span className="champagne-gradient-text">
                Đỉnh cao Tốc độ & Cơ khí Nghệ thuật
              </span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-stone-300">
              Khám phá 6 biểu tượng huyền thoại làm nên uy tín tuyệt đối của
              ngành công nghiệp ô tô và mô tô Ý trên toàn thế giới.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNarrateShowroom('stop-supercars')}
            className="inline-flex cursor-pointer items-center gap-2 self-start rounded-xl border border-[#C9A84C]/60 bg-[#14181F] px-4 py-2.5 text-xs font-semibold text-[#E8D59B] transition-colors hover:bg-[#C9A84C]/20"
          >
            <Headphones className="h-4 w-4" />
            Thuyết minh Showroom
          </button>
        </div>

        {/* Luxury Brand Selector Bar */}
        <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {brands.map((brand) => {
            const active = brand.id === activeBrand.id;
            return (
              <button
                key={brand.id}
                type="button"
                onClick={() => setSelectedBrandId(brand.id)}
                className={`cursor-pointer rounded-2xl border p-3.5 text-left transition-all ${
                  active
                    ? 'border-[#C9A84C] bg-gradient-to-br from-[#1C222C] to-[#11151B] shadow-lg'
                    : 'border-white/10 bg-[#14181F]/70 hover:border-white/30'
                }`}
              >
                <span
                  className="inline-block h-1.5 w-8 rounded-full"
                  style={{ backgroundColor: brand.accentColor }}
                />
                <p className="font-display mt-2 text-lg font-bold text-white">
                  {brand.name}
                </p>
                <p className="text-[11px] font-medium text-stone-400">
                  {brand.category} • {brand.founded.slice(0, 4)}
                </p>
              </button>
            );
          })}
        </div>

        {/* Main Showroom Stage */}
        <motion.div
          key={activeBrand.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mt-8 grid gap-8 rounded-3xl border border-white/15 bg-[#14181F]/90 p-5 shadow-2xl sm:p-8 lg:grid-cols-12"
        >
          {/* Left Visual & Telemetry */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B0D10]">
              <img
                src={activeBrand.image}
                alt={`${activeBrand.name} trong showroom siêu xe Ý`}
                className="h-72 w-full object-cover sm:h-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-transparent to-transparent" />
              <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#E8D59B] backdrop-blur-md">
                    {activeBrand.headquarters}
                  </span>
                  <h3 className="font-display mt-1 text-3xl font-bold text-white">
                    {activeBrand.name}
                  </h3>
                </div>
                <span className="rounded-xl bg-[#0B0D10]/85 px-3 py-1.5 text-xs font-bold text-white">
                  Sáng lập: {activeBrand.founder}
                </span>
              </div>
            </div>

            {/* Key Performance Specs */}
            <div className="mt-2">
              <ImageCredit imagePath={activeBrand.image} dark />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-white/10 bg-[#0B0D10]/80 p-3.5">
                <p className="text-[11px] text-stone-400">Vận tốc tối đa</p>
                <p className="mt-1 text-sm font-bold text-[#E8D59B] sm:text-base">
                  {activeBrand.stats.topSpeed}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#0B0D10]/80 p-3.5">
                <p className="text-[11px] text-stone-400">Công suất</p>
                <p className="mt-1 text-sm font-bold text-white sm:text-base">
                  {activeBrand.stats.power}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#0B0D10]/80 p-3.5">
                <p className="text-[11px] text-stone-400">Tăng tốc</p>
                <p className="mt-1 text-sm font-bold text-white sm:text-base">
                  {activeBrand.stats.acceleration}
                </p>
              </div>
            </div>

            {/* Telemetry Meters */}
            <div className="mt-5 space-y-3 rounded-2xl border border-white/10 bg-[#0B0D10]/60 p-4">
              {telemetryMeters.map((m) => (
                <div key={m.label}>
                  <div className="flex justify-between text-xs text-stone-300">
                    <span>{m.label}</span>
                    <span className="font-bold text-[#E8D59B]">
                      {m.value}/100
                    </span>
                  </div>
                <div
                    role="progressbar"
                    aria-label={m.label}
                    aria-valuenow={m.value}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10"
                  >
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${m.value}%`,
                        backgroundColor: activeBrand.accentColor,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Brand Dossier */}
          <div className="flex flex-col justify-between space-y-5 lg:col-span-6">
            <div>
              <p className="text-sm font-semibold text-[#E8D59B]">
                {activeBrand.tagline}
              </p>

              <div className="mt-4 rounded-2xl border border-white/10 bg-[#0B0D10]/70 p-4">
                <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#E8D59B] uppercase">
                  <ShieldCheck className="h-4 w-4" />
                  Lịch sử hình thành ({activeBrand.founded})
                </p>
                <p className="mt-2 text-sm leading-relaxed text-stone-300">
                  {activeBrand.history}
                </p>
              </div>

              <div className="mt-4 rounded-2xl border border-white/10 bg-[#0B0D10]/70 p-4">
                <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#E8D59B] uppercase">
                  <Gauge className="h-4 w-4" />
                  Triết lý thiết kế
                </p>
                <p className="mt-2 text-sm leading-relaxed text-stone-300">
                  {activeBrand.philosophy}
                </p>
              </div>

              <div className="mt-4">
                <p className="text-xs font-bold tracking-wider text-stone-400 uppercase">
                  Những mẫu xe huyền thoại
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activeBrand.famousModels.map((model) => (
                    <span
                      key={model}
                      className="rounded-full border border-[#C9A84C]/40 bg-[#C9A84C]/10 px-3 py-1 text-xs font-semibold text-[#E8D59B]"
                    >
                      {model}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <p className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-stone-400 uppercase">
                  <Cpu className="h-3.5 w-3.5 text-[#E8D59B]" />
                  Công nghệ đặc trưng
                </p>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-stone-300">
                  {activeBrand.signatureTech.map((tech) => (
                    <li key={tech}>• {tech}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border border-[#C9A84C]/30 bg-gradient-to-r from-[#C9A84C]/15 to-transparent p-4">
              <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#E8D59B] uppercase">
                <Award className="h-4 w-4" />
                Đóng góp cho ngành ô tô thế giới
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-200">
                {activeBrand.globalImpact}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
