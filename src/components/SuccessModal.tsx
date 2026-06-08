import { Check } from 'lucide-react';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content: string; // React-safe string or structured html
}

export default function SuccessModal({ isOpen, onClose, title, content }: SuccessModalProps) {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300"
      id="success-modal"
    >
      <div 
        className="bg-white rounded-[2.5rem] border-8 border-sky-200 p-6 md:p-8 max-w-md w-full text-center relative shadow-2xl transition-transform duration-300 transform scale-100"
        id="modal-card"
      >
        {/* Animated Checkmark Indicator */}
        <div className="w-24 h-24 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
          <svg viewBox="0 0 100 100" className="w-16 h-16 fill-transparent">
            {/* Soft Checkmark */}
            <path 
              d="M20 50 L40 70 L80 30" 
              stroke="#0ea5e9" 
              strokeWidth="12" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Modal Title */}
        <h4 className="text-2xl md:text-3xl font-black text-slate-800 mb-2">
          {title}
        </h4>

        {/* Modal Description */}
        <div 
          className="text-slate-600 font-bold mb-6 text-sm md:text-base leading-relaxed text-left bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1"
          dangerouslySetInnerHTML={{ __html: content }}
        />

        {/* Confirm Action Button */}
        <button 
          onClick={onClose}
          className="w-full bg-amber-400 hover:bg-amber-500 text-slate-950 text-lg py-4 rounded-2xl font-black shadow-[0_4px_0_#d97706] active:translate-y-1 active:shadow-none transition-all cursor-pointer"
        >
          확인했습니다! 👍
        </button>
      </div>
    </div>
  );
}
