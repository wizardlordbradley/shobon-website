export interface ShrineReaction {
  id: string;
  kaomoji: string;
  message: string;
  messageJp: string;
  colorClass: string;
}

export const SHRINE_REACTIONS: ShrineReaction[] = [
  {
    id: "default",
    kaomoji: "(´・ω・`)",
    message: "...",
    messageJp: "・・・",
    colorClass: "text-bbs-shobon",
  },
  {
    id: "poked",
    kaomoji: "(´；ω；`)",
    message: "...please don't poke me.",
    messageJp: "やめてよ...",
    colorClass: "text-blue-400",
  },
  {
    id: "shocked",
    kaomoji: "Σ(´・ω・`)",
    message: "W-what?!",
    messageJp: "な、なに！？",
    colorClass: "text-yellow-400",
  },
  {
    id: "tea",
    kaomoji: "(´・ω・`)つ旦",
    message: "Here, have some tea.",
    messageJp: "お茶でもどうぞ。",
    colorClass: "text-green-400",
  },
  {
    id: "rain",
    kaomoji: "(´・ω・`)☂",
    message: "It's raining again.",
    messageJp: "また雨だ。",
    colorClass: "text-blue-300",
  },
  {
    id: "orz",
    kaomoji: "(´・ω・`)orz",
    message: "Everything went wrong.",
    messageJp: "何もかもうまくいかない。",
    colorClass: "text-bbs-dim",
  },
  {
    id: "grateful",
    kaomoji: "(´・ω・`)",
    message: "...thank you for visiting.",
    messageJp: "...来てくれてありがとう。",
    colorClass: "text-bbs-accent-bright",
  },
];
