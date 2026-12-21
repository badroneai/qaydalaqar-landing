import { useState } from 'react';
import { faqs } from './home/questions';

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <div
          key={i}
          className="rounded-xl border border-[#1f2937] bg-[#0f1729] overflow-hidden"
        >
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between px-6 py-5 text-right gap-4 hover:bg-[#111c32] transition-colors"
            aria-expanded={open === i}
          >
            <span className="font-semibold text-white text-base">{faq.q}</span>
            <span
              className={`shrink-0 w-6 h-6 rounded-full border border-[#1f2937] flex items-center justify-center text-[#C5CCD9] transition-transform duration-200 ${
                open === i ? 'rotate-45 bg-[#C5CCD9]/10 border-[#C5CCD9]/30' : ''
              }`}
              aria-hidden="true"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
            </span>
          </button>
          {open === i && (
            <div className="px-6 pb-5 text-[#94a3b8] text-sm leading-relaxed border-t border-[#1f2937] pt-4">
              {faq.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
