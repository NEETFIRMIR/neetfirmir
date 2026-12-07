import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, QrCode, ShieldCheck, Smartphone } from 'lucide-react';
import type { Language, PlatformSettings } from '../types';

interface Props {
  lang: Language;
  settings: PlatformSettings;
  studentId?: string;
  compact?: boolean;
  initialPlan?: 'MONTHLY' | 'QUARTERLY' | 'YEARLY';
}

export const UpiPaymentCard: React.FC<Props> = ({
  lang,
  settings,
  studentId,
  compact = false,
  initialPlan = 'QUARTERLY',
}) => {
  const [selectedPlan, setSelectedPlan] = useState<'MONTHLY' | 'QUARTERLY' | 'YEARLY'>(initialPlan);
  const [generatedQr, setGeneratedQr] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const upiId = (settings.upiId || '').trim();
  const payeeName = (settings.upiPayeeName || 'NEET Smart Academy').trim();
  const customQr = (settings.upiQrImageDataUrl || '').trim();
  const instructions = (settings.upiPaymentInstructions || '').trim();
  const supportPhone = (settings.upiSupportPhone || '').trim();

  const amount =
    selectedPlan === 'MONTHLY'
      ? settings.monthlyPriceInr
      : selectedPlan === 'YEARLY'
      ? settings.yearlyPriceInr
      : settings.quarterlyPriceInr;

  const upiUri = upiId
    ? `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(payeeName)}&am=${encodeURIComponent(
        String(amount)
      )}&cu=INR&tn=${encodeURIComponent(
        `${studentId ? `${studentId} ` : ''}NEET ${selectedPlan} Plan`.slice(0, 60)
      )}`
    : '';

  useEffect(() => {
    let cancelled = false;
    if (customQr || !upiUri) {
      setGeneratedQr('');
      return;
    }
    QRCode.toDataURL(upiUri, {
      width: 240,
      margin: 2,
      color: { dark: '#0F172A', light: '#FFFFFF' },
    })
      .then((url) => {
        if (!cancelled) setGeneratedQr(url);
      })
      .catch(() => {
        if (!cancelled) setGeneratedQr('');
      });
    return () => {
      cancelled = true;
    };
  }, [upiUri, customQr]);

  const handleCopyUpi = async () => {
    if (!upiId) return;
    try {
      await navigator.clipboard.writeText(upiId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in restricted frame
    }
  };

  if (!upiId && !customQr) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-6 text-sm text-slate-600 flex items-start gap-3">
        <QrCode className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-[#0F172A]">
            {lang === 'mr'
              ? 'UPI पेमेंट तपशील अ‍ॅडमिनकडून लवकरच जोडले जातील'
              : lang === 'hi'
              ? 'UPI भुगतान विवरण एडमिन द्वारा जल्द जोड़े जाएँगे'
              : 'UPI Payment Details Pending Setup'}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {lang === 'mr'
              ? 'प्रीमियम सदस्यत्वासाठी कृपया तुमच्या अ‍ॅडमिनशी संपर्क साधा.'
              : lang === 'hi'
              ? 'प्रीमियम सदस्यता के लिए कृपया अपने एडमिन से संपर्क करें।'
              : 'The administrator has not configured an institute UPI ID or QR code yet. Contact your admin to activate Premium access.'}
          </p>
        </div>
      </div>
    );
  }

  const qrSrc = customQr || generatedQr;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
      <div className="banner-navy-surface text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <QrCode className="w-5 h-5 text-emerald-400 shrink-0" />
          <div>
            <h3 className="text-sm sm:text-base font-bold leading-tight">
              {lang === 'mr'
                ? 'UPI / QR कोडद्वारे शुल्क भरा'
                : lang === 'hi'
                ? 'UPI / QR कोड से शुल्क भुगतान करें'
                : 'Pay Membership Fee via UPI / QR Code'}
            </h3>
            <p className="text-[11px] text-slate-300 mt-0.5">
              GPay · PhonePe · Paytm · BHIM UPI
            </p>
          </div>
        </div>
        {studentId && (
          <span className="text-xs font-mono tabular-nums text-emerald-300">
            ID: {studentId}
          </span>
        )}
      </div>

      <div className={`p-6 grid grid-cols-1 ${compact ? 'md:grid-cols-12' : 'lg:grid-cols-12'} gap-6 items-center`}>
        {/* QR Code Box */}
        <div className={`${compact ? 'md:col-span-5' : 'lg:col-span-4'} flex flex-col items-center justify-center`}>
          <div className="p-3 bg-white border-2 border-slate-200 rounded-2xl shadow-sm">
            {qrSrc ? (
              <img
                src={qrSrc}
                alt={`UPI QR Code for ${payeeName}`}
                className="w-44 h-44 sm:w-48 sm:h-48 object-contain rounded-lg"
              />
            ) : (
              <div className="w-44 h-44 flex items-center justify-center bg-slate-50 text-xs text-slate-400">
                Generating QR...
              </div>
            )}
          </div>
          <p className="mt-2.5 text-xs font-semibold text-[#0F172A] text-center">{payeeName}</p>
          <p className="text-[11px] text-slate-500 text-center">
            {customQr
              ? lang === 'mr'
                ? 'अधिकृत संस्था QR कोड'
                : lang === 'hi'
                ? 'आधिकारिक संस्था QR कोड'
                : 'Official Institute QR Code'
              : lang === 'mr'
              ? `₹${amount} साठी ऑटो-जनरेटेड QR`
              : lang === 'hi'
              ? `₹${amount} के लिए ऑटो-जनरेटेड QR`
              : `Auto-generated for ₹${amount}`}
          </p>
        </div>

        {/* Plan Selector & UPI ID Details */}
        <div className={`${compact ? 'md:col-span-7' : 'lg:col-span-8'} space-y-4`}>
          <div>
            <p className="text-xs font-medium text-slate-500 mb-2">
              {lang === 'mr' ? 'योजना निवडा:' : lang === 'hi' ? 'योजना चुनें:' : 'Select Plan Amount:'}
            </p>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'MONTHLY', label: 'Monthly', price: settings.monthlyPriceInr },
                  { id: 'QUARTERLY', label: 'Quarterly', price: settings.quarterlyPriceInr },
                  { id: 'YEARLY', label: 'Yearly', price: settings.yearlyPriceInr },
                ] as const
              ).map((p) => {
                const active = selectedPlan === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPlan(p.id)}
                    className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-emerald-600 bg-emerald-50 text-[#0F172A]'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <span className="block text-[11px] font-medium text-slate-500">{p.label}</span>
                    <span className="block text-sm sm:text-base font-bold font-mono tabular-nums mt-0.5">
                      ₹{p.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {upiId && (
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[11px] text-slate-500 uppercase tracking-wide font-medium">
                  {lang === 'mr' ? 'अधिकृत UPI ID' : lang === 'hi' ? 'आधिकारिक UPI ID' : 'Official UPI ID'}
                </p>
                <p className="font-mono text-sm sm:text-base font-bold text-[#0F172A] break-all mt-0.5">
                  {upiId}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyUpi}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0F172A] text-white text-xs font-semibold hover:bg-[#16243B] transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>
                    {copied
                      ? lang === 'mr'
                        ? 'कॉपी झाले'
                        : lang === 'hi'
                        ? 'कॉपी हुआ'
                        : 'Copied'
                      : lang === 'mr'
                      ? 'कॉपी करा'
                      : lang === 'hi'
                      ? 'कॉपी करें'
                      : 'Copy UPI'}
                  </span>
                </button>
                <a
                  href={upiUri}
                  className="sm:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#059669] text-white text-xs font-semibold hover:bg-[#047857] transition-colors"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Open App</span>
                </a>
              </div>
            </div>
          )}

          {instructions && (
            <div className="text-xs text-slate-700 bg-emerald-50/70 border border-emerald-200 rounded-xl p-3.5 leading-relaxed">
              <strong className="font-semibold text-emerald-900 block mb-0.5">
                {lang === 'mr' ? 'अ‍ॅडमिन सूचना:' : lang === 'hi' ? 'एडमिन निर्देश:' : 'Payment Instructions:'}
              </strong>
              {instructions}
            </div>
          )}

          <div className="flex items-start gap-2 text-xs text-slate-500 pt-1">
            <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              {lang === 'mr'
                ? `पेमेंट पूर्ण झाल्यावर तुमचा Student ID${studentId ? ` (${studentId})` : ''} आणि UTR / स्क्रीनशॉट अ‍ॅडमिनकडे पाठवा.${supportPhone ? ` संपर्क: ${supportPhone}` : ''} पडताळणीनंतर तुमचा प्रीमियम प्लॅन सुरू केला जाईल.`
                : lang === 'hi'
                ? `भुगतान के बाद अपना Student ID${studentId ? ` (${studentId})` : ''} और UTR / स्क्रीनशॉट एडमिन को भेजें।${supportPhone ? ` संपर्क: ${supportPhone}` : ''} सत्यापन के बाद प्रीमियम प्लान सक्रिय होगा।`
                : `After completing payment, share your screenshot / UTR reference and Student ID${studentId ? ` (${studentId})` : ''} with the administrator.${supportPhone ? ` Contact / WhatsApp: ${supportPhone}.` : ''} Premium unlocks after verification.`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
