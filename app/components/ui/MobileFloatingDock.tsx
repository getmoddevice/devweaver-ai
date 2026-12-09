import React, { useState } from 'react';
import AboutTab from '~/components/@settings/tabs/about/AboutTab';

export function MobileFloatingDock() {
  const [showAbout, setShowAbout] = useState(false);

  const clickWorkbenchTab = (tabName: string) => {
    setShowAbout(false);
    const btns = Array.from(document.querySelectorAll('button'));
    const target = btns.find((b) => b.textContent?.toLowerCase().includes(tabName.toLowerCase()));
    if (target) target.click();
  };

  return (
    <>
      {showAbout && (
        <div className="fixed inset-0 z-[9998] bg-black/80 backdrop-blur-xl flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-[#090d0c] border border-emerald-500/30 rounded-3xl p-2 shadow-2xl">
            <button
              onClick={() => setShowAbout(false)}
              className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold hover:bg-emerald-500 hover:text-black"
            >
              ✕ Close
            </button>
            <AboutTab />
          </div>
        </div>
      )}

      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[9999] w-[92%] max-w-md bg-[#0a0f0d]/90 backdrop-blur-2xl border border-emerald-500/35 rounded-full px-4 py-2.5 flex items-center justify-around shadow-[0_12px_35px_rgba(0,0,0,0.85)]">
        <button
          onClick={() => setShowAbout(false)}
          className="flex flex-col items-center gap-0.5 text-[11px] font-semibold text-emerald-400 hover:text-white transition"
        >
          <span>💬</span>
          <span>Chat</span>
        </button>
        <button
          onClick={() => clickWorkbenchTab('Code')}
          className="flex flex-col items-center gap-0.5 text-[11px] font-semibold text-gray-300 hover:text-emerald-400 transition"
        >
          <span>💻</span>
          <span>Code</span>
        </button>
        <button
          onClick={() => clickWorkbenchTab('Preview')}
          className="flex flex-col items-center gap-0.5 text-[11px] font-semibold text-gray-300 hover:text-emerald-400 transition"
        >
          <span>👁️</span>
          <span>Preview</span>
        </button>
        <button
          onClick={() => setShowAbout(true)}
          className="flex flex-col items-center gap-0.5 text-[11px] font-semibold text-gray-300 hover:text-emerald-400 transition"
        >
          <span>👤</span>
          <span>About</span>
        </button>
      </div>
    </>
  );
}
