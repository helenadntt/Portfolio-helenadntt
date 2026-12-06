import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { RallyBadges, TrainingReel } from "@/components/athlete/AthleteBits";
import RallyGame from "@/components/athlete/RallyGame";
import { ModeFooter, ModeHero, ModeSubNav, VisitTracker } from "@/components/experience/ModeShell";
import { PlaceholderTag, Reveal, Section, SectionHeader } from "@/components/ui/primitives";
import { ATHLETE_JOURNEY, PROFILE, SPORT_MILESTONES } from "@/lib/content";
import { hasLocale, tr, tx, type Txt } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/athlete">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return pageMeta(
    lang,
    "/athlete",
    tr(lang, "Athlete Mode — The Competitive Universe", "Athlete Mode — O Universo Competitivo"),
    tr(
      lang,
      "From volleyball to futevôlei: Helena Trombetta's athlete profile, training photos and Rally Mode, a playable futevôlei mini-game.",
      "Do vôlei ao futevôlei: perfil de atleta de Helena Trombetta, fotos de treino e o Rally Mode, um mini-game jogável de futevôlei.",
    ),
  );
}

export default async function AthletePage({ params }: PageProps<"/[lang]/athlete">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = (en: string, pt: string) => tr(lang, en, pt);
  const x = (v: Txt) => tx(lang, v);

  const card: [string, string][] = [
    [t("Sport", "Esporte"), "Futevôlei"],
    [t("Origin", "Origem"), t("Volleyball", "Vôlei")],
    ["Base", PROFILE.city],
    [t("Surface", "Piso"), t("Sand", "Areia")],
  ];

  const vibes: [string, number][] = [
    [t("Competitive spirit", "Espírito competitivo"), 94],
    [t("Discipline", "Disciplina"), 90],
    [t("Never-drop-the-ball", "Não-deixar-a-bola-cair"), 92],
  ];

  return (
    <div data-mode="athlete">
      <VisitTracker section="athlete" />
      <ModeHero
        mode="athlete"
        aside={
          <div className="relative mx-auto w-full max-w-xs">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] border-4 border-orange">
              <Image src="/images/athlete/header.webp" alt={t("Helena heading a futevôlei ball", "Helena cabeceando uma bola de futevôlei")} fill preload sizes="320px" className="object-cover" />
            </div>
            <div className="absolute -bottom-5 -left-6 rotate-[-4deg] rounded-xl bg-orange px-4 py-2 font-mono text-xs font-bold uppercase text-ink">
              {t("Live · on sand", "Ao vivo · na areia")}
            </div>
          </div>
        }
      >
        <p className="mt-8 max-w-xl text-lg leading-8 text-cream/70">
          {t("Football rules, volleyball court, no hands. Started in volleyball — stayed for the sand.", "Regras do futebol, quadra de vôlei, sem as mãos. Comecei no vôlei — fiquei pela areia.")}
        </p>
      </ModeHero>
      <ModeSubNav mode="athlete" />

      <main id="main">
        <Section id="player-profile">
          <SectionHeader id="player-profile-title" kicker={t("01 / Player profile", "01 / Perfil da atleta")} title={t("Player card", "Card de atleta")} accent="#HT" />
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange via-terracotta to-plum p-1">
              <div className="rounded-[1.4rem] bg-ink/85 p-6">
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                  <Image
                    src="/images/athlete/beach-smile.webp"
                    alt={t("Helena smiling on the beach with a ball", "Helena sorrindo na praia com uma bola")}
                    fill
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="object-cover"
                  />
                </div>
                <p className="mt-5 font-display text-3xl font-extrabold uppercase">Helena Trombetta</p>
                <dl className="mt-4 grid grid-cols-2 gap-3 font-mono text-xs">
                  {card.map(([k, v]) => (
                    <div key={k} className="rounded-xl bg-cream/5 p-3">
                      <dt className="text-[10px] uppercase tracking-widest text-orange">{k}</dt>
                      <dd className="mt-1 text-sm text-cream">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="flex flex-col justify-center">
              <p className="font-display text-3xl font-bold leading-snug md:text-4xl">
                {t(
                  "Competitive by default. The same energy I bring to a rally, I bring to a bug that won't go away.",
                  "Competitiva por padrão. A mesma energia que eu levo para um rally, eu levo para um bug que não quer ir embora.",
                )}
              </p>
              <p className="mt-6 max-w-xl leading-8 text-cream/70">
                {t(
                  "Sport taught me discipline, reading the game a second earlier, and that every point is a team effort. Volleyball was where it started; futevôlei is where I am now.",
                  "O esporte me ensinou disciplina, leitura de jogo um segundo antes e que todo ponto é trabalho em equipe. O vôlei foi onde tudo começou; o futevôlei é onde estou agora.",
                )}
              </p>
              <dl className="mt-8 space-y-4">
                {vibes.map(([k, v]) => (
                  <div key={k}>
                    <div className="flex justify-between font-mono text-[11px] uppercase text-cream/60">
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-cream/10">
                      <div className="h-full rounded-full bg-orange" style={{ width: `${v}%` }} />
                    </div>
                  </div>
                ))}
              </dl>
              <p className="mt-3 font-mono text-[10px] text-cream/35">{t("* playful stats, not official numbers.", "* estatísticas divertidas, não números oficiais.")}</p>
            </Reveal>
          </div>
        </Section>

        <Section id="my-journey">
          <SectionHeader id="my-journey-title" kicker={t("02 / My journey", "02 / Minha jornada")} title={t("From the court", "Da quadra")} accent={t("to the sand.", "para a areia.")} />
          <ol className="grid gap-4 md:grid-cols-3">
            {ATHLETE_JOURNEY.map((j, i) => (
              <li key={x(j.title)}>
                <Reveal delay={i * 0.08} className="relative h-full overflow-hidden rounded-3xl border border-orange/25 p-6">
                  <p className="font-display text-7xl font-extrabold text-orange/20">0{i + 1}</p>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.3em] text-orange">{x(j.phase)}</p>
                  <p className="mt-2 font-display text-2xl font-bold">{x(j.title)}</p>
                  <p className="mt-2 text-cream/70">{x(j.text)}</p>
                  <div className="mt-5">
                    <PlaceholderTag>{t("Story coming soon", "História em breve")}</PlaceholderTag>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="training-ground">
          <SectionHeader
            id="training-ground-title"
            kicker={t("03 / Training ground", "03 / Treinos")}
            title={t("Replay", "Replay")}
            accent={t("the reps.", "dos treinos.")}
            intro={t("Training, games and the sand. Pick a frame.", "Treinos, jogos e areia. Escolha um frame.")}
          />
          <Reveal>
            <TrainingReel />
          </Reveal>
        </Section>

        <Section id="rally-mode">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <SectionHeader id="rally-mode-title" kicker="04 / Rally mode" title={t("Can you keep", "Você consegue manter")} accent={t("the rally alive?", "o rally vivo?")} />
              <Reveal>
                <ul className="max-w-lg space-y-3 text-cream/75">
                  <li>⚽ {t("Keep the ball up — no hands, it's futevôlei.", "Não deixe a bola cair — sem as mãos, é futevôlei.")}</li>
                  <li>
                    🎯 {t("Hit with the center for a ", "Acerte com o centro para um ")}
                    <strong className="text-orange">PERFECT</strong>
                    {t(" and build a streak.", " e monte uma sequência.")}
                  </li>
                  <li>📈 {t("Every 5 touches the level goes up: more gravity, a smaller contact zone, more wind.", "A cada 5 toques o nível sobe: mais gravidade, zona de contato menor e mais vento.")}</li>
                  <li>🏆 {t("Your personal record is saved in this browser.", "Seu recorde pessoal fica salvo neste navegador.")}</li>
                </ul>
                <details className="mt-8 max-w-lg rounded-2xl border border-cream/10 p-4 text-sm text-cream/65">
                  <summary className="cursor-pointer font-mono text-xs uppercase tracking-widest text-cream/80">{t("How it's built", "Como foi feito")}</summary>
                  <p className="mt-3 leading-6">
                    {t(
                      "Canvas 2D with a requestAnimationFrame loop and clamped delta time, simple projectile physics with wind and wall bounces, offset-based bounce angles for contact, progressive difficulty curves, WebAudio-synthesized sound (no audio files), pointer + keyboard + touch input, and a tiny external store persisting records to localStorage.",
                      "Canvas 2D com loop em requestAnimationFrame e delta time limitado, física de projétil com vento e quique nas paredes, ângulo de rebote baseado no ponto de contato, curvas progressivas de dificuldade, som sintetizado em WebAudio (sem arquivos de áudio), entrada por mouse + teclado + toque e um store externo leve salvando recordes no localStorage.",
                    )}
                  </p>
                </details>
              </Reveal>
            </div>
            <Reveal>
              <RallyGame />
            </Reveal>
          </div>
        </Section>

        <Section id="achievements">
          <SectionHeader id="achievements-title" kicker={t("05 / Achievements", "05 / Conquistas")} title={t("Trophy", "Estante de")} accent={t("cabinet.", "troféus.")} />
          <div className="grid gap-10 lg:grid-cols-2">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-orange">{t("Futevôlei podiums", "Pódios no futevôlei")}</p>
              {SPORT_MILESTONES.length === 0 ? (
                <div className="mt-4 rounded-3xl border border-dashed border-orange/40 p-6">
                  <PlaceholderTag>{t("Awaiting Helena's real milestones", "Aguardando os marcos reais da Helena")}</PlaceholderTag>
                  <p className="mt-4 text-cream/65">
                    {t("Championships, teams and memorable games will be listed here — only real ones.", "Campeonatos, times e jogos marcantes vão aparecer aqui — só os reais.")}
                  </p>
                </div>
              ) : (
                <ol className="mt-4 space-y-3">
                  {SPORT_MILESTONES.map((m) => {
                    const rank = tx("en", m.place);
                    return (
                      <li key={m.title} className="flex items-center gap-5 rounded-2xl border border-orange/30 bg-orange/5 p-4">
                        <span
                          className={`grid h-14 w-14 shrink-0 place-items-center rounded-full font-display text-lg font-extrabold text-ink ${
                            rank === "1st" ? "bg-orange" : rank === "2nd" ? "bg-cream" : "bg-terracotta"
                          }`}
                        >
                          {x(m.place)}
                        </span>
                        <span>
                          <span className="block font-display text-xl font-bold">{m.title}</span>
                          <span className="block text-sm text-cream/65">
                            {x(m.detail)}
                            {m.year && ` · ${m.year}`}
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ol>
              )}
            </Reveal>
            <Reveal delay={0.1}>
              <RallyBadges />
            </Reveal>
          </div>
        </Section>
      </main>
      <ModeFooter mode="athlete" />
    </div>
  );
}
