import { useState } from 'react';
import { Phone, MessageCircle, MapPin, Clock, User, Check, Copy } from 'lucide-react';
import { BUSINESS, CLEANING_SERVICES } from '../data/services';

export function ContactView() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('Sofa Cleaning');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [prepared, setPrepared] = useState<{ url: string; text: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (!name.trim() || digits.length < 10) {
      setError('Please enter your name and a valid 10-digit mobile number.');
      return;
    }
    setError('');
    const text = [
      'Hello Sainath Cleaning Services, I have an inquiry:',
      `Name: ${name.trim()}`,
      `Mobile: ${digits}`,
      `Service: ${service}`,
      message.trim() ? `Message: ${message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setPrepared({
      url: `${BUSINESS.whatsappUrl}?text=${encodeURIComponent(text)}`,
      text,
    });
  };

  const handleCopy = async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const inputClass =
    'w-full rounded-[10px] border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-[15px] text-light-on-surface placeholder:text-light-outline focus:border-deep-navy focus:ring-2 focus:ring-deep-navy/20 focus:outline-none';

  return (
    <>
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
            <p className="font-label text-[13px] font-semibold text-light-secondary mb-2">
              Direct Contact · Ahmedabad
            </p>
            <h1 className="font-display text-[36px] leading-[42px] md:text-[50px] md:leading-[56px] font-bold text-deep-navy mb-3">
              Contact Us
            </h1>
            <p className="font-body text-[17px] leading-[26px] text-light-on-surface-variant">
              Call or message Sainath Cleaning Services for bookings, custom quotes for car interiors and blinds, or general inquiries.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-light-surface">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="bg-light-surface-container-lowest rounded-[16px] border border-light-outline-variant p-6 flex flex-col gap-5">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-[10px] bg-navy-tint text-deep-navy flex items-center justify-center shrink-0">
                  <User className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                    Owner
                  </p>
                  <p className="font-title text-[17px] font-semibold text-deep-navy">
                    {BUSINESS.owner}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-[10px] bg-navy-tint text-deep-navy flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={BUSINESS.phoneTel}
                    className="font-mono text-[16px] font-semibold text-deep-navy hover:text-light-secondary tabular-nums"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-[10px] bg-navy-tint text-deep-navy flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                    Address
                  </p>
                  <p className="font-body text-[15px] leading-[22px] text-light-on-surface">
                    {BUSINESS.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-[10px] bg-gold-tint text-on-gold-tint flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-label text-[12px] font-semibold text-light-on-surface-variant">
                    Working Hours
                  </p>
                  <p className="font-body text-[15px] text-light-on-surface">{BUSINESS.hours}</p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={BUSINESS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-whatsapp text-on-whatsapp font-label text-[14px] font-semibold hover:opacity-95 transition-opacity whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={BUSINESS.phoneTel}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-deep-navy text-deep-navy font-label text-[14px] font-semibold hover:bg-navy-tint transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Inquiry Form */}
          <div className="lg:col-span-7 bg-light-surface-container-lowest rounded-[20px] border border-light-outline-variant p-6 md:p-8">
            <h2 className="font-headline text-[26px] font-semibold text-deep-navy mb-1">
              Send a Quick Inquiry
            </h2>
            <p className="font-body text-[14px] text-light-on-surface-variant mb-6">
              Prepare your message in seconds and continue directly on WhatsApp.
            </p>

            {prepared ? (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2 text-whatsapp font-title text-[16px] font-semibold">
                  <Check className="w-5 h-5" aria-hidden="true" />
                  <span>Your WhatsApp message is ready</span>
                </div>
                <pre className="whitespace-pre-wrap font-mono text-[13px] leading-[20px] bg-light-surface-container-low border border-light-outline-variant rounded-[12px] p-4 text-deep-navy tabular-nums">
                  {prepared.text}
                </pre>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={prepared.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-whatsapp text-on-whatsapp font-label text-[14px] font-semibold hover:opacity-95"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Open WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-light-outline-variant text-deep-navy font-label text-[14px] font-semibold hover:bg-light-surface-container-low cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4 text-whatsapp" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Copied' : 'Copy Message'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPrepared(null)}
                    className="font-label text-[13px] font-semibold text-light-on-surface-variant hover:text-deep-navy cursor-pointer ml-auto"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[13px] font-semibold text-deep-navy">
                      Full Name *
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Neha Shah"
                      className={inputClass}
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-[13px] font-semibold text-deep-navy">
                      Mobile Number *
                    </span>
                    <input
                      type="tel"
                      inputMode="numeric"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className={`${inputClass} tabular-nums`}
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-[13px] font-semibold text-deep-navy">
                    Service of Interest
                  </span>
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
                    Message / Details
                  </span>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share sofa seats, room size, vehicle model, or preferred date..."
                    className={inputClass}
                  />
                </label>

                {error && (
                  <p role="alert" className="font-body text-[13px] text-light-error">
                    {error}
                  </p>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-whatsapp text-on-whatsapp font-label text-[15px] font-semibold hover:opacity-95 transition-opacity cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Continue to WhatsApp</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
