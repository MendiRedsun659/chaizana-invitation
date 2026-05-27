import React, { useState } from 'react';
import { Sparkles, Send, CheckCircle2, RefreshCw } from 'lucide-react';
import { RSVPReply } from '../types';

interface RsvpFormProps {
  onRsvpAdded?: () => void;
}

export default function RsvpForm({ onRsvpAdded }: RsvpFormProps) {
  const [name, setName] = useState('');
  const [attendance, setAttendance] = useState<'yes' | 'no' | 'maybe'>('yes');
  const [guestsCount, setGuestsCount] = useState(1);
  const [selectedDrinks, setSelectedDrinks] = useState<string[]>([]);
  const [comment, setComment] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const drinkOptions = [
    'Красное вино 🍷',
    'Белое вино 🥂',
    'Шампанское ✨',
    'Крепкие напитки 🥃',
    'Безалкогольные соки/чай 🍹',
  ];

  const handleDrinkToggle = (drink: string) => {
    setSelectedDrinks((prev) =>
      prev.includes(drink) ? prev.filter((d) => d !== drink) : [...prev, drink]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim()) {
      setErrorMsg('Пожалуйста, введите ваше имя и фамилию.');
      return;
    }

    const newReply: RSVPReply = {
      id: Math.random().toString(36).substring(2, 9),
      name: name.trim(),
      isAttending: attendance,
      guestsCount: attendance === 'yes' ? guestsCount : 0,
      beverages: attendance === 'yes' ? selectedDrinks : [],
      comment: comment.trim() || undefined,
      submittedAt: new Date().toISOString(),
    };

    try {
      // Get existing replies from localStorage
      const saved = localStorage.getItem('chaizana_rsvp_replies');
      const replies: RSVPReply[] = saved ? JSON.parse(saved) : [];

      // Add new or replace if matching name (to allow updates easily)
      const filtered = replies.filter((r) => r.name.toLowerCase() !== newReply.name.toLowerCase());
      const updated = [...filtered, newReply];

      localStorage.setItem('chaizana_rsvp_replies', JSON.stringify(updated));
      setIsSubmitted(true);

      // Trigger dashboard update if callback provided
      if (onRsvpAdded) {
        onRsvpAdded();
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Произошла непредвиденная ошибка при отправке ответа.');
    }
  };

  const handleReset = () => {
    setName('');
    setAttendance('yes');
    setGuestsCount(1);
    setSelectedDrinks([]);
    setComment('');
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <div className="w-full max-w-xl mx-auto px-4">
        <div className="bg-white/95 backdrop-blur-md rounded-2xl p-8 border border-brand-200 shadow-md text-center animate-fade-in">
          <div className="inline-flex items-center justify-center p-3.5 bg-brand-50 rounded-full text-brand-500 mb-4 animate-bounce">
            <CheckCircle2 className="w-8 h-8 text-brand-500" />
          </div>
          <h4 className="font-serif text-2xl text-brand-700 font-semibold mb-2">
            Ответ успешно отправлен!
          </h4>
          <p className="font-sans text-xs text-gray-600 mt-2 leading-relaxed max-w-sm mx-auto">
            Дорогая {name}, ваш ответ сохранен и передан Чайзане. Огромное спасибо за обратную связь! С большим нетерпением ждем вас на праздновании! 🎓✨
          </p>

          <button
            id="rsvp-button-reset"
            onClick={handleReset}
            className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-brand-50 hover:bg-brand-100 text-brand-600 rounded-xl font-sans text-xs font-semibold border border-brand-100 transition-all duration-300"
          >
            <RefreshCw className="w-4.5 h-4.5" />
            Изменить ответ
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-xl mx-auto px-4">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center p-3.5 bg-brand-50 rounded-full text-brand-500 mb-3 border border-brand-100">
          <Sparkles className="w-6 h-6 animate-pulse" />
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl text-gray-800 font-medium tracking-tight">
          Подтверждение присутствия
        </h3>
        <p className="font-sans text-xs text-gray-500 max-w-md mx-auto mt-2">
          Пожалуйста, ответьте на несколько вопросов ниже, чтобы организатор мог рассчитать праздничное меню и посадочные места.
        </p>
      </div>

      <form
        id="rsvp-invitation-form"
        onSubmit={handleSubmit}
        className="bg-white/90 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-brand-100 shadow-sm transition-all duration-300 space-y-5"
      >
        {/* Name input */}
        <div className="space-y-1.5 text-left">
          <label className="font-sans text-xs font-bold text-gray-600 uppercase tracking-widest block">
            Ваше Имя и Фамилия <span className="text-brand-500">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="Например, Долаана Куулар"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-brand-100 bg-white/50 focus:bg-white text-gray-800 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-brand-300 transition-all"
          />
        </div>

        {/* Attendance Select */}
        <div className="space-y-1.5 text-left">
          <label className="font-sans text-xs font-bold text-gray-600 uppercase tracking-widest block mb-1">
            Сможете ли вы присутствовать?
          </label>
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { id: 'yes', label: 'Приду ✓', bg: 'bg-brand-50 border-brand-300 text-brand-700 font-semibold' },
              { id: 'no', label: 'Не смогу ✕', bg: 'bg-rose-50 border-rose-200 text-rose-700 font-semibold' },
              { id: 'maybe', label: 'Подумаю ⌛', bg: 'bg-amber-50 border-amber-200 text-amber-700 font-semibold' },
            ].map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setAttendance(option.id as 'yes' | 'no' | 'maybe')}
                className={`py-3 px-1 rounded-xl font-sans text-xs text-center border transition-all duration-300 cursor-pointer ${
                  attendance === option.id
                    ? option.bg
                    : 'bg-white/40 border-gray-150 hover:bg-gray-50/70 text-gray-600'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {attendance === 'yes' && (
          <div className="space-y-5 animate-fade-in block">
            {/* Guest Count */}
            <div className="space-y-1.5 text-left">
              <label className="font-sans text-xs font-bold text-gray-600 uppercase tracking-widest block mb-1">
                Количество гостей (включая вас)
              </label>
              <div className="flex items-center gap-3 bg-white/40 border border-brand-100 rounded-xl p-1.5 max-w-[150px]">
                <button
                  type="button"
                  onClick={() => setGuestsCount((c) => Math.max(1, c - 1))}
                  className="w-9 h-9 flex items-center justify-center bg-white hover:bg-brand-50 border border-brand-100 rounded-lg text-brand-600 font-bold text-lg select-none cursor-pointer"
                >
                  -
                </button>
                <span className="font-sans text-base font-bold text-gray-800 w-8 text-center select-none">
                  {guestsCount}
                </span>
                <button
                  type="button"
                  onClick={() => setGuestsCount((c) => Math.min(5, c + 1))}
                  className="w-9 h-9 flex items-center justify-center bg-white hover:bg-brand-50 border border-brand-100 rounded-lg text-brand-600 font-bold text-lg select-none cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Beverage Selection */}
            <div className="space-y-1.5 text-left">
              <label className="font-sans text-xs font-bold text-gray-600 uppercase tracking-widest block mb-1">
                Предпочтения по напиткам (выберите несколько)
              </label>
              <div className="flex flex-wrap gap-2">
                {drinkOptions.map((drink) => {
                  const isChecked = selectedDrinks.includes(drink);
                  return (
                    <button
                      key={drink}
                      type="button"
                      onClick={() => handleDrinkToggle(drink)}
                      className={`px-3.5 py-2.5 rounded-full font-sans text-xs border transition-all duration-300 cursor-pointer ${
                        isChecked
                          ? 'bg-brand-500 border-brand-400 text-white font-medium shadow-sm shadow-brand-100'
                          : 'bg-white/40 border-brand-100 hover:bg-brand-50/50 text-gray-700'
                      }`}
                    >
                      {drink}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Comments Box */}
        <div className="space-y-1.5 text-left">
          <label className="font-sans text-xs font-bold text-gray-600 uppercase tracking-widest block">
            Ваши пожелания или комментарии (необязательно)
          </label>
          <textarea
            rows={3}
            placeholder="Например, приду со спутником / пожелания Чайзане..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-brand-100 bg-white/50 focus:bg-white text-gray-800 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-brand-300 transition-all resize-none"
          />
        </div>

        {errorMsg && (
          <p className="font-sans text-xs text-rose-600 font-medium text-center animate-fade-in">
            {errorMsg}
          </p>
        )}

        <button
          type="submit"
          className="w-full py-4 px-6 bg-brand-500 hover:bg-brand-600 text-white font-sans text-sm font-semibold rounded-xl shadow-md transition-all duration-300 hover:shadow-lg hover:shadow-brand-140/30 active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
        >
          <Send className="w-4 h-4" />
          Отправить ответ
        </button>
      </form>
    </div>
  );
}
