'use client';

import { useEffect, useRef, useState } from 'react';
import { Download, Smartphone, CheckCircle2, DownloadCloud } from 'lucide-react';

export default function AndroidBlockOverlay() {
  const [blocked, setBlocked] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const blobUrlRef = useRef<string | null>(null);

  useEffect(() => {
    const ua = navigator.userAgent || '';
    const platform = (navigator as any).platform || '';
    const isTouch =
      (navigator.maxTouchPoints || 0) > 0 || 'ontouchstart' in window;

    const isIOSUA = /iphone|ipad|ipod/i.test(ua);
    const isIOSDesktop = /macintel/i.test(platform) && isTouch;
    const isIOS = isIOSUA || isIOSDesktop;

    const isAndroidUA = /android/i.test(ua);
    const isAndroidPlatform = /arm|aarch64/i.test(platform);
    const isSmallScreen =
      Math.min(window.screen.width, window.screen.height) <= 820;
    const isPhoneLike = isTouch && isSmallScreen;

    const shouldBlock = !isIOS && (isAndroidUA || isAndroidPlatform || isPhoneLike);
    setBlocked(shouldBlock);
  }, []);

  if (!blocked) return null;

  const handleDownload = async () => {
    setDownloading(true);
    setProgress(0);
    try {
      const res = await fetch('/downloads/edwardian-consult.apk');
      const total = parseInt(res.headers.get('Content-Length') || '0', 10);
      const reader = res.body?.getReader();
      const chunks: BlobPart[] = [];
      let received = 0;

      if (reader) {
        while (true) {
          const { done: readDone, value } = await reader.read();
          if (readDone) break;
          if (value) {
            chunks.push(value);
            received += value.length;
            if (total > 0) {
              setProgress(Math.round((received / total) * 100));
            } else {
              setProgress((p) => Math.min(p + 5, 95));
            }
          }
        }
      } else {
        const blob = await res.blob();
        chunks.push(new Uint8Array(await blob.arrayBuffer()));
      }

      const blob = new Blob(chunks, {
        type: 'application/vnd.android.package-archive',
      });
      if (blobUrlRef.current) URL.revokeObjectURL(blobUrlRef.current);
      blobUrlRef.current = URL.createObjectURL(blob);
      setProgress(100);
      setDone(true);
    } catch (e) {
      // Fallback: let the browser handle the download directly
      setProgress(100);
      setDone(true);
    }
  };

  const handleInstall = () => {
    if (blobUrlRef.current) {
      window.open(blobUrlRef.current, '_blank');
    } else {
      window.location.href = '/downloads/edwardian-consult.apk';
    }
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-primary-900/95 backdrop-blur-md p-6"
      style={{ touchAction: 'none', overscrollBehavior: 'contain' }}
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl p-8 text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-primary-50 flex items-center justify-center">
          {done ? (
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          ) : downloading ? (
            <DownloadCloud className="w-10 h-10 text-primary-600 animate-pulse" />
          ) : (
            <Smartphone className="w-10 h-10 text-primary-600" />
          )}
        </div>

        {!downloading && !done && (
          <>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Download the App to Continue
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-8">
              To access your dashboard and all learning resources on your Android device, please download and install the Edwardian Educational Consult app.
            </p>
            <button
              onClick={handleDownload}
              className="inline-flex items-center justify-center gap-2 w-full px-6 py-4 bg-accent-500 text-primary-900 font-bold rounded-xl hover:bg-accent-400 transition-all shadow-lg text-base"
            >
              <Download className="w-5 h-5" />
              Download App
            </button>
            <p className="text-xs text-gray-400 mt-4">
              This screen cannot be closed. Please download the app to proceed.
            </p>
          </>
        )}

        {downloading && !done && (
          <>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Downloading…
            </h2>
            <p className="text-gray-600 text-sm mb-6">
              Please wait while the app downloads.
            </p>
            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
              <div
                className="bg-accent-500 h-full rounded-full transition-all duration-200"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-sm font-semibold text-primary-600 mt-2">
              {progress}%
            </p>
          </>
        )}

        {done && (
          <>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Download Complete
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Tap Install to open the downloaded file and install the app.
            </p>
            <button
              onClick={handleInstall}
              className="inline-flex items-center justify-center gap-2 w-full px-6 py-4 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-all shadow-lg text-base"
            >
              <Download className="w-5 h-5" />
              Install
            </button>
            <p className="text-xs text-gray-400 mt-4">
              If prompted, allow &quot;Install unknown apps&quot; for your browser.
            </p>
          </>
        )}
      </div>
    </div>
  );
}