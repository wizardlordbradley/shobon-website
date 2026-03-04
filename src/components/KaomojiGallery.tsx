"use client";

import { useState } from "react";
import AsciiBox from "@/components/ui/AsciiBox";
import { KAOMOJI_LIST, type Kaomoji } from "@/data/kaomoji";

function KaomojiCard({ kaomoji }: { kaomoji: Kaomoji }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(kaomoji.face);
    } catch {
      const el = document.createElement("textarea");
      el.value = kaomoji.face;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <button
      onClick={handleCopy}
      className="group border border-bbs-border bg-bbs-surface p-4 text-left transition-all duration-200 hover:-translate-y-1 hover:border-bbs-accent/60 cursor-pointer w-full"
      style={
        copied
          ? { boxShadow: "0 0 12px rgba(139,105,20,0.4)" }
          : undefined
      }
      aria-label={`Copy ${kaomoji.label}`}
    >
      {/* Kaomoji face */}
      <p className="text-2xl text-bbs-shobon mb-3 leading-none group-hover:glow-shobon transition-all">
        {kaomoji.face}
      </p>

      {/* Labels */}
      <p className="text-xs text-bbs-text leading-tight">{kaomoji.label}</p>
      <p className="text-xs text-bbs-dim leading-tight">{kaomoji.labelJp}</p>

      {/* Copy indicator */}
      <p
        className={`text-xs mt-3 transition-opacity duration-200 ${
          copied ? "text-bbs-accent-bright opacity-100" : "text-bbs-dim/60 opacity-60"
        }`}
      >
        {copied ? "copied! ✓" : "click to copy"}
      </p>

      {/* Mood tag */}
      <span className="text-[10px] text-bbs-dim/50 uppercase tracking-widest float-right mt-1">
        {kaomoji.mood}
      </span>
    </button>
  );
}

export default function KaomojiGallery() {
  return (
    <section>
      <AsciiBox title="カオモジギャラリー / KAOMOJI GALLERY">
        <p className="text-bbs-dim text-xs mb-5 tracking-wide">
          click any emoticon to copy to clipboard
          &nbsp;/&nbsp; クリックしてコピー
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {KAOMOJI_LIST.map((k) => (
            <KaomojiCard key={k.id} kaomoji={k} />
          ))}
        </div>
      </AsciiBox>
    </section>
  );
}
