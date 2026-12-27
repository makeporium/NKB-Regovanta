import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, CheckCircle2, ArrowUpRight, AlertCircle } from "lucide-react";
import { CountryCodeSelect } from "@/components/site/CountryCodeSelect";
import { WHATSAPP_NUMBER } from "@/lib/enquiryOptions";
import {
  combinePhoneForSync,
  syncWhatsAppLeadPayload,
  WHATSAPP_OPT_IN_TEXT,
} from "@/lib/whatsappLeadSync";

interface WhatsAppWidgetProps {
  enabled?: boolean;
  phoneNumber?: string;
  greeting?: string;
}

const TOPICS = [
  "CDSCO India Registration / Licensing",
  "US FDA 510(k) / US Agent",
  "EU MDR / IVDR CE Marking",
  "ISO 13485 QMS / MDSAP",
  "General Regulatory Enquiry",
];

function cleanWhatsAppDigits(raw?: string): string {
  const digits = (raw || WHATSAPP_NUMBER).replace(/\D/g, "");
  return digits.length >= 8 ? digits : WHATSAPP_NUMBER;
}

export function WhatsAppWidget({
  enabled = true,
  phoneNumber = WHATSAPP_NUMBER,
  greeting = "Hello! Need help with CDSCO, US FDA, EU MDR/IVDR, or ISO 13485?",
}: WhatsAppWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [topic, setTopic] = useState<string>(TOPICS[0] ?? "General Regulatory Enquiry");
  const [customNote, setCustomNote] = useState("");
  const [visitorName, setVisitorName] = useState("");
  const [nameError, setNameError] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [visitorPhone, setVisitorPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [saveForUpdates, setSaveForUpdates] = useState(true);
  const [savedNotice, setSavedNotice] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onOtherWidgetOpen = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail !== "whatsapp") setIsOpen(false);
    };
    window.addEventListener("nkb:floating-widget-open", onOtherWidgetOpen);
    return () => window.removeEventListener("nkb:floating-widget-open", onOtherWidgetOpen);
  }, []);

  if (!enabled) return null;

  const digits = cleanWhatsAppDigits(phoneNumber);
  const fullPhone = combinePhoneForSync(visitorPhone, countryCode);
  const phoneDigitsCount = fullPhone.replace(/\D/g, "").length;
  const localDigitsCount = visitorPhone.replace(/\D/g, "").length;
  const isNameValid = visitorName.trim().length >= 2;
  const isPhoneValid = localDigitsCount >= 6 && phoneDigitsCount >= 8 && phoneDigitsCount <= 15;

  const composedText = [
    "Hello NKB Regovanta,",
    `I am enquiring about: ${topic}.`,
    visitorName.trim() ? `Name: ${visitorName.trim()}` : "",
    isPhoneValid ? `WhatsApp/Phone: ${fullPhone}` : "",
    customNote.trim() ? `Details: ${customNote.trim()}` : "",
  ]
    .filter(Boolean)
    .join(" ");

  const waHref = `https://wa.me/${digits}?text=${encodeURIComponent(composedText)}`;

  const handleToggle = () => {
    const next = !isOpen;
    setIsOpen(next);
    setSavedNotice(false);
    setNameError("");
    setPhoneError("");
    if (next) {
      window.dispatchEvent(new CustomEvent("nkb:floating-widget-open", { detail: "whatsapp" }));
    }
  };

  const handleWhatsAppLaunch = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isNameValid) {
      e.preventDefault();
      e.stopPropagation();
      setNameError("Please enter your name before starting chat.");
      nameInputRef.current?.focus();
      return;
    }

    if (!isPhoneValid) {
      e.preventDefault();
      e.stopPropagation();
      setPhoneError("Please enter a valid WhatsApp / phone number (6–15 digits).");
      phoneInputRef.current?.focus();
      return;
    }

    setNameError("");
    setPhoneError("");
    const interestSummary = customNote.trim()
      ? `${topic} — ${customNote.trim()}`
      : topic;

    try {
      const res = await syncWhatsAppLeadPayload({
        name: visitorName.trim() || undefined,
        phone: visitorPhone.trim(),
        countryCode,
        service_interest: interestSummary,
        message: customNote.trim() || undefined,
        source: "whatsapp_widget",
        page_path: typeof window !== "undefined" ? window.location.pathname : "/",
        opted_in: saveForUpdates,
        consent_text: saveForUpdates ? WHATSAPP_OPT_IN_TEXT : undefined,
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !json?.ok) {
        setSavedNotice(false);
        setPhoneError(json?.error || "Could not save query to dashboard (check Supabase RLS SQL).");
        return;
      }
      setSavedNotice(true);
    } catch {
      setSavedNotice(false);
      setPhoneError("Network error saving query to dashboard.");
    }
  };

  return (
    <div
      data-location="whatsapp_widget"
      className={`fixed right-4 sm:right-6 flex flex-col items-end transition-[bottom] duration-200 ${
        isOpen ? "z-[75]" : "z-[68]"
      }`}
      style={{
        bottom: isOpen
          ? "calc(1.5rem + var(--cookie-banner-height, 0px))"
          : "calc(5.75rem + var(--cookie-banner-height, 0px))",
      }}
    >
      {isOpen && (
        <div className="mb-3 w-[calc(100vw-2rem)] sm:w-[350px] max-w-[350px] max-h-[calc(100dvh-6rem-var(--cookie-banner-height,0px))] overflow-y-auto rounded-xl border border-emerald-900/15 bg-white shadow-2xl animate-in slide-in-from-bottom-4 fade-in duration-200">
          <div className="bg-[#0b2545] px-4 py-3.5 text-white flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold leading-tight text-white">WhatsApp Regulatory Desk</h3>
                <p className="text-[11px] text-emerald-300 mt-0.5 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 inline-block" />
                  Official business line • +{digits}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close WhatsApp chat"
              className="text-white/75 hover:text-white transition-colors p-0.5"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-4 space-y-3 bg-slate-50/70">
            <div className="rounded-lg rounded-tl-none border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-700 leading-relaxed shadow-2xs">
              {greeting}
            </div>

            <div className="space-y-1">
              <label htmlFor="wa-topic" className="block text-[11px] font-bold uppercase tracking-wider text-navy/70">
                Topic
              </label>
              <select
                id="wa-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-600"
              >
                {TOPICS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="wa-name" className="block text-[11px] font-bold uppercase tracking-wider text-navy/70 mb-1">
                Your Name *
              </label>
              <input
                ref={nameInputRef}
                id="wa-name"
                type="text"
                required
                aria-required="true"
                value={visitorName}
                onChange={(e) => {
                  setVisitorName(e.target.value);
                  if (nameError) setNameError("");
                }}
                placeholder="Enter your full name"
                className={`w-full rounded-md border bg-white px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none ${
                  nameError
                    ? "border-rose-500 focus:border-rose-500 ring-1 ring-rose-500"
                    : "border-slate-200 focus:border-emerald-600"
                }`}
              />
              {nameError && (
                <p className="mt-1 flex items-center gap-1 text-[11px] font-medium text-rose-600">
                  <AlertCircle className="h-3 w-3 shrink-0" />
                  <span>{nameError}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="wa-phone" className="block text-[11px] font-bold uppercase tracking-wider text-navy/70 mb-1">
                WhatsApp Number *
              </label>
              <div className="flex gap-2 items-stretch h-[36px]">
                <CountryCodeSelect
                  name="wa_country_code"
                  value={countryCode}
                  onChange={(val) => setCountryCode(val)}
                />
                <input
                  ref={phoneInputRef}
                  id="wa-phone"
                  type="tel"
                  required
                  aria-required="true"
                  value={visitorPhone}
                  onChange={(e) => {
                    setVisitorPhone(e.target.value);
                    if (phoneError) setPhoneError("");
                  }}
                  placeholder="9876543210"
                  className={`w-full rounded-md border bg-white px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none h-full ${
                    phoneError
                      ? "border-rose-500 focus:border-rose-500 ring-1 ring-rose-500"
                      : "border-slate-200 focus:border-emerald-600"
                  }`}
                />
              </div>
              {phoneError && (
                <p className="mt-1 flex items-center gap-1 text-[11px] font-medium text-rose-600">
                  <AlertCircle className="h-3 w-3 shrink-0" />
                  <span>{phoneError}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="wa-note" className="block text-[11px] font-semibold text-navy/70 mb-1">
                Brief Message
              </label>
              <textarea
                id="wa-note"
                rows={2}
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="Device type, target market, or question..."
                className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-emerald-600 focus:outline-none resize-none"
              />
            </div>

            <label className="flex items-start gap-2 text-[11px] text-slate-600 leading-snug cursor-pointer">
              <input
                type="checkbox"
                checked={saveForUpdates}
                onChange={(e) => setSaveForUpdates(e.target.checked)}
                className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-emerald-600"
              />
              <span>Opt in to receive regulatory updates and enquiry follow-ups via WhatsApp.</span>
            </label>

            {savedNotice && (
              <div className="flex items-center gap-1.5 rounded-md bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 text-[11px] font-medium text-emerald-800">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                <span>WhatsApp query logged to your dashboard.</span>
              </div>
            )}

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppLaunch}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#16a34a] px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#15803d] transition-colors"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Start WhatsApp Chat</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
            </a>
          </div>
        </div>
      )}

      {!isOpen && (
        <button
          type="button"
          onClick={handleToggle}
          aria-label="Open WhatsApp Chat"
          title="Chat on WhatsApp"
          className="group flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl hover:bg-[#1ebe5d] transition-transform hover:scale-105 active:scale-95"
        >
          <svg
            viewBox="0 0 32 32"
            className="h-7 w-7 fill-current"
            aria-hidden="true"
          >
            <path d="M16.004 3C8.832 3 3 8.832 3 16.004c0 2.29.598 4.525 1.735 6.497L3 29l6.68-1.752a12.95 12.95 0 0 0 6.324 1.648h.005C23.176 28.896 29 23.064 29 15.892 29 8.832 23.176 3 16.004 3zm0 23.694h-.004a10.75 10.75 0 0 1-5.48-1.5l-.393-.233-3.964 1.04 1.058-3.864-.256-.407a10.756 10.756 0 0 1-1.648-5.726c0-5.94 4.832-10.773 10.785-10.773 2.878 0 5.584 1.122 7.619 3.158a10.71 10.71 0 0 1 3.154 7.624c0 5.942-4.835 10.681-10.871 10.681zm5.915-8.042c-.324-.162-1.918-.946-2.215-1.054-.297-.108-.513-.162-.73.162-.216.324-.838 1.054-1.027 1.27-.189.217-.378.244-.702.082-.324-.162-1.368-.504-2.606-1.608-.963-.86-1.613-1.922-1.802-2.246-.189-.324-.02-.499.142-.66.146-.145.324-.378.486-.567.162-.189.216-.324.324-.54.108-.217.054-.406-.027-.568-.081-.162-.73-1.758-1-2.407-.263-.632-.53-.546-.73-.556l-.622-.011c-.216 0-.567.081-.864.405-.297.324-1.135 1.109-1.135 2.704s1.162 3.136 1.324 3.352c.162.217 2.287 3.492 5.54 4.896.774.334 1.378.534 1.849.683.777.247 1.484.212 2.043.129.623-.093 1.918-.784 2.188-1.542.27-.757.27-1.406.189-1.541-.081-.135-.297-.216-.621-.378z" />
          </svg>
        </button>
      )}
    </div>
  );
}
