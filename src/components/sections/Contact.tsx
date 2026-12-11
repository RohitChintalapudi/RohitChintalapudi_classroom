import React, { useRef, useState } from 'react';
import {
  Bell,
  Check,
  Copy,
  Download,
  Eraser,
  Mail,
  MapPin,
  Send,
  Trash2,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { HandwrittenHeading } from '../ui/HandwrittenHeading';
import { PinnedNote } from '../ui/PinnedNote';

export const Contact: React.FC = () => {
  const { brand, socialLinks } = PORTFOLIO_DATA;
  const resolvedSocials = Object.values(socialLinks).filter((s) => Boolean(s.url));

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [bellRinging, setBellRinging] = useState(false);

  const guestCanvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const lastRef = useRef<{ x: number; y: number } | null>(null);
  const [guestEraser, setGuestEraser] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(brand.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard fallback
    }
  };

  const handleMailtoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Hello from ${name || 'a visitor'}`);
    const body = encodeURIComponent(
      `${message}\n\n---\nFrom: ${name}\nReply-to: ${email}`
    );
    window.location.href = `mailto:${brand.email}?subject=${subject}&body=${body}`;
  };

  const getPt = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * e.currentTarget.width,
      y: ((e.clientY - rect.top) / rect.height) * e.currentTarget.height,
    };
  };

  const startGuestStroke = (e: React.PointerEvent<HTMLCanvasElement>) => {
    drawingRef.current = true;
    lastRef.current = getPt(e);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const moveGuestStroke = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const canvas = guestCanvasRef.current;
    const ctx = canvas?.getContext('2d');
    const last = lastRef.current;
    if (!ctx || !last) return;

    const pt = getPt(e);
    ctx.save();
    if (guestEraser) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = 20;
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = '#EFD17C';
      ctx.lineWidth = 3;
    }
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(last.x, last.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    ctx.restore();
    lastRef.current = pt;
  };

  const endGuestStroke = () => {
    drawingRef.current = false;
    lastRef.current = null;
  };

  const clearGuestbook = () => {
    const canvas = guestCanvasRef.current;
    if (!canvas) return;
    canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
  };

  const saveGuestbookImage = () => {
    const canvas = guestCanvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'classroom-chalk-mark.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const triggerBell = () => {
    setBellRinging(true);
    window.setTimeout(() => setBellRinging(false), 900);
  };

  return (
    <section aria-labelledby="contact-heading" className="animate-chalk-in">
      <HandwrittenHeading
        chapterNumber="07"
        title="Class Dismissed? Not Yet."
        annotation="Great ideas begin with a conversation"
      />

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left: Contact Info + Compact Guestbook Pad */}
        <div className="space-y-3.5 lg:col-span-6">
          <div className="cartoon-chalk-box space-y-2.5 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <a
                href={`mailto:${brand.email}`}
                className="inline-flex items-center gap-1.5 font-mono-code text-xs font-bold text-[#EFD17C] hover:underline"
              >
                <Mail size={14} />
                <span className="break-all">{brand.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="cartoon-btn inline-flex items-center gap-1 border-[#A9C7B1] bg-[#193F32] px-2.5 py-1 font-mono-code text-[11px] font-bold text-[#F5F0DF]"
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#A9C7B1]">
              <span className="inline-flex items-center gap-1">
                <MapPin size={12} />
                {brand.location}
              </span>
              <a
                href={brand.resumePath}
                download="Rohit_Chintalapudi_Resume.pdf"
                className="inline-flex items-center gap-1 font-semibold text-[#F5F0DF] hover:text-[#EFD17C] hover:underline"
              >
                <Download size={12} />
                Download Resume
              </a>
            </div>

            {resolvedSocials.length > 0 && (
              <div className="flex flex-wrap gap-2.5 border-t-2 border-dashed border-[#A9C7B1]/20 pt-3">
                {resolvedSocials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cartoon-btn inline-flex items-center gap-1.5 border-[#EFD17C] bg-[#193F32] px-3.5 py-1.5 font-mono-code text-xs font-bold text-[#EFD17C] hover:bg-[#EFD17C] hover:text-[#102A22]"
                  >
                    {s.label} ↗
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Guestbook Chalk Sketchpad */}
          <div className="cartoon-chalk-box p-3.5">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <p className="font-note text-base font-bold text-[#EFD17C]">
                Before you leave, leave a little chalk mark:
              </p>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setGuestEraser((p) => !p)}
                  aria-pressed={guestEraser}
                  className={`cartoon-btn inline-flex items-center gap-1 px-2 py-0.5 font-mono-code text-[10px] font-bold ${
                    guestEraser
                      ? 'bg-[#EFD17C] text-[#102A22]'
                      : 'bg-[#193F32] text-[#F5F0DF]'
                  }`}
                >
                  <Eraser size={11} />
                  {guestEraser ? 'Erasing' : 'Erase'}
                </button>
                <button
                  type="button"
                  onClick={clearGuestbook}
                  className="cartoon-btn inline-flex items-center gap-1 bg-[#193F32] px-2 py-0.5 font-mono-code text-[10px] font-bold text-[#F5F0DF]"
                >
                  <Trash2 size={11} />
                  Clear
                </button>
                <button
                  type="button"
                  onClick={saveGuestbookImage}
                  className="cartoon-btn inline-flex items-center gap-1 bg-[#EFD17C] px-2 py-0.5 font-mono-code text-[10px] font-bold text-[#102A22]"
                >
                  <Download size={11} />
                  Save PNG
                </button>
              </div>
            </div>

            <canvas
              ref={guestCanvasRef}
              width={520}
              height={115}
              onPointerDown={startGuestStroke}
              onPointerMove={moveGuestStroke}
              onPointerUp={endGuestStroke}
              onPointerCancel={endGuestStroke}
              aria-label="Guestbook chalk drawing pad"
              className="h-24 w-full touch-none rounded-md border-2 border-dashed border-[#A9C7B1]/50 bg-[#193F32]/80 cursor-crosshair"
            />
            <div className="mt-2 flex items-center justify-between gap-2">
              <span className="font-mono-code text-[10px] text-[#A9C7B1]/75">
                Local sketchpad only · Save PNG to keep.
              </span>
              <button
                type="button"
                onClick={triggerBell}
                className="cartoon-btn inline-flex items-center gap-1.5 bg-[#193F32] px-2.5 py-1 font-note text-sm font-bold text-[#EFD17C]"
              >
                <Bell size={13} className={bellRinging ? 'animate-bell-swing' : ''} />
                <span>{bellRinging ? 'Ding! Thanks!' : 'Ring bell'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Pinned Note Mailto Form */}
        <div className="lg:col-span-6">
          <PinnedNote tilt="right">
            <span className="font-mono-code block text-[10px] font-bold tracking-[0.18em] text-[#795137] uppercase">
              Mailto Note · Opens your email app
            </span>
            <h3 className="font-chalk mt-0.5 text-2xl font-bold text-[#193F32] sm:text-3xl">
              Drop a note on the desk
            </h3>

            <form onSubmit={handleMailtoSubmit} className="mt-2.5 space-y-2.5">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-mono-code block text-[11px] font-bold text-[#285044]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ada Lovelace"
                    className="mt-0.5 w-full border-b-2 border-[#795137]/40 bg-transparent py-1 text-xs font-medium text-[#193F32] placeholder:text-[#795137]/50 focus:border-[#193F32] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-mono-code block text-[11px] font-bold text-[#285044]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-0.5 w-full border-b-2 border-[#795137]/40 bg-transparent py-1 text-xs font-medium text-[#193F32] placeholder:text-[#795137]/50 focus:border-[#193F32] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="font-mono-code block text-[11px] font-bold text-[#285044]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={2}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Let's talk about engineering, AI systems, or an opportunity..."
                  className="mt-0.5 w-full resize-none border-b-2 border-[#795137]/40 bg-transparent py-1 text-xs font-medium text-[#193F32] placeholder:text-[#795137]/50 focus:border-[#193F32] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="cartoon-btn inline-flex w-full items-center justify-center gap-2 bg-[#193F32] px-4 py-2 text-xs font-bold text-[#EFD17C] hover:bg-[#102A22]"
              >
                <Send size={14} />
                <span>Compose in Email App</span>
              </button>
            </form>
          </PinnedNote>
        </div>
      </div>
    </section>
  );
};
