import { useState } from 'react';
import { Shirt, HelpCircle, Check, Info } from 'lucide-react';

interface PaletteColor {
  name: string;
  sub: string;
  hex: string;
  textColor: string;
  borderColor: string;
  description: string;
}

export default function DressCode() {
  const [selectedColor, setSelectedColor] = useState<number | null>(null);

  const colors: PaletteColor[] = [
    {
      name: 'Основной нежно-розовый',
      sub: 'Tender Pink',
      hex: 'bg-[#ffccd5]',
      textColor: 'text-[#db2754]',
      borderColor: 'border-[#ff99ac]',
      description: 'Главный цвет нашего праздника. Нежный, воздушный и торжественный оттенок, выражающий радость и элегантность.',
    },
    {
      name: 'Элегантный белый',
      sub: 'Soft White',
      hex: 'bg-[#fafafa]',
      textColor: 'text-gray-700',
      borderColor: 'border-gray-250 border',
      description: 'Прекрасно подчеркивает розовые тона. Белоснежные рубашки, костюмы, платья или пиджаки подчеркнут лёгкость атмосферы.',
    },
    {
      name: 'Кремовый & Бежевый',
      sub: 'Cream & Beige',
      hex: 'bg-[#f5ebe0]',
      textColor: 'text-[#a3704c]',
      borderColor: 'border-[#e6ccb2]',
      description: 'Тёплые, пастельные оттенки, которые отлично сочетаются с нежно-розовой гаммой и создают уютный сбалансированный стиль.',
    },
    {
      name: 'Розовое золото / Шампань',
      sub: 'Rose Gold & Wine',
      hex: 'bg-[#e0a96d]',
      textColor: 'text-[#87551c]',
      borderColor: 'border-[#dfbd97]',
      description: 'Изысканные золотистые и пудровые мерцания для расставления сияющих акцентов в ваших вечерних образах.',
    },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto px-4">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center p-3.5 bg-brand-50 rounded-full text-brand-500 mb-3 border border-brand-100">
          <Shirt className="w-6 h-6" />
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl text-gray-800 font-medium tracking-tight">
          Дресс-код торжества
        </h3>
        <p className="font-sans text-xs text-gray-500 max-w-md mx-auto mt-2 leading-relaxed">
          Чтобы наши совместные фотографии были безупречными, гармоничными и праздничными, мы просим вас придерживаться пастельной цветовой гаммы.
        </p>
      </div>

      {/* Styled Color Circles Container */}
      <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-brand-100 shadow-sm transition-all duration-300">
        <p className="font-sans text-xs font-semibold text-gray-500 uppercase tracking-widest text-center mb-6">
          Предпочтительная палитра
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 justify-center items-center mb-6">
          {colors.map((color, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedColor(selectedColor === idx ? null : idx)}
              className={`flex flex-col items-center justify-center p-4 rounded-xl transition-all duration-300 group relative ${
                selectedColor === idx
                  ? 'bg-brand-50 border-brand-300 scale-102 shadow-sm'
                  : 'bg-white/40 border-transparent hover:bg-brand-50/40 hover:scale-101 border hover:border-brand-100'
              }`}
            >
              <div
                className={`w-14 h-14 rounded-full ${color.hex} ${color.borderColor} border-2 shadow-inner flex items-center justify-center transition-transform duration-300 group-hover:scale-105`}
              >
                {selectedColor === idx && (
                  <Check className={`w-5 h-5 ${color.textColor} stroke-[3] animate-[scaleIn_0.2s_ease-out_forwards]`} />
                )}
              </div>
              <span className="font-sans text-xs font-semibold text-gray-800 text-center mt-3 leading-tight block">
                {color.name.split(' ')[1] ? color.name.split(' ').slice(1).join(' ') : color.name}
              </span>
              <span className="font-sans text-[10px] text-gray-400 uppercase tracking-wide block mt-0.5">
                {color.sub}
              </span>

              {/* Miniature label for main color */}
              {idx === 0 && (
                <span className="absolute top-1 right-2 font-serif text-[8px] bg-brand-500 text-white rounded-full px-1.5 py-0.5 scale-90">
                  main
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Selected Color Description Box */}
        <div className="min-h-[72px] transition-all duration-300">
          {selectedColor !== null ? (
            <div className="bg-brand-50/60 rounded-xl p-4 border border-brand-100 text-left flex items-start gap-3 animate-fade-in">
              <Info className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-serif text-sm font-semibold text-brand-700">
                  {colors[selectedColor].name} ({colors[selectedColor].sub})
                </h4>
                <p className="font-sans text-xs text-gray-600 mt-1 leading-relaxed">
                  {colors[selectedColor].description}
                </p>
              </div>
            </div>
          ) : (
            <div className="text-center py-4 bg-gray-50/50 rounded-xl border border-dashed border-gray-200">
              <span className="font-sans text-xs text-gray-400 flex items-center justify-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-gray-300" />
                Нажмите на любой кружок цвета, чтобы узнать подробности
              </span>
            </div>
          )}
        </div>

        {/* Dress code style gentle suggestions */}
        <div className="mt-6 pt-5 border-t border-brand-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-emerald-50/40 border border-emerald-100 rounded-xl p-3 flex items-start gap-2.5">
            <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 mt-0.5 text-emerald-600 font-bold text-xs">
              ✓
            </div>
            <div>
              <span className="font-sans text-xs font-semibold text-emerald-800 block">Приветствуется:</span>
              <span className="font-sans text-[11px] text-gray-600 block mt-0.5 leading-relaxed">
                Коктейльные платья, легкие летящие ткани, строгие костюмы, светлые рубашки, элегантные брюки или юбки.
              </span>
            </div>
          </div>

          <div className="bg-rose-50/40 border border-rose-100 rounded-xl p-3 flex items-start gap-2.5">
            <div className="w-5 h-5 rounded-full bg-rose-100 flex items-center justify-center shrink-0 mt-0.5 text-rose-600 font-bold text-xs">
              ✕
            </div>
            <div>
              <span className="font-sans text-xs font-semibold text-rose-800 block">Нежелательно:</span>
              <span className="font-sans text-[11px] text-gray-600 block mt-0.5 leading-relaxed">
                Спортивная одежда, джинсы с дырами, массивные черные наряды, слишком броские неоновые принты.
              </span>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes scaleIn {
          from { transform: scale(0.6); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
