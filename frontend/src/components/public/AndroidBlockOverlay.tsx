'use client';

import { useEffect, useState } from 'react';
import { Download, Smartphone } from 'lucide-react';

export default function AndroidBlockOverlay() {
  const [isAndroid, setIsAndroid] = useState(false);

  useEffect(() => {
    const ua = navigator.userAgent || '';
    setIsAndroid(/android/i.test(ua));
  }, []);

  if (!isAndroid) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-primary-900/95 backdrop-blur-md p-6"
      style={{ touchAction: 'none', overscrollBehavior: 'contain' }}
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl p-8 text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-primary-50 flex items-center justify-center">
          <Smartphone className="w-10 h-10 text-primary-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          Download the App to Continue
        </h2>
        <p className="text-gray-600 text-sm leading-relaxed mb-8">
          To access your dashboard and all learning resources on your Android device, please download and install the Edwardian Educational Consult app.
        </p>
        <a
          href="/downloads/edwardian-consult.apk"
          download
          className="inline-flex items-center justify-center gap-2 w-full px-6 py-4 bg-accent-500 text-primary-900 font-bold rounded-xl hover:bg-accent-400 transition-all shadow-lg text-base"
        >
          <Download className="w-5 h-5" />
          Download App
        </a>
        <p className="text-xs text-gray-400 mt-4">
          This screen cannot be closed. Please download the app to proceed.
        </p>
      </div>
    </div>
  );
}