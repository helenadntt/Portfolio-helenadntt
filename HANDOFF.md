# HANDOFF — HELENA.EXE (portfólio da Helena Trombetta)

Repo: github.com/helenadntt/Portfolio-helenadntt · Deploy: helenadntt.vercel.app
Stack atual: Next 16.3.5, React 19.2.8, Tailwind 4, TypeScript. Faltam: framer-motion e lucide-react.

Anexe junto os dois briefs: "HELENA.EXE" (seções 1–12) e "Multi-Career Experience" (seções 13–16).

## Primeiro passo
Ler `node_modules/next/dist/docs/` antes de escrever código (o AGENTS.md avisa que este Next tem mudanças que quebram o que se conhece).
Depois: `npm i framer-motion lucide-react` (Three.js só se algo 3D fizer sentido).

## Decisões já tomadas pela Helena
- O HELENA.EXE substitui toda a identidade do "diário digital" (bordô/papel/scrapbook, Diary.AI). Paleta: terracota #C66B4E, creme #F6F0E7, ameixa #452B48, lavanda #A98BCB, laranja #D98A55, carvão #292321.
- Fotos profissionais e de campanhas da faculdade podem ser públicas (Model Mode). As fotos serão enviadas por ela; não usar retratos gerados por IA.
- Todas as afirmações do brief são verdadeiras e podem ser publicadas: Ciência da Computação na UNIESP, estágio de desenvolvimento na IKLI Tecnologia, líder do AWS Student Builder Group, monitora de Cálculo I, Director of Members da Liga Acadêmica de Tecnologia Assistiva e Acessibilidade, representante de turma.
- Contatos públicos: LinkedIn, GitHub e Instagram (helenadntt). NÃO expor e-mail nem TikTok (o repo é público). O "Professional email" do brief vira botão de LinkedIn/Instagram.
- Athlete Mode: ela fornece os marcos esportivos reais. Até lá, estrutura com placeholders claramente marcados; nunca inventar títulos ou resultados.
- Women in Tech: rascunho marcado no código como "PARA REVISÃO"; ela revisa e edita antes de publicar.
- Conquistas/achievements são lúdicas, nunca sugerem certificações.
- Nunca fabricar experiência, projetos ou conquistas; usar placeholders realistas.

## Ordem de trabalho
1. Base: `globals.css` (paleta, fontes, grain), `layout.tsx` (SEO, a11y, reduced-motion), limpar componentes do diário.
2. Seletor "SELECT YOUR CAREER MODE" (Model, Tech, Athlete, Leader + All Access) e navegação global com troca de modo e transições por modo.
3. Tech Mode (Dev Lab, Tech Stack, AI & Future, terminal, Professional Journey).
4. Leader Mode.
5. Athlete Mode com o Rally Mode (canvas, pontuação, dificuldade progressiva, controles de toque, som com mute, recorde em localStorage, conquistas FIRST TOUCH/BEACH MINDSET/NO LIMITS/COMPETITIVE MODE).
6. Model Mode (depende das fotos).
7. Sistema de conquistas global, easter eggs (Konami, bola escondida, mensagem no console, comandos secretos), contato "Connection established".

## Verificação
`npm run lint` e `npm run build` a cada etapa. Todo elemento interativo precisa de comportamento real.

## Pendências da Helena
- Enviar as fotos, com uma frase sobre qual vai em cada modo.
- Marcos reais do futevôlei.
- Revisar o texto de Women in Tech.

## Observação
Na sessão do claude.ai não foi possível dar push (o app do Claude não está instalado no GitHub da Helena), então nenhum código foi alterado ainda.
