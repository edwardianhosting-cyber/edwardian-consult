'use client';

import { useEffect, useState } from 'react';
import { Download, Smartphone, CheckCircle2 } from 'lucide-react';

export default function AndroidBlockOverlay() {
  const [blocked, setBlocked] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const ua = navigator.userAgent || '';
    const platform = (navigator as any).platform || '';
    const isTouch =
      (navigator.maxTouchPoints || 0) > 0 || 'ontouchstart' in window;

    // iPhone / iPad detection (survives desktop mode: MacIntel + touch)
    const isIOSUA = /iphone|ipad|ipod/i.test(ua);
    const isIOSDesktop = /macintel/i.test(platform) && isTouch;
    const isIOS = isIOSUA || isIOSDesktop;

    // Android detection (survives desktop mode)
    const isAndroidUA = /android/i.test(ua);
    const isAndroidPlatform = /arm|aarch64/i.test(platform);
    const isSmallScreen =
      Math.min(window.screen.width, window.screen.height) <= 820;
    const isPhoneLike = isTouch && isSmallScreen;

    // Block Android phones/tablets in any mode; never block iOS or desktop
    const shouldBlock = !isIOS && (isAndroidUA || isAndroidPlatform || isPhoneLike);
    setBlocked(shouldBlock);
  }, []);

  if (!blocked) return null;

  const handleDownload = () => {
    setDownloading(true);
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-primary-900/95 backdrop-blur-md p-6"
      style={{ touchAction: 'none', overscrollBehavior: 'contain' }}
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl p-8 text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-primary-50 flex items-center justify-center">
          {downloading ? (
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          ) : (
            <Smartphone className="w-10 h-10 text-primary-600" />
          )}
        </div>

        {downloading ? (
          <>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Download Started
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Once the download finishes, open the file from your browser&apos;s downloads or the notification panel to install the app.
            </p>
            <div className="bg-primary-50 rounded-xl p-4 text-left text-xs text-gray-600 space-y-2">
              <p className="font-semibold text-gray-800">To install:</p>
              <p>1. Tap the downloaded <span className="font-medium">edwardian-consult.apk</span> file.</p>
              <p>2. If prompted, allow &quot;Install unknown apps&quot; for your browser.</p>
              <p>3. Tap <span className="font-medium">Install</span> and open the app.</p>
            </div>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Download the App to Continue
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-8">
              To access your dashboard and all learning resources on your Android device, please download and install the Edwardian Educational Consult app.
            </p>
            <a
              href="/downloads/edwardian-consult.apk"
              download
              onClick={handleDownload}
              className="inline-flex items-center justify-center gap-2 w-full px-6 py-4 bg-accent-500 text-primary-900 font-bold rounded-xl hover:bg-accent-400 transition-all shadow-lg text-base"
            >
              <Download className="w-5 h-5" />
              Download App
            </a>
            <p className="text-xs text-gray-400 mt-4">
              This screen cannot be closed. Please download the app to proceed.
            </p>
          </>
        )}
      </div>
    </div>
  );
}