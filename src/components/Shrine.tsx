"use client";

import { useState, useEffect, useRef } from "react";
import AsciiBox from "@/components/ui/AsciiBox";
import { SHRINE_REACTIONS } from "@/data/shrine-reactions";

export default function Shrine() {
  const [reactionIndex, setReactionIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [visitCount, setVisitCount] = useState(0);
  const clickCountRef = useRef(0);

  useEffect(() => {
    const stored = localStorage.getItem("shobon-visits");
    const count = stored ? parseInt(stored, 10) + 1 : 1;
    setVisitCount(count);
    localStorage.setItem("shobon-visits", String(count));
  }, []);

  const handleClick = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    clickCountRef.current += 1;

    setTimeout(() => {
      setReactionIndex((prev) => (prev + 1) % SHRINE_REACTIONS.length);
      setIsAnimating(false);
    }, 180);
  };

  const reaction = SHRINE_REACTIONS[reactionIndex];

  return (
    <section>
      <AsciiBox title="おやしろ / SHRINE" variant="double">
        <div className="text-center space-y-6">
          {/* Ritual preamble */}
          <p className="text-bbs-dim text-xs tracking-wide">
            ψ &nbsp; approach with a heavy heart &nbsp; ψ
            <br />
            クリックして祈りを捧げましょう
          </p>

          {/* Visit counter */}
          <p className="text-bbs-dim text-xs">
            あなたの{visitCount}回目の参拝です
            <br />
            <span className="text-bbs-dim/50">
              this is your visit no. {visitCount}
            </span>
          </p>

          {/* Main shrine button */}
          <div className="py-4">
            <button
              onClick={handleClick}
              className={`font-mono transition-all duration-180 cursor-pointer ${reaction.colorClass} ${
                isAnimating ? "opacity-40 scale-110" : "opacity-100 scale-100"
              }`}
              style={{ fontSize: "clamp(2rem, 8vw, 4.5rem)", lineHeight: 1 }}
              aria-label="Click Shobon"
            >
              {reaction.kaomoji}
            </button>
          </div>

          {/* Reaction message */}
          <div
            className={`space-y-1 transition-opacity duration-300 min-h-[3rem] ${
              isAnimating ? "opacity-0" : "opacity-100"
            }`}
          >
            <p className={`text-sm ${reaction.colorClass}`}>
              {reaction.message}
            </p>
            <p className="text-bbs-dim text-xs">{reaction.messageJp}</p>
          </div>

          {/* Interaction hint */}
          {clickCountRef.current === 0 && (
            <p className="text-bbs-dim/50 text-xs animate-pulse-slow">
              ▲ tap shobon ▲
            </p>
          )}

          {/* Click count */}
          {clickCountRef.current > 0 && (
            <p className="text-bbs-dim/40 text-xs">
              poked {clickCountRef.current} time{clickCountRef.current !== 1 ? "s" : ""}
            </p>
          )}
        </div>
      </AsciiBox>
    </section>
  );
}
