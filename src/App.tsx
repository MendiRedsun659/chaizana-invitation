import { useState } from 'react';
import { Award, Heart, Shield, Sparkles } from 'lucide-react';
import CountdownTimer from './components/CountdownTimer';
import DressCode from './components/DressCode';
import LocationDetails from './components/LocationDetails';
import RsvpForm from './components/RsvpForm';
import HostDashboard from './components/HostDashboard';
import AudioPlayer from './components/AudioPlayer';
import TimingTimeline from './components/TimingTimeline';
import PhotoGallery from './components/PhotoGallery';
import { ElegantBow } from './components/ElegantBow';

// Import our beautiful custom generated banner
// @ts-ignore
import graduationBanner from './assets/images/banner.png';

export default function App() {
  const [lastUpdated, setLastUpdated] = useState<number>(Date.now());
  const [showDashboard, setShowDashboard] = useState(false);

  const handleRsvpAdded = () => {
    setLastUpdated(Date.now());
  };

  return (
    <div className="min-h-screen bg-[#d88a9a] text-gray-800 flex flex-col md:flex-row items-stretch justify-start selection:bg-brand-100 selection:text-brand-700 relative overflow-x-hidden">
      
      {/* LEFT SIDEBAR BANNER: Mockup-style vertical sidebar for wide screens */}
      <aside className="hidden lg:flex w-[260px] bg-[#be7282] border-r border-[#af6374] flex-col justify-between items-center py-12 px-6 text-white select-none shrink-0 shrink-b relative">
        <div className="absolute inset-0 bg-radial-gradient from-white/10 to-transparent pointer-events-none" />
        
        {/* Top Logo Elements */}
        <div className="text-center relative z-10">
          <span className="font-serif text-3xl font-black italic tracking-wider block">ДЧ</span>
          <span className="font-sans text-[10px] uppercase tracking-[0.25em] font-bold text-pink-100 block mt-1">
            Graduation 2026
          </span>
        </div>

        {/* Center Vertical Text - Just like in the designer mockup! */}
        <div className="rotate-270 whitespace-nowrap text-center my-auto py-1   text-pink-100/90 tracking-[0.2em] font-serif uppercase text-lg font-black relative z-10">
          САЙТ-ПРИГЛАШЕНИЕ • ОБМЫТИЕ ДИПЛОМА • ЧАЙЗАНА
        </div>

        {/* Bottom footer text */}
        <div className="text-center relative z-10">
          <ElegantBow />
          <p className="font-sans text-[10px] text-pink-200 mt-2 font-medium">
            Май, 2026
          </p>
        </div>
      </aside>

      {/* RIGHT CONTENT FRAME: Matches the elegant centered smartphone card invite perfectly */}
      <div className="flex-grow bg-[#d88a9a] md:py-8 md:px-4 flex items-start justify-center overflow-y-auto">
        
        {/* Center Envelope Capsule Container */}
        <div className="w-full max-w-[560px] bg-[#fffafb] shadow-2xl md:rounded-[36px] overflow-hidden border border-white/40 flex flex-col justify-start relative">
          
          {/* Internal watercolor aesthetics */}
          <div className="absolute top-0 left-0 right-0 h-[300px] bg-gradient-to-b from-[#ffe5ea] to-transparent pointer-events-none -z-0" />
          <div className="absolute top-[800px] -right-36 w-72 h-72 bg-brand-100/40 rounded-full blur-3xl pointer-events-none -z-0" />
          <div className="absolute bottom-[300px] -left-36 w-72 h-72 bg-brand-50/65 rounded-full blur-3xl pointer-events-none -z-0" />

          {/* Floating Music Toggle */}
          <AudioPlayer />

          {/* Core Content Box wrapper */}
          <div className="relative z-10 w-full px-4 sm:px-6 py-8 sm:py-10 space-y-10 text-center">
            
            {/* HERO SECTION */}
            <header className="flex flex-col items-center pt-2 sm:pt-4">
              {/* Badge */}
              <div className="bg-white/95 border border-brand-100 px-4 py-1.5 rounded-full shadow-md text-[10px] font-sans text-brand-600 tracking-widest uppercase font-black flex items-center gap-1.5 mb-6">
                <Award className="w-3.5 h-3.5 text-brand-500 animate-[spin_4s_linear_infinite]" />
                Обмытие диплома
              </div>

              {/* Names header matching Playfair Display & cursive font */}
              <div className="mb-6 relative">
                <span className="font-cursive text-5xl text-brand-500 block mb-1 animate-float">
                  Приглашение
                </span>
                <h1 className="font-serif text-3xl sm:text-4xl text-gray-800 font-extrabold tracking-tight leading-none uppercase">
                  Донгак Чайзана
                </h1>
                
              </div>

              {/* Custom SVG gloss bow divider */}
              <ElegantBow />

              {/* Generated Illustration Card framed like a premium polaroid */}
              <div className="w-full max-w-[290px] mt-6 rounded-[28px] overflow-hidden shadow-lg shadow-brand-200/50 border-4 border-white relative group">
                <img
                  src={graduationBanner}
                  alt="Обмытие Диплома Чайзаны"
                  className="w-full object-cover aspect-[4/5] transition-transform duration-700 hover:scale-103"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-60 pointer-events-none" />
              </div>

              {/* Quick info badges */}
              <div className="grid grid-cols-2 gap-2 mt-8 w-full max-w-[320px]">
                <div className="bg-white/90 border border-brand-100 shadow-sm py-2 px-3 rounded-2xl flex flex-col justify-center items-center">
                  <span className="font-sans text-[10px] text-gray-400 uppercase font-bold">Дата события</span>
                  <span className="font-serif text-sm font-bold text-brand-700 mt-0.5">07 июня 2026</span>
                </div>
                <div className="bg-white/90 border border-brand-100 shadow-sm py-2 px-3 rounded-2xl flex flex-col justify-center items-center">
                  <span className="font-sans text-[10px] text-gray-400 uppercase font-bold">Время начала</span>
                  <span className="font-serif text-sm font-bold text-brand-700 mt-0.5">16:00 ч.</span>
                </div>
                <div className="col-span-2 bg-[#fff0f2] border border-brand-150 shadow-sm py-2.5 px-3 rounded-2xl flex items-center justify-center gap-2">
                  <span className="font-sans text-[10px] text-brand-400 uppercase font-bold">Место:</span>
                  <span className="font-serif text-xs font-bold text-brand-700">Банкетный зал "Очур"</span>
                </div>
              </div>
            </header>

            {/* BOW SEGMENT OVERLAYS */}
            <div className="flex justify-center py-2">
              <div className="w-16 h-px bg-[#ffccd5]" />
            </div>

            {/* COUNTDOWN */}
            <section className="bg-white/40 backdrop-blur-sm rounded-3xl py-6 px-3 border border-brand-50/50">
              <CountdownTimer />
            </section>

            {/* BOW SEGMENT OVERLAYS */}
            <div className="flex justify-center py-2">
              <ElegantBow />
            </div>

            {/* PERSONAL WELCOME NOTE */}
            <section className="text-center max-w-xl mx-auto">
              <div className="bg-white/95 rounded-[32px] p-6 sm:p-10 border border-brand-100 shadow-md relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-50 rounded-full blur-xl pointer-events-none" />
                
                <h2 className="font-serif text-xl sm:text-2xl text-brand-800 font-semibold mb-6 italic leading-snug">
                  «Дорогие мои, родные и близкие!»
                </h2>

                <div className="font-sans text-xs sm:text-sm text-gray-600 space-y-4 leading-relaxed font-semibold">
                  <p>
                    Этот день наконец-то наступил! За плечами годы упорной учебы, лекций, сессий, бессонных ночей, ярких переживаний и незабываемой студенческой жизни. И вот, долгожданный диплом о высшем образовании уже в моих руках! 🎓✨
                  </p>
                  <p>
                    Я хочу разделить это невероятное достижение с теми, кто верил в меня, подбадривал, радовался успехам и всегда был рядом на этом пути.
                  </p>
                  <p>
                    От всей души приглашаю вас провести этот праздничный вечер вместе со мной, поднять бокалы, спеть наши любимые песни, потанцевать и торжественно отметить 
                    <strong className="text-brand-650 block text-sm sm:text-base font-bold mt-2 font-serif text-[#db2754]">
                      «Обмытие диплома Чайзаны»
                    </strong>
                  </p>
                </div>
              </div>
            </section>

            {/* PHOTO GALLERY BAR */}
            <section className="py-2">
              <PhotoGallery />
            </section>

            {/* BOW SEGMENT OVERLAYS */}
            <div className="flex justify-center py-2">
              <ElegantBow />
            </div>

            {/* TIMELINE */}
            <section>
              <TimingTimeline />
            </section>

            {/* BOW SEGMENT OVERLAYS */}
            <div className="flex justify-center py-2">
              <div className="w-16 h-px bg-[#ffccd5]" />
            </div>

            {/* LOCATION DETAILS */}
            <section>
              <LocationDetails />
            </section>

            {/* BOW SEGMENT OVERLAYS */}
            <div className="flex justify-center py-2">
              <ElegantBow />
            </div>

            {/* DRESS CODE */}
            <section>
              <DressCode />
            </section>

            {/* BOW SEGMENT OVERLAYS */}
            <div className="flex justify-center py-2">
              <div className="w-16 h-px bg-[#ffccd5]" />
            </div>

            {/* RSVP FORM */}
            <section>
              <RsvpForm onRsvpAdded={handleRsvpAdded} />
            </section>

            {/* BOW SEGMENT OVERLAYS */}
            <div className="flex justify-center py-2">
              <ElegantBow />
            </div>

            {/* HOST CONTROLLERS VIEW */}
            <section className="flex flex-col items-center pt-4">
              <button
                id="toggle-host-dashboard-capsule"
                onClick={() => setShowDashboard(!showDashboard)}
                className="inline-flex items-center gap-2 py-2 px-5 bg-white/90 hover:bg-brand-50 border border-brand-100 hover:border-brand-200 rounded-full font-sans text-xs font-semibold text-gray-500 hover:text-brand-600 shadow-md transition-all duration-300 hover:scale-102 cursor-pointer"
              >
                <Shield className="w-4 h-4 text-brand-400" />
                {showDashboard ? 'Свернуть панель Чайзаны' : 'Панель Чайзаны (для хоста)'}
              </button>

              {showDashboard && (
                <div className="w-full mt-6 animate-fade-in">
                  <HostDashboard lastUpdated={lastUpdated} />
                </div>
              )}
            </section>

          </div>

          {/* CAPSULE LUX FOOTER */}
          <footer className="w-full text-center py-8 bg-[#fff1f3] border-t border-brand-100/50 mt-10 relative">
            <div className="max-w-md mx-auto px-4 font-serif text-xs text-brand-800/60 font-medium">
              <p className="tracking-wide uppercase text-[9px] font-sans font-black text-brand-40s">
                До скорой радостной встречи!
              </p>
              <p className="font-cursive text-brand-500 text-3xl mt-2 animate-float">Чайзана</p>
            </div>
          </footer>

        </div>
      </div>
    </div>
  );
}
