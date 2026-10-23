// localStorage keys — don't rename, or users lose their saved entries
export const WHEEL_STORAGE = {
  entries: "wheel-options-v2",
  title: "wheel-title-v2",
};

export const SLOT_STORAGE = {
  entries: "vertical-wheel-v2",
  title: "vertical-title-v2",
};

export const DEFAULT_TITLE = "What are we spinning for?";

export const WHEEL_MAX_ENTRIES = 20;

export const WHEEL_COLORS = [
  "#3369E8",
  "#D50F25",
  "#EEB211",
  "#009925",
  "#8E44AD",
  "#F39C12",
];

export const WHEEL_CONFETTI_COLORS = [
  "#3369E8",
  "#D50F25",
  "#EEB211",
  "#009925",
  "#8E44AD",
];

export const SLOT_CONFETTI_COLORS = [
  "#FF6B6B",
  "#4ECDC4",
  "#EEB211",
  "#1a1a2e",
  "#D50F25",
];

// Slot reel geometry (px)
export const SLOT_ITEM_HEIGHT = 60;
export const SLOT_VISIBLE_HEIGHT = 250;
export const SLOT_CENTER_OFFSET = (SLOT_VISIBLE_HEIGHT - SLOT_ITEM_HEIGHT) / 2;
export const SLOT_SPIN_ITEMS = 40;
export const SLOT_LANDING_BUFFER = 5;
