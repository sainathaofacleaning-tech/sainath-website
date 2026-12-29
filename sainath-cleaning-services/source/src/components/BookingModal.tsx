import { useEffect, useState, useMemo } from 'react';
import { X, MessageCircle, Check, Copy, ArrowLeft } from 'lucide-react';
import {
  CLEANING_SERVICES,
  TIME_SLOTS,
  buildWhatsAppBookingUrl,
} from '../data/services';

interface BookingModalProps {
  open: boolean;
  initialService: string;
  initialQty?: string;
  onClose: () => void;
}

interface FormErrors {
  name?: string;
  phone?: string;
  qty?: string;
  address?: string;
  date?: string;
  time?: string;
}

export function BookingModal({
  open,
  initialService,
  initialQty = '',
  onClose,
}: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(initialService || 'Sofa Cleaning');
  const [qty, setQty] = useState(initialQty);
  const [address, setAddress] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedBooking, setSubmittedBooking] = useState<{
    url: string;
    message: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) {
      setService(initialService || 'Sofa Cleaning');
      if (initialQty) setQty(initialQty);
      setErrors({});
      setSubmittedBooking(null);
      setCopied(false);
    }
  }, [open, initialService, initialQty]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const selectedServiceObj = useMemo(
    () => CLEANING_SERVICES.find((s) => s.name === service) ?? CLEANING_SERVICES[0],
    [service]
  );

  const todayIso = useMemo(() => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }, []);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, '');
    const nextErrors: FormErrors = {};

    if (!name.trim()) nextErrors.name = 'Please enter your full name.';
    if (cleanPhone.length < 10 || cleanPhone.length > 12) {
      nextErrors.phone = 'Enter a valid 10-digit mobile number.';
    }
    if (!qty.trim()) nextErrors.qty = 'Please specify seats, items, or area.';
    if (!address.trim()) nextErrors.address = 'Please enter your home address.';
    if (!date) nextErrors.date = 'Please select a preferred date.';
    if (!time) nextErrors.time = 'Please choose a time slot.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const result = buildWhatsAppBookingUrl({
      name: name.trim(),
      phone: cleanPhone,
      service,
      qty: qty.trim(),
      address: address.trim(),
      date,
      time,
      notes: notes.trim(),
    });
    setSubmittedBooking(result);
  };

  const handleCopy = async () => {
    if (!submittedBooking) return;
    try {
      await navigator.clipboard.writeText(submittedBooking.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const inputClass =
    'w-full rounded-[10px] border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2.5 font-body text-[15px] text-light-on-surface placeholder:text-light-outline focus:border-deep-navy focus:ring-2 focus:ring-deep-navy/20 focus:outline-none transition-colors';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div
        className="fixed inset-0 bg-deep-navy/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-[20px] bg-light-surface-container-lowest text-light-on-surface shadow-2xl border border-light-outline-variant animate-modal-enter">
        <header className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-5 border-b border-light-outline-variant bg-deep-navy text-on-deep-navy">
          <div>
            <h2 id="booking-modal-title" className="font-headline text-[24px] font-semibold leading-tight">
              Book Your Cleaning Service
            </h2>
            <p className="font-body text-[13px] text-light-on-primary-container mt-0.5">
              Fill in your details to send a request via WhatsApp.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking popup"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-on-deep-navy/10 text-on-deep-navy hover:bg-on-deep-navy/20 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        {submittedBooking ? (
          <div className="p-6 flex flex-col gap-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-whatsapp/10 text-whatsapp flex items-center justify-center shrink-0">
                <Check className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-title text-[18px] font-semibold text-deep-navy">
                  Booking Request Ready
                </h3>
                <p className="font-body text-[14px] text-light-on-surface-variant mt-0.5">
                  Send the prepared message below on WhatsApp so Sainath Cleaning Services can confirm your slot in Ahmedabad.
                </p>
              </div>
            </div>

            <pre className="whitespace-pre-wrap font-mono text-[13px] leading-[20px] bg-light-surface-container-low border border-light-outline-variant rounded-[12px] p-4 text-deep-navy tabular-nums">
              {submittedBooking.message}
            </pre>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={submittedBooking.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-whatsapp text-on-whatsapp font-label text-[15px] font-semibold hover:opacity-95 transition-opacity"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Send on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-deep-navy font-label text-[14px] font-semibold hover:bg-light-surface-container-low transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-whatsapp" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy Details</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant">
              <button
                type="button"
                onClick={() => setSubmittedBooking(null)}
                className="inline-flex items-center gap-1.5 font-label text-[13px] font-semibold text-deep-navy hover:underline cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Edit Details</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="font-label text-[13px] font-semibold text-light-on-surface-variant hover:text-deep-navy cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="p-6 flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold text-deep-navy">Full Name *</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="e.g. Rajesh Patel"
                  className={inputClass}
                />
                {errors.name && (
                  <span role="alert" className="font-body text-[12px] text-light-error">
                    {errors.name}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold text-deep-navy">Mobile Number *</span>
                <input
                  type="tel"
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  placeholder="10-digit mobile number"
                  className={`${inputClass} tabular-nums`}
                />
                {errors.phone && (
                  <span role="alert" className="font-body text-[12px] text-light-error">
                    {errors.phone}
                  </span>
                )}
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold text-deep-navy">Select Service *</span>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className={inputClass}
                >
                  {CLEANING_SERVICES.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.optionLabel}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold text-deep-navy">
                  Number of Seats or Items *
                </span>
                <input
                  type="text"
                  value={qty}
                  onChange={(e) => {
                    setQty(e.target.value);
                    if (errors.qty) setErrors((prev) => ({ ...prev, qty: undefined }));
                  }}
                  placeholder={selectedServiceObj.unitPlaceholder}
                  className={inputClass}
                />
                {errors.qty && (
                  <span role="alert" className="font-body text-[12px] text-light-error">
                    {errors.qty}
                  </span>
                )}
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-semibold text-deep-navy">
                Home Address (Ahmedabad) *
              </span>
              <input
                type="text"
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value);
                  if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
                }}
                placeholder="House/Flat No., Society, Area, Ahmedabad"
                className={inputClass}
              />
              {errors.address && (
                <span role="alert" className="font-body text-[12px] text-light-error">
                  {errors.address}
                </span>
              )}
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold text-deep-navy">Preferred Date *</span>
                <input
                  type="date"
                  min={todayIso}
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                  }}
                  className={`${inputClass} tabular-nums`}
                />
                {errors.date && (
                  <span role="alert" className="font-body text-[12px] text-light-error">
                    {errors.date}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[13px] font-semibold text-deep-navy">Preferred Time *</span>
                <select
                  value={time}
                  onChange={(e) => {
                    setTime(e.target.value);
                    if (errors.time) setErrors((prev) => ({ ...prev, time: undefined }));
                  }}
                  className={inputClass}
                >
                  <option value="">Select time slot</option>
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
                {errors.time && (
                  <span role="alert" className="font-body text-[12px] text-light-error">
                    {errors.time}
                  </span>
                )}
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[13px] font-semibold text-deep-navy">
                Additional Instructions (Optional)
              </span>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Fabric type, specific stains, parking details..."
                className={inputClass}
              />
            </label>

            <p className="font-body text-[13px] leading-[19px] text-light-on-surface-variant bg-light-surface-container-low p-3 rounded-[10px] border border-light-outline-variant">
              Note: Submitting prepares a WhatsApp message with your details. Your booking is confirmed once Sainath Cleaning Services confirms your slot.
            </p>

            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-deep-navy font-label text-[13px] font-semibold hover:bg-light-surface-container-low transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-whatsapp text-on-whatsapp font-label text-[13px] font-semibold hover:opacity-95 transition-opacity cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Continue to WhatsApp</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
