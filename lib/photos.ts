import { L, type Txt } from "./i18n";

export type Photo = { src: string; alt: Txt; set: "Studio" | "Editorial"; frame: string; w: number; h: number };

const studio = (n: string, frame: string, alt: Txt, w = 1067, h = 1600): Photo => ({
  src: `/images/model/studio-${n}.webp`,
  alt,
  set: "Studio",
  frame,
  w,
  h,
});

/** Professional photos provided by Helena (originals kept out of the repo). */
export const MODEL_PHOTOS: Photo[] = [
  studio("06", "0270", L("Close portrait with red curls framing her face, olive jacket", "Retrato fechado com cachos ruivos emoldurando o rosto, jaqueta verde-oliva")),
  studio("13", "0445", L("Seated on a wooden chair in a white shirt, warm backdrop", "Sentada numa cadeira de madeira de camisa branca, fundo quente")),
  studio("01", "0063", L("Portrait with a hand resting on her neck, dark green top", "Retrato com a mão no pescoço, blusa verde-escura")),
  studio("09", "0336", L("Wrapped in a knitted hood, head tilted", "Envolta num capuz de tricô, cabeça inclinada")),
  studio("03", "0148", L("Arm raised over her head, looking at the camera", "Braço sobre a cabeça, olhando para a câmera")),
  studio("07", "0292", L("Hand on chin, olive jacket", "Mão no queixo, jaqueta verde-oliva")),
  studio("11", "0395", L("Seated, hand resting near her face, warm light", "Sentada, mão perto do rosto, luz quente")),
  studio("04", "0173", L("Lying down, close-up with curls across the frame", "Deitada, close com cachos atravessando o quadro")),
  studio("12", "0405", L("Eyes closed, leaning back on the chair", "Olhos fechados, recostada na cadeira")),
  studio("02", "0134", L("Hair falling over one eye, hand on neck", "Cabelo caindo sobre um olho, mão no pescoço")),
  studio("14", "0512", L("Looking away, one leg up on the chair", "Olhando para o lado, uma perna sobre a cadeira")),
  studio("08", "0301", L("Wrapped in a knitted scarf, direct gaze", "Envolta num cachecol de tricô, olhar direto")),
  studio("15", "0531", L("Leaning back across the chair, relaxed pose", "Recostada na cadeira, pose relaxada")),
  studio("10", "0385", L("Seated, hugging her knees on a wooden chair", "Sentada, abraçando os joelhos numa cadeira de madeira")),
  studio("05", "0195", L("Looking back over her shoulder, dark backdrop", "Olhando por cima do ombro, fundo escuro"), 1600, 1067),
  {
    src: "/images/model/holiday-01.webp",
    alt: L("Decorating a Christmas tree full of lights", "Decorando uma árvore de Natal cheia de luzes"),
    set: "Editorial",
    frame: "HOL-01",
    w: 1066,
    h: 1600,
  },
  {
    src: "/images/model/holiday-02.webp",
    alt: L("Smiling behind a window framed by warm fairy lights", "Sorrindo atrás de uma janela cercada de pisca-piscas"),
    set: "Editorial",
    frame: "HOL-02",
    w: 1280,
    h: 1600,
  },
  {
    src: "/images/model/beach-portrait.webp",
    alt: L("Soft portrait on the beach", "Retrato suave na praia"),
    set: "Editorial",
    frame: "BCH-01",
    w: 853,
    h: 650,
  },
];
