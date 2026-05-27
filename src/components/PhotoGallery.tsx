// @ts-ignore
import photo1 from '../assets/images/photo1.jpg';
// @ts-ignore
import photo2 from '../assets/images/photo2.jpg';
// @ts-ignore
import photo3 from '../assets/images/photo3.jpg';
// @ts-ignore
import photo4 from '../assets/images/photo4.jpg';
// @ts-ignore
import photo5 from '../assets/images/photo5.jpg';
// @ts-ignore
import photo6 from '../assets/images/photo6.jpg';
import { useState, useEffect, ChangeEvent } from 'react';
import { Camera, ArrowLeft, ArrowRight, Plus, Trash2, GraduationCap } from 'lucide-react';

interface GalleryPhoto {
  id: string;
  importedPhoto: string;
  defaultLabel: string;
  localKey: string;
}

export default function PhotoGallery() {
  const [photosData, setPhotosData] = useState<{ [key: string]: string }>({});
  const [activeIdx, setActiveIdx] = useState(0);

  const galleryItems: GalleryPhoto[] = [
    {
      id: 'photo_chaizana_gown',
      importedPhoto: photo1,
      defaultLabel: 'Фото 1: Выпускница Чайзана',
      localKey: 'chaizana_photo_1_base64',
    },
    {
      id: 'photo_chaizana_diploma_close',
      importedPhoto: photo2,
      defaultLabel: 'Фото 2: Синий Диплом и значок ТувГУ',
      localKey: 'chaizana_photo_2_base64',
    },
    {
      id: 'photo_chaizana_red_box',
      importedPhoto: photo3,
      defaultLabel: 'Фото 3: Чайзана с бордовым дипломом',
      localKey: 'chaizana_photo_3_base64',
    },
    {
      id: 'photo_chaizana_group',
      importedPhoto: photo4,
      defaultLabel: 'Фото 4: Выпускная группа ТувГУ',
      localKey: 'chaizana_photo_4_base64',
    },
    {
      id: 'photo_chaizana_wishes',
      importedPhoto: photo5,
      defaultLabel: 'Фото 5: Пожелания и весенние цветы',
      localKey: 'chaizana_photo_5_base64',
    },
    {
      id: 'photo_chaizana_memories',
      importedPhoto: photo6,
      defaultLabel: 'Фото 6: Студенческие моменты',
      localKey: 'chaizana_photo_6_base64',
    },
  ];

  // Load photos from localStorage on mount
  useEffect(() => {
    const loadedData: { [key: string]: string } = {};
    galleryItems.forEach((item) => {
      const saved = localStorage.getItem(item.localKey);
      if (saved) {
        loadedData[item.id] = saved;
      }
    });
    setPhotosData(loadedData);
  }, []);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>, id: string, localKey: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      localStorage.setItem(localKey, base64String);
      setPhotosData((prev) => ({
        ...prev,
        [id]: base64String,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = (id: string, localKey: string) => {
    if (window.confirm('Вы действительно хотите вернуть стандартную фотографию?')) {
      localStorage.removeItem(localKey);
      setPhotosData((prev) => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    }
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? galleryItems.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev === galleryItems.length - 1 ? 0 : prev + 1));
  };

  const currentItem = galleryItems[activeIdx];
  const customPhotoSrc = photosData[currentItem.id];
  const displayImageSrc = customPhotoSrc || currentItem.importedPhoto;
  const isCustomUploaded = !!customPhotoSrc;

  return (
    <div className="w-full max-w-2xl mx-auto px-4 select-none">
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center p-3.5 bg-brand-50 rounded-full text-brand-500 mb-3 border border-brand-100">
          <GraduationCap className="w-6 h-6" />
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl text-gray-800 font-medium tracking-tight">
          Фотогалерея Чайзаны
        </h3>
        <p className="font-sans text-xs text-gray-500 max-w-md mx-auto mt-2 leading-relaxed">
          Посмотрите фотографии нашей выпускницы! Вы можете загрузить сюда любые другие снимки, чтобы увидеть их в дизайне приглашения.
        </p>
      </div>

      {/* Main Studio Frame Layout */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl p-5 border border-brand-100 shadow-md relative overflow-hidden transition-all duration-300">
        
        {/* Gallery Carousel Slide */}
        <div className="relative w-full aspect-[4/5] sm:aspect-[4/5] max-h-[480px] rounded-2xl overflow-hidden bg-gradient-to-tr from-brand-50 via-white to-brand-100/50 border border-brand-100 flex items-center justify-center group shadow-inner">
          <img
            src={displayImageSrc}
            alt={currentItem.defaultLabel}
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-102"
            referrerPolicy="no-referrer"
          />

          {/* Top watermark badge containing photo progress info */}
          <div className="absolute top-4 left-4 z-10 flex gap-2">
            <span className="text-[10px] font-sans font-bold tracking-widest text-[#db2754] bg-white/90 border border-brand-100/80 rounded-full px-3 py-1 shadow-sm uppercase">
              Снимки
            </span>
            <span className="text-[11px] font-mono text-[#db2754] font-semibold bg-white/90 px-2 py-0.5 rounded-full shadow-sm">
              {activeIdx + 1} / {galleryItems.length}
            </span>
          </div>

          {/* Slider control arrows overlay */}
          <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-20">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full bg-white/90 hover:bg-white text-brand-700 border border-brand-100 shadow-md flex items-center justify-center transition-all duration-300 active:scale-90 hover:scale-105 pointer-events-auto cursor-pointer"
              title="Предыдущее фото"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full bg-white/90 hover:bg-white text-brand-700 border border-brand-100 shadow-md flex items-center justify-center transition-all duration-300 active:scale-90 hover:scale-105 pointer-events-auto cursor-pointer"
              title="Следующее фото"
            >
              <ArrowRight className="w-5 h-5 animate-pulse" />
            </button>
          </div>

          {/* Delete Option if Custom Photo Exists */}
          {isCustomUploaded && (
            <button
              onClick={() => handleRemovePhoto(currentItem.id, currentItem.localKey)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-rose-600 text-white flex items-center justify-center transition-all duration-300 shadow-md z-30 cursor-pointer"
              title="Сбросить к исходной"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Action Button: Custom File Upload Trigger */}
        <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex gap-1.5 select-none">
            {galleryItems.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIdx(idx)}
                className={`w-7 h-2 rounded-full transition-all duration-300 ${
                  activeIdx === idx ? 'bg-brand-500 w-10' : 'bg-brand-100 hover:bg-brand-200'
                }`}
              />
            ))}
          </div>

          <label className="w-full sm:w-auto py-2.5 px-5 bg-brand-500 hover:bg-brand-600 text-white font-sans text-xs font-semibold rounded-xl text-center shadow-md hover:shadow-brand-200/30 transition-all duration-300 scale-100 hover:scale-102 cursor-pointer flex items-center justify-center gap-2">
            <Plus className="w-4 h-4" />
            <span>{isCustomUploaded ? 'Заменить фотографию' : 'Загрузить другое фото'}</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFileChange(e, currentItem.id, currentItem.localKey)}
            />
          </label>
        </div>
      </div>
    </div>
  );
}
