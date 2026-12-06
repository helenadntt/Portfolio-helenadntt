export type Photo = { src: string; alt: string; set: "Studio" | "Editorial"; frame: string; w: number; h: number };

const studio = (n: string, frame: string, alt: string, w = 1067, h = 1600): Photo => ({
  src: `/images/model/studio-${n}.webp`,
  alt,
  set: "Studio",
  frame,
  w,
  h,
});

/** Professional photos provided by Helena (originals kept out of the repo). */
export const MODEL_PHOTOS: Photo[] = [
  studio("06", "0270", "Close portrait with red curls framing her face, olive jacket"),
  studio("13", "0445", "Seated on a wooden chair in a white shirt, warm backdrop"),
  studio("01", "0063", "Portrait with a hand resting on her neck, dark green top"),
  studio("09", "0336", "Wrapped in a knitted hood, head tilted"),
  studio("03", "0148", "Arm raised over her head, looking at the camera"),
  studio("07", "0292", "Hand on chin, olive jacket"),
  studio("11", "0395", "Seated, hand resting near her face, warm light"),
  studio("04", "0173", "Lying down, close-up with curls across the frame"),
  studio("12", "0405", "Eyes closed, leaning back on the chair"),
  studio("02", "0134", "Hair falling over one eye, hand on neck"),
  studio("14", "0512", "Looking away, one leg up on the chair"),
  studio("08", "0301", "Wrapped in a knitted scarf, direct gaze"),
  studio("15", "0531", "Leaning back across the chair, relaxed pose"),
  studio("10", "0385", "Seated, hugging her knees on a wooden chair"),
  studio("05", "0195", "Looking back over her shoulder, dark backdrop", 1600, 1067),
  {
    src: "/images/model/holiday-01.webp",
    alt: "Decorating a Christmas tree full of lights",
    set: "Editorial",
    frame: "HOL-01",
    w: 1066,
    h: 1600,
  },
  {
    src: "/images/model/holiday-02.webp",
    alt: "Smiling behind a window framed by warm fairy lights",
    set: "Editorial",
    frame: "HOL-02",
    w: 1280,
    h: 1600,
  },
  { src: "/images/model/beach-portrait.webp", alt: "Soft portrait on the beach", set: "Editorial", frame: "BCH-01", w: 853, h: 650 },
];
