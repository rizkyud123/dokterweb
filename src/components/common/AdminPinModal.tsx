import React, { useState, useEffect, useRef } from 'react';
import { Lock, KeyRound, CheckCircle2, AlertCircle, X, ShieldCheck, ArrowRight, Delete } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DokterWebLogo } from '../DokterWebLogo';

interface AdminPinModalProps {
  isOpen: boolean;
  onSuccess: () => void;
  onClose: () => void;
}

const CORRECT_PIN = '070600';

export const AdminPinModal: React.FC<AdminPinModalProps> = ({
  isOpen,
  onSuccess,
  onClose,
}) => {
  const [pin, setPin] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [isShaking, setIsShaking] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setPin('');
      setError(null);
      setIsSuccess(false);
      setIsShaking(false);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 150);
    }
  }, [isOpen]);

  const handleKeyPress = (num: string) => {
    if (pin.length < 6) {
      const nextPin = pin + num;
      setPin(nextPin);
      setError(null);
      if (nextPin.length === 6) {
        verifyPin(nextPin);
      }
    }
  };

  const handleBackspace = () => {
    setPin((prev) => prev.slice(0, -1));
    setError(null);
  };

  const handleClear = () => {
    setPin('');
    setError(null);
  };

  const verifyPin = (candidatePin: string) => {
    if (candidatePin === CORRECT_PIN) {
      setIsSuccess(true);
      setError(null);
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 600);
    } else {
      setIsShaking(true);
      setError('PIN Admin salah! Silakan coba lagi.');
      setTimeout(() => {
        setIsShaking(false);
        setPin('');
      }, 700);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key >= '0' && e.key <= '9') {
      e.preventDefault();
      handleKeyPress(e.key);
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      handleBackspace();
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
        onClick={onClose}
        onKeyDown={handleKeyDown}
        tabIndex={0}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-3xl shadow-2xl border border-sky-100 dark:border-slate-800 overflow-hidden relative transition-colors"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Yellow & Sky Accent Bar */}
          <div className="h-2 bg-gradient-to-r from-sky-500 via-yellow-400 to-sky-600" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="p-6 sm:p-7 text-center space-y-5">
            
            {/* Logo and Icon Header */}
            <div className="flex flex-col items-center gap-3">
              <div className="relative">
                <div className="w-16 h-16 p-2 rounded-2xl bg-sky-50 dark:bg-slate-800 border border-sky-200 dark:border-slate-700 flex items-center justify-center shadow-xs">
                  <DokterWebLogo className="w-full h-full" showText={false} variant="light" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-yellow-400 text-slate-900 border-2 border-white dark:border-slate-900 flex items-center justify-center shadow-sm">
                  <Lock className="w-3.5 h-3.5" />
                </div>
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">
                  Autentikasi Akses Admin
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Masukkan PIN 6-digit untuk membuka Dashboard & CMS
                </p>
              </div>
            </div>

            {/* Hidden Input for Mobile Keyboard */}
            <input
              ref={inputRef}
              type="password"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={6}
              value={pin}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, '').slice(0, 6);
                setPin(val);
                if (val.length === 6) verifyPin(val);
              }}
              className="sr-only"
              autoFocus
            />

            {/* 6-Pin Visual Dots / Boxes with Shake animation */}
            <motion.div 
              animate={isShaking ? { x: [-10, 10, -8, 8, -4, 4, 0] } : {}}
              transition={{ duration: 0.5 }}
              className="flex justify-center items-center gap-2.5 my-2"
              onClick={() => inputRef.current?.focus()}
            >
              {[0, 1, 2, 3, 4, 5].map((index) => {
                const isFilled = pin.length > index;
                const isCurrent = pin.length === index;
                return (
                  <div
                    key={index}
                    className={`w-10 h-12 rounded-xl flex items-center justify-center text-lg font-mono font-extrabold transition-all border-2 ${
                      isSuccess
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                        : isFilled
                        ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/60 text-sky-900 dark:text-sky-300 shadow-xs'
                        : isCurrent
                        ? 'border-yellow-400 bg-white dark:bg-slate-800 ring-2 ring-yellow-400/20'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-transparent'
                    }`}
                  >
                    {isFilled ? (
                      <span className="w-3 h-3 rounded-full bg-sky-600 dark:bg-sky-400 inline-block" />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600 inline-block" />
                    )}
                  </div>
                );
              })}
            </motion.div>

            {/* Error or Success feedback message */}
            <div className="h-5 flex items-center justify-center text-xs">
              {isSuccess ? (
                <span className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1 animate-pulse">
                  <CheckCircle2 className="w-4 h-4" /> PIN Benar! Membuka Admin...
                </span>
              ) : error ? (
                <span className="text-rose-600 dark:text-rose-400 font-bold flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" /> {error}
                </span>
              ) : (
                <span className="text-slate-400 dark:text-slate-500 text-[11px]">
                  Klik angka di bawah atau ketik di keyboard
                </span>
              )}
            </div>

            {/* On-Screen Numeric Keypad */}
            <div className="grid grid-cols-3 gap-2.5 max-w-[260px] mx-auto pt-1">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => handleKeyPress(num)}
                  className="h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 active:bg-sky-100 border border-slate-200 dark:border-slate-700 hover:border-sky-300 text-slate-800 dark:text-white font-bold text-base transition-all shadow-2xs active:scale-95 flex items-center justify-center cursor-pointer"
                >
                  {num}
                </button>
              ))}
              
              <button
                type="button"
                onClick={handleClear}
                className="h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 active:bg-slate-200 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 text-xs font-semibold transition-all active:scale-95 flex items-center justify-center cursor-pointer"
              >
                Reset
              </button>

              <button
                type="button"
                onClick={() => handleKeyPress('0')}
                className="h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 active:bg-sky-100 border border-slate-200 dark:border-slate-700 hover:border-sky-300 text-slate-800 dark:text-white font-bold text-base transition-all shadow-2xs active:scale-95 flex items-center justify-center cursor-pointer"
              >
                0
              </button>

              <button
                type="button"
                onClick={handleBackspace}
                className="h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/40 active:bg-rose-100 border border-slate-200 dark:border-slate-700 hover:border-rose-300 text-slate-600 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 transition-all active:scale-95 flex items-center justify-center cursor-pointer"
                title="Hapus Digit Terakhir"
              >
                <Delete className="w-5 h-5" />
              </button>
            </div>

            {/* Bottom Hint */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-center gap-1 text-[11px] text-slate-400 dark:text-slate-500">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-500" />
              <span>Panel Khusus Pengelola Dokter Web</span>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
