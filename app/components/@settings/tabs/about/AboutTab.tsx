import React from 'react';
import { CheckCircle2, Mail } from 'lucide-react';

export default function AboutTab() {
  return (
    <div className="space-y-6 p-4 max-w-2xl mx-auto">
      <div className="rounded-2xl bg-gradient-to-b from-[#081511] to-[#040807] border border-emerald-500/20 p-6 flex flex-col items-center text-center shadow-lg">
        <img
          src="/image_96724755.jpg"
          alt="GETMODDEVICE Logo"
          className="w-36 h-36 object-contain rounded-2xl mb-4"
        />
        <h2 className="text-xl font-bold tracking-widest text-white">GETMOD</h2>
        <span className="mt-1 px-3 py-0.5 text-xs font-semibold tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 rounded-full">
          DEVICE
        </span>
        <p className="mt-3 text-sm text-gray-400">
          DevWeaver AI — Full-Stack AI Software Architect
        </p>
      </div>

      <div className="rounded-2xl bg-[#0d1117] border border-gray-800 p-6 space-y-5">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-emerald-400 uppercase">
          <CheckCircle2 className="w-4 h-4" />
          <span>Official Developer Credits</span>
        </div>

        <div className="flex items-center gap-4">
          <img
            src="/developer_portrait.png"
            alt="Md Jubair"
            className="w-16 h-16 rounded-full object-cover border-2 border-emerald-500"
          />
          <div>
            <h3 className="text-lg font-bold text-white">Md Jubair</h3>
            <p className="text-sm text-gray-400">Lead Developer · GETMODDEVICE</p>
          </div>
        </div>

        <div className="divide-y divide-gray-800/80 text-sm">
          <div className="py-3 flex justify-between">
            <span className="text-gray-400">Brand owner</span>
            <span className="font-medium text-white">GETMODDEVICE</span>
          </div>
          <div className="py-3 flex justify-between">
            <span className="text-gray-400">Application</span>
            <span className="font-medium text-white">DevWeaver AI</span>
          </div>
          <div className="py-3 flex justify-between">
            <span className="text-gray-400">Official contact</span>
            <span className="font-medium text-emerald-400">getmoddeviceofficial@gmail.com</span>
          </div>
        </div>

        <a
          href="mailto:getmoddeviceofficial@gmail.com"
          className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
        >
          <Mail className="w-4 h-4" />
          <span>Contact developer</span>
        </a>
      </div>
    </div>
  );
}
