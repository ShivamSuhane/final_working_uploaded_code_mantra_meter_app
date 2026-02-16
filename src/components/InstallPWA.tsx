import { useInstallPWA } from '../hooks/useInstallPWA';
import { useState } from 'react';

export function InstallPWA() {
  const { isInstallable, installApp, dismissPrompt } = useInstallPWA();
  const [isVisible, setIsVisible] = useState(true);

  if (!isInstallable || !isVisible) return null;

  return (
    <>
      {/* Background Overlay */}
      <div className="fixed inset-0 bg-black/40 z-[9998]" />

      {/* Install Popup */}
      <div className="fixed bottom-0 left-0 right-0 z-[9999] p-4">
        <div className="max-w-md mx-auto bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-6 border border-gray-200 dark:border-slate-700">
          
          {/* Icon & Title */}
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center text-3xl">
              📿
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                App Install Karein
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Home screen pe add karein
              </p>
            </div>
          </div>

          {/* Benefits */}
          <div className="space-y-2 mb-5">
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
              <span className="text-green-500">✓</span>
              <span>Bina browser ke directly kholein</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
              <span className="text-green-500">✓</span>
              <span>Offline bhi kaam karega</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
              <span className="text-green-500">✓</span>
              <span>Fast aur smooth experience</span>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => {
                setIsVisible(false);
                dismissPrompt();
              }}
              className="flex-1 py-3 px-4 rounded-xl border border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
            >
              Baad Mein
            </button>
            <button
              onClick={installApp}
              className="flex-1 py-3 px-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold transition-colors flex items-center justify-center gap-2"
            >
              📲 Install
            </button>
          </div>
        </div>
      </div>
    </>
  );
}