import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';

interface BookLesson {
  number: string;
  title: string;
  quote: string;
  body: string;
  takeaway: string;
}

const BOOK_LESSONS: BookLesson[] = [
  {
    number: '01',
    title: 'Build for Humans, Not Just Machines',
    quote: '"Code is compiled by machines, but lived by people."',
    body: 'Every millisecond of latency, every confusing button, and every thoughtful error message affects a real person. Great engineers start with empathy before choosing a database or framework.',
    takeaway: 'Humanity first: ask who your software helps and how it respects their time.',
  },
  {
    number: '02',
    title: 'Curiosity Outlasts Every Framework',
    quote: '"Tools change every two years; fundamentals compound forever."',
    body: 'Languages and libraries come and go, but understanding data structures, systems, and how things work under the hood lets you learn anything quickly and fearlessly.',
    takeaway: 'Stay a lifelong student — ask "why" until the abstraction makes sense.',
  },
  {
    number: '03',
    title: 'Simplicity Is the Hardest Engineering',
    quote: '"Anyone can build something complex; it takes care to make it clear."',
    body: 'Clever code is hard to debug at 2 AM. Clear, modular, readable systems scale both in performance and in the hands of every teammate who reads them after you.',
    takeaway: 'Write code as a letter to the next human who will maintain it.',
  },
  {
    number: '04',
    title: 'Integrity When Nobody Is Watching',
    quote: '"Reliability is a quiet form of respect."',
    body: 'Handling edge cases, writing honest tests, protecting user privacy, and admitting when you do not know something build trust that no shortcut can ever earn.',
    takeaway: 'Do the right thing in the small commits; it defines your craft.',
  },
  {
    number: '05',
    title: 'Lift Others as You Climb',
    quote: '"A classroom grows brighter when everyone shares the chalk."',
    body: 'Document what you learned, review pull requests with kindness, and mentor someone a step behind you. Knowledge is the only resource that multiplies when given away.',
    takeaway: 'Every line of code — and every act of kindness — is a lesson in creation.',
  },
];

export const InteractiveBook: React.FC<{ onClose: () => void }> = ({
  onClose,
}) => {
  const [coverOpen, setCoverOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(0); // 0..4
  const [dragProgress, setDragProgress] = useState(0); // -1..1 during drag
  const [isDragging, setIsDragging] = useState(false);

  const dragStartX = useRef<number | null>(null);

  // Start closed, then swing open like a real hardcover book
  useEffect(() => {
    const timer = window.setTimeout(() => setCoverOpen(true), 160);
    return () => window.clearTimeout(timer);
  }, []);

  const goNext = () => {
    if (currentPage < BOOK_LESSONS.length - 1) {
      setCurrentPage((p) => p + 1);
    }
  };

  const goPrev = () => {
    if (currentPage > 0) {
      setCurrentPage((p) => p - 1);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!coverOpen) return;
    dragStartX.current = e.clientX;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    const clamped = Math.max(-1, Math.min(1, dx / 240));
    setDragProgress(clamped);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    if (dragProgress < -0.22 && currentPage < BOOK_LESSONS.length - 1) {
      setCurrentPage((p) => p + 1);
    } else if (dragProgress > 0.22 && currentPage > 0) {
      setCurrentPage((p) => p - 1);
    }
    setIsDragging(false);
    setDragProgress(0);
    dragStartX.current = null;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-stage-title"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl select-none"
        style={{ perspective: '2000px' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Book Base (Back Cover + Page Stack) */}
        <div className="relative mx-auto h-[430px] max-h-[76dvh] w-full max-w-[480px] rounded-r-xl rounded-l-sm border-4 border-[#2D1A0E] bg-[#653F26] p-2.5 shadow-[10px_14px_0_rgba(0,0,0,0.6)] sm:h-[450px]">
          {/* Pages Stack (0..4) */}
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative h-full w-full cursor-grab touch-none active:cursor-grabbing"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {BOOK_LESSONS.map((lesson, idx) => {
              const isFlipped = idx < currentPage;
              const isActive = idx === currentPage;

              let rotateY = isFlipped ? -175 : 0;
              if (isDragging) {
                if (isActive && dragProgress < 0) {
                  rotateY = dragProgress * 170;
                } else if (idx === currentPage - 1 && dragProgress > 0) {
                  rotateY = -175 + dragProgress * 170;
                }
              }

              const zIndex = isFlipped
                ? idx + 1
                : BOOK_LESSONS.length - idx + 10;

              return (
                <div
                  key={lesson.number}
                  style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    bottom: 0,
                    left: 0,
                    zIndex,
                    transformOrigin: 'left center',
                    transformStyle: 'preserve-3d',
                    transform: `rotateY(${rotateY}deg)`,
                    transition: isDragging
                      ? 'none'
                      : 'transform 1.25s cubic-bezier(0.25, 0.1, 0.25, 1)',
                  }}
                >
                  {/* Front of the Paper Page */}
                  <article
                    style={{
                      position: 'absolute',
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                      backfaceVisibility: 'hidden',
                    }}
                    className="notebook-sheet flex flex-col justify-between overflow-hidden rounded-r-lg rounded-l-xs p-4 pl-8 shadow-[inset_10px_0_18px_rgba(58,34,19,0.12)] sm:p-5 sm:pl-9"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b-2 border-[#795137]/25 pb-1.5">
                        <span className="font-mono-code text-[10px] font-bold tracking-widest text-[#795137] uppercase">
                          Lesson {lesson.number} / 05
                        </span>
                        <span className="font-note text-xs text-[#795137]">
                          Drag or click arrows to turn →
                        </span>
                      </div>

                      <h3
                        id={isActive ? 'book-stage-title' : undefined}
                        className="font-chalk mt-2.5 text-2xl leading-tight font-bold text-[#193F32] sm:text-[28px]"
                      >
                        {lesson.title}
                      </h3>

                      <p className="font-note mt-1.5 text-sm font-bold text-[#795137] sm:text-base">
                        {lesson.quote}
                      </p>

                      <p className="mt-2 text-xs leading-relaxed text-[#285044] sm:text-[13px]">
                        {lesson.body}
                      </p>
                    </div>

                    <div className="rounded border border-dashed border-[#795137]/50 bg-[#EAE0C8]/90 p-2.5">
                      <span className="font-mono-code block text-[9px] font-bold tracking-widest text-[#795137] uppercase">
                        Takeaway
                      </span>
                      <p className="font-note text-sm font-bold leading-snug text-[#193F32]">
                        {lesson.takeaway}
                      </p>
                    </div>
                  </article>

                  {/* Back of the Paper Page (visible during the 1.25s real-life turn) */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      top: 0,
                      right: 0,
                      bottom: 0,
                      left: 0,
                      backfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)',
                    }}
                    className="notebook-sheet rounded-l-lg rounded-r-xs p-5 shadow-[inset_-12px_0_20px_rgba(58,34,19,0.16)]"
                  />
                </div>
              );
            })}
          </div>

          {/* Front Hardcover (starts closed at rotateY(0), swings open slowly) */}
          <div
            aria-hidden={coverOpen}
            style={{
              zIndex: coverOpen ? 0 : 40,
              transformOrigin: 'left center',
              transform: coverOpen ? 'rotateY(-176deg)' : 'rotateY(0deg)',
              transition: 'transform 1.1s cubic-bezier(0.22, 1, 0.36, 1)',
              backfaceVisibility: 'hidden',
            }}
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center rounded-r-xl rounded-l-sm border-4 border-[#2D1A0E] bg-gradient-to-br from-[#8A5A3B] to-[#5C3A22] p-6 text-center shadow-xl"
          >
            <div className="w-full rounded-lg border-2 border-[#EFD17C]/60 p-6">
              <span className="font-mono-code block text-[10px] tracking-[0.22em] text-[#EFD17C] uppercase">
                The Developer&apos;s Classroom
              </span>
              <p className="font-chalk mt-2 text-4xl font-bold text-[#F5F0DF]">
                5 Lessons for Humans &amp; Builders
              </p>
              <span className="font-note mt-3 block text-base text-[#EFD17C]">
                Opening...
              </span>
            </div>
          </div>
        </div>

        {/* Book Controls Bar */}
        <div className="mt-3.5 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            disabled={currentPage === 0}
            className="cartoon-btn inline-flex items-center gap-1 bg-[#F4E9D5] px-3 py-1.5 font-mono-code text-xs font-bold text-[#193F32] disabled:opacity-40"
          >
            <ChevronLeft size={14} />
            Prev Page
          </button>

          <span className="font-mono-code rounded border-2 border-[#EFD17C] bg-[#193F32] px-3 py-1 text-xs font-bold text-[#EFD17C]">
            Page {currentPage + 1} of {BOOK_LESSONS.length}
          </span>

          <button
            type="button"
            onClick={goNext}
            disabled={currentPage === BOOK_LESSONS.length - 1}
            className="cartoon-btn inline-flex items-center gap-1 bg-[#F4E9D5] px-3 py-1.5 font-mono-code text-xs font-bold text-[#193F32] disabled:opacity-40"
          >
            Next Page
            <ChevronRight size={14} />
          </button>

          <button
            type="button"
            onClick={onClose}
            className="cartoon-btn inline-flex items-center gap-1.5 bg-[#EFD17C] px-3.5 py-1.5 font-mono-code text-xs font-bold text-[#102A22]"
          >
            <ArrowLeft size={13} />
            Back to Classroom
          </button>
        </div>
      </div>
    </div>
  );
};
