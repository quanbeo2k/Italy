import { motion } from 'framer-motion';
import { ArrowDown, Compass, Headphones, MapPin, Sparkles } from 'lucide-react';
import { assetUrl } from '../lib/assets';
import { ImageCredit } from './ImageCredit';

interface HeroSectionProps {
  onStartJourney: () => void;
  onJumpToMap: () => void;
}

export function HeroSection({
  onStartJourney,
  onJumpToMap,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0B0D10] pt-20 pb-16 text-white"
    >
      {/* Fullscreen Hero Image */}
      <div className="absolute inset-0">
        <img
          src={assetUrl('images/hero-italy.jpg')}
          alt="Quảng trường La Mã (Roman Forum), Rome"
          className="h-full w-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0D10]/75 via-[#0B0D10]/45 to-[#0B0D10]/90" />
        <div className="absolute right-4 bottom-3 z-10">
          <ImageCredit imagePath="images/hero-italy.jpg" dark />
        </div>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A84C]/50 bg-[#0B0D10]/70 px-4 py-1.5 text-xs font-semibold tracking-widest text-[#E8D59B] uppercase backdrop-blur-md">
            <span className="inline-block h-2 w-2 rounded-full bg-[#008C45]" />
            <span>Hành trình văn hóa • Ẩm thực • Siêu xe • Khoa học</span>
          </div>

          <h1 className="font-display mt-5 text-4xl leading-tight font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            CIAO ITALIA –{' '}
            <span className="champagne-gradient-text block sm:inline">
              CHÀO MỪNG ĐẾN VỚI NƯỚC Ý
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-stone-200 sm:text-lg">
            Chuyến du lịch tương tác xuyên suốt đất nước hình chiếc ủng — từ
            những đấu trường La Mã cổ đại, mái vòm Phục Hưng ở Florence, hương
            vị Pizza Napoli nóng hổi cho đến Showroom Siêu xe Maranello và kinh
            đô thời trang Milan.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStartJourney}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#008C45] to-[#00A854] px-7 py-4 text-sm font-bold tracking-wide text-white shadow-lg shadow-[#008C45]/30 transition-all hover:brightness-110"
            >
              <Headphones className="h-5 w-5" />
              BẮT ĐẦU HÀNH TRÌNH
            </button>

            <button
              type="button"
              onClick={onJumpToMap}
              className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-[#C9A84C]/60 bg-[#0B0D10]/65 px-6 py-4 text-sm font-semibold text-[#E8D59B] backdrop-blur-md transition-colors hover:bg-[#C9A84C]/20"
            >
              <MapPin className="h-4 w-4" />
              Khám phá Bản đồ Ý
            </button>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-white/15 pt-6 text-left">
            <div>
              <p className="font-display text-2xl font-bold text-[#E8D59B]">
                8 Chuyên mục
              </p>
              <p className="text-xs text-stone-300">Toàn diện từ A đến H</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#E8D59B]">
                10 Điểm đến
              </p>
              <p className="text-xs text-stone-300">Bản đồ tương tác trực quan</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#E8D59B]">
                Tour Guide
              </p>
              <p className="text-xs text-stone-300">Thuyết minh tiếng Việt</p>
            </div>
          </div>
        </motion.div>

        {/* Tour Guide Welcome Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="lg:col-span-5"
        >
          <div className="rounded-3xl border border-[#C9A84C]/40 bg-[#14181F]/85 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#C9A84C]/20 text-[#E8D59B]">
                  <Compass className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#E8D59B] uppercase">
                    Lời chào từ Hướng dẫn viên
                  </p>
                  <p className="text-sm font-medium text-stone-200">
                    Chế độ đồng hành trực tuyến
                  </p>
                </div>
              </div>
              <Sparkles className="h-5 w-5 text-[#C9A84C]" />
            </div>

            <blockquote className="mt-5 font-editorial text-xl leading-relaxed text-stone-100 italic">
              “Xin chào mọi người! Chào mừng mọi người đến với nước Ý xinh đẹp.
              Tôi sẽ là hướng dẫn viên đồng hành cùng các bạn trong hành trình
              hôm nay. Nước Ý không chỉ nổi tiếng với những công trình kiến trúc
              hàng nghìn năm tuổi mà còn là quê hương của pizza, pasta và những
              thương hiệu siêu xe hàng đầu thế giới. Hãy cùng tôi bắt đầu chuyến
              hành trình nhé!”
            </blockquote>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-4 text-xs text-stone-300">
              <span>Sẵn sàng thuyết minh bằng giọng đọc Online</span>
              <button
                type="button"
                onClick={onJumpToMap}
                className="inline-flex cursor-pointer items-center gap-1 font-semibold text-[#E8D59B] hover:underline"
              >
                Cuộn xuống <ArrowDown className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
