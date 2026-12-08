import React, { useEffect, useState } from 'react';
import { Check, Copy, Download, Smartphone, WifiOff, X } from 'lucide-react';
import type { Language } from '../types';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

declare global {
  interface Window {
    __pwaInstallPrompt?: BeforeInstallPromptEvent | null;
  }
}

function getStoredPrompt(): BeforeInstallPromptEvent | null {
  if (typeof window === 'undefined') return null;
  return window.__pwaInstallPrompt ?? null;
}

function detectStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: minimal-ui)').matches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true
  );
}

function detectInIframe(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

function detectInAppBrowser(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent || '';
  return /FBAN|FBAV|Instagram|WhatsApp|Line\/|Twitter|Snapchat|WebView|; wv\)/i.test(ua);
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(getStoredPrompt);
  const [isInstalled, setIsInstalled] = useState<boolean>(detectStandalone);
  const [isIOS, setIsIOS] = useState(false);
  const [isAndroid, setIsAndroid] = useState(false);
  const [inIframe, setInIframe] = useState(false);
  const [inAppBrowser, setInAppBrowser] = useState(false);

  useEffect(() => {
    setIsInstalled(detectStandalone());
    setInIframe(detectInIframe());
    setInAppBrowser(detectInAppBrowser());

    const ua = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(ua));
    setIsAndroid(/android/.test(ua));

    // Pick up any prompt captured early in index.html before React mounted
    if (window.__pwaInstallPrompt) {
      setDeferredPrompt(window.__pwaInstallPrompt);
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      const promptEvent = e as BeforeInstallPromptEvent;
      window.__pwaInstallPrompt = promptEvent;
      setDeferredPrompt(promptEvent);
    };

    const handlePromptReady = () => {
      setDeferredPrompt(window.__pwaInstallPrompt ?? null);
    };

    const handleAppInstalled = () => {
      window.__pwaInstallPrompt = null;
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    const mq = window.matchMedia('(display-mode: standalone)');
    const handleDisplayModeChange = (ev: MediaQueryListEvent) => {
      if (ev.matches) {
        setIsInstalled(true);
        setDeferredPrompt(null);
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('pwa-prompt-ready', handlePromptReady);
    window.addEventListener('appinstalled', handleAppInstalled);
    window.addEventListener('pwa-installed', handleAppInstalled);
    mq.addEventListener?.('change', handleDisplayModeChange);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('pwa-prompt-ready', handlePromptReady);
      window.removeEventListener('appinstalled', handleAppInstalled);
      window.removeEventListener('pwa-installed', handleAppInstalled);
      mq.removeEventListener?.('change', handleDisplayModeChange);
    };
  }, []);

  const install = async (): Promise<'accepted' | 'dismissed' | 'unavailable'> => {
    const promptEvent = deferredPrompt || window.__pwaInstallPrompt;
    if (!promptEvent) return 'unavailable';
    try {
      await promptEvent.prompt();
      const { outcome } = await promptEvent.userChoice;
      window.__pwaInstallPrompt = null;
      setDeferredPrompt(null);
      if (outcome === 'accepted') {
        setIsInstalled(true);
        return 'accepted';
      }
      return 'dismissed';
    } catch {
      window.__pwaInstallPrompt = null;
      setDeferredPrompt(null);
      return 'unavailable';
    }
  };

  return {
    isInstallable: Boolean(deferredPrompt),
    isInstalled,
    isIOS,
    isAndroid,
    inIframe,
    inAppBrowser,
    install,
  };
}

export function useOnlineStatus(): boolean {
  const [isOnline, setIsOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true);

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  return isOnline;
}

export const PWAInstallButton: React.FC<{ lang?: Language; compact?: boolean; dark?: boolean }> = ({
  lang = 'en',
  compact = false,
  dark = false,
}) => {
  const { isInstallable, isInstalled, isIOS, isAndroid, inIframe, inAppBrowser, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const [installing, setInstalling] = useState(false);
  const [copied, setCopied] = useState(false);

  if (isInstalled) return null;

  const label =
    lang === 'mr' ? 'अ‍ॅप इन्स्टॉल करा' : lang === 'hi' ? 'ऐप इंस्टॉल करें' : 'Install App';

  const shortLabel =
    lang === 'mr' ? 'इन्स्टॉल' : lang === 'hi' ? 'इंस्टॉल' : 'Install';

  const handleClick = async () => {
    if (isInstallable) {
      setInstalling(true);
      const result = await install();
      setInstalling(false);
      if (result === 'unavailable') {
        setShowGuide(true);
      }
    } else {
      setShowGuide(true);
    }
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        disabled={installing}
        className={`inline-flex items-center gap-1.5 sm:gap-2 rounded-lg font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 ${
          compact ? 'px-2.5 sm:px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'
        } ${
          dark || isInstallable
            ? 'bg-emerald-600 text-white hover:bg-emerald-700'
            : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
        }`}
      >
        <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
        <span className="hidden sm:inline">{installing ? 'Installing...' : label}</span>
        <span className="sm:hidden">{installing ? '...' : shortLabel}</span>
      </button>

      {showGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="w-full max-w-md rounded-xl bg-white border border-slate-200 p-6 text-slate-900 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                  <Smartphone className="w-5 h-5 text-emerald-700" />
                </div>
                <h3 className="text-base font-semibold leading-snug">
                  {lang === 'mr'
                    ? 'Android / मोबाईलवर अ‍ॅप इन्स्टॉल करा'
                    : lang === 'hi'
                    ? 'Android / मोबाइल पर ऐप इंस्टॉल करें'
                    : 'Install NEET Smart App'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {(inIframe || inAppBrowser) && (
              <div className="mt-4 rounded-lg bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900 leading-relaxed">
                {lang === 'mr'
                  ? 'तुम्ही हे अ‍ॅप प्रिव्ह्यू किंवा इन-अ‍ॅप ब्राउझरमध्ये (उदा. WhatsApp) उघडले आहे. थेट Android वर इन्स्टॉल करण्यासाठी खालील लिंक कॉपी करून Google Chrome मध्ये उघडा.'
                  : lang === 'hi'
                  ? 'आपने यह ऐप प्रीव्यू या इन-ऐप ब्राउज़र (जैसे WhatsApp) में खोला है। Android पर सीधे इंस्टॉल करने के लिए नीचे लिंक कॉपी करके Google Chrome में खोलें।'
                  : 'Direct installation is blocked inside preview frames or in-app browsers (like WhatsApp). Copy the link below and open it directly in Google Chrome.'}
              </div>
            )}

            <div className="mt-4 space-y-2.5 text-sm text-slate-700 leading-relaxed">
              {isIOS ? (
                lang === 'mr' ? (
                  <>
                    <p>१. Safari मधील <strong>Share</strong> आयकॉनवर टॅप करा.</p>
                    <p>२. खाली स्क्रोल करून <strong>Add to Home Screen</strong> निवडा.</p>
                    <p>३. <strong>Add</strong> वर क्लिक करा.</p>
                  </>
                ) : (
                  <>
                    <p>1. Tap the <strong>Share</strong> icon in the Safari toolbar.</p>
                    <p>2. Scroll down and select <strong>Add to Home Screen</strong>.</p>
                    <p>3. Tap <strong>Add</strong> to launch NEET Smart like a native mobile app.</p>
                  </>
                )
              ) : lang === 'mr' ? (
                <>
                  <p>१. अ‍ॅपची लिंक <strong>Google Chrome</strong> मध्ये उघडा.</p>
                  <p>२. वर उजवीकडील मेन्यू (<strong>⋮</strong>) वर टॅप करा.</p>
                  <p>३. <strong>Install app</strong> किंवा <strong>Add to Home screen</strong> निवडा.</p>
                  <p>४. <strong>Install</strong> वर क्लिक करताच अ‍ॅप Android फोनवर इन्स्टॉल होईल.</p>
                </>
              ) : lang === 'hi' ? (
                <>
                  <p>1. इस ऐप को <strong>Google Chrome</strong> में खोलें।</p>
                  <p>2. ऊपर दाईं ओर मेन्यू (<strong>⋮</strong>) पर टैप करें।</p>
                  <p>3. <strong>Install app</strong> या <strong>Add to Home screen</strong> चुनें।</p>
                  <p>4. <strong>Install</strong> दबाएँ — ऐप आपके Android फोन पर इंस्टॉल हो जाएगा।</p>
                </>
              ) : (
                <>
                  <p>1. Open this site in <strong>Google Chrome</strong>{isAndroid ? ' on your Android phone' : ''}.</p>
                  <p>2. Tap the browser menu (<strong>⋮</strong>) in the top-right corner.</p>
                  <p>3. Choose <strong>Install app</strong> or <strong>Add to Home screen</strong>.</p>
                  <p>4. Tap <strong>Install</strong> to add NEET Smart to your home screen and app drawer.</p>
                </>
              )}
            </div>

            <div className="mt-5 flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyUrl}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white py-2.5 px-3 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                <span>
                  {copied
                    ? lang === 'mr'
                      ? 'लिंक कॉपी झाली!'
                      : lang === 'hi'
                      ? 'लिंक कॉपी हुई!'
                      : 'Link Copied!'
                    : lang === 'mr'
                    ? 'अ‍ॅप लिंक कॉपी करा'
                    : lang === 'hi'
                    ? 'ऐप लिंक कॉपी करें'
                    : 'Copy App Link'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="flex-1 rounded-lg bg-[#0F172A] py-2.5 px-3 text-xs font-semibold text-white hover:bg-[#16243B] transition-colors cursor-pointer"
              >
                {lang === 'mr' ? 'बंद करा' : lang === 'hi' ? 'बंद करें' : 'Got it'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC<{ lang?: Language }> = ({ lang = 'en' }) => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="fixed bottom-20 md:bottom-4 left-4 z-50 flex items-center gap-2 rounded-lg bg-amber-600 px-3.5 py-2 text-xs font-medium text-white shadow-sm">
      <WifiOff className="w-4 h-4 shrink-0" />
      <span>
        {lang === 'mr'
          ? 'ऑफलाइन मोड — कॅश केलेला अभ्यास उपलब्ध आहे.'
          : lang === 'hi'
          ? 'ऑफ़लाइन मोड — कैश्ड अध्ययन सामग्री उपलब्ध है।'
          : 'Offline mode — Cached study material is available.'}
      </span>
    </div>
  );
};
