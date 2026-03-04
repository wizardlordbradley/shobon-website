export interface Kaomoji {
  id: string;
  face: string;
  label: string;
  labelJp: string;
  mood: "sad" | "surprised" | "confused" | "peeking" | "dejected" | "longing";
}

export const KAOMOJI_LIST: Kaomoji[] = [
  {
    id: "classic",
    face: "(´・ω・`)",
    label: "Classic Shobon",
    labelJp: "しょぼーん",
    mood: "sad",
  },
  {
    id: "narrow",
    face: "(´･ω･`)",
    label: "Narrow Shobon",
    labelJp: "しょぼーん（細）",
    mood: "sad",
  },
  {
    id: "shocked",
    face: "Σ(´・ω・`)",
    label: "Shocked",
    labelJp: "びっくりしょぼーん",
    mood: "surprised",
  },
  {
    id: "peek",
    face: "(|･ω･`)",
    label: "Peeking",
    labelJp: "のぞきしょぼーん",
    mood: "peeking",
  },
  {
    id: "wide",
    face: "(　´・ω・`)",
    label: "Wide Shobon",
    labelJp: "ワイドしょぼーん",
    mood: "sad",
  },
  {
    id: "confused",
    face: "(´・ω・`)?",
    label: "Confused",
    labelJp: "はて？",
    mood: "confused",
  },
  {
    id: "rain",
    face: "(´・ω・`)☂",
    label: "Rainy Day",
    labelJp: "雨の日",
    mood: "dejected",
  },
  {
    id: "orz",
    face: "(´・ω・`)orz",
    label: "Defeated",
    labelJp: "がっくり",
    mood: "dejected",
  },
  {
    id: "labeled",
    face: "ｼｮﾎﾞｰﾝ(´･ω･`)",
    label: "Labeled",
    labelJp: "ラベル付き",
    mood: "sad",
  },
  {
    id: "lopsided",
    face: "( ´･ω･)",
    label: "Lopsided",
    labelJp: "かたよりしょぼーん",
    mood: "confused",
  },
  {
    id: "longing",
    face: "(´・ω・`)...",
    label: "Longing",
    labelJp: "あこがれ",
    mood: "longing",
  },
  {
    id: "tea",
    face: "(´・ω・`)つ旦",
    label: "Offering Tea",
    labelJp: "お茶をどうぞ",
    mood: "sad",
  },
];
