const page = `<!doctype html>
<html lang="cs">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Praktická část | Balíčky</title>
  <style>
    :root {
      color-scheme: dark;
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      --ink: #f4f5ff;
      --muted: #b2b7ce;
      --violet: #a883ff;
      --violet-hi: #d2b8ff;
      --line: rgba(198, 170, 255, .63);
      --navy: #040615;
      --card: #090b1c;
    }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body { margin: 0; min-width: 320px; color: var(--ink); background: #02030e; overflow-x: hidden; }
    body::before, body::after { content:""; position: fixed; z-index: -2; pointer-events: none; border-radius: 999px; filter: blur(18px); }
    body::before { width: 76vw; height: 58vw; left: -31vw; top: -23vw; background: radial-gradient(circle, rgba(52,67,154,.32), rgba(7,9,35,0) 68%); }
    body::after { width: 72vw; height: 60vw; right: -35vw; bottom: -33vw; background: radial-gradient(circle, rgba(113,56,206,.25), rgba(3,4,19,0) 67%); }
    .page { position: relative; isolation: isolate; min-height: 100vh; background: linear-gradient(145deg, #02040f 0%, #05071d 42%, #050316 100%); }
    .page::before { content:""; position:absolute; inset:0; z-index:-1; opacity:.42; background-image: linear-gradient(rgba(163,138,255,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(163,138,255,.055) 1px, transparent 1px); background-size: 52px 52px; mask-image: linear-gradient(to bottom, #000, transparent 72%); }
    .site-header { max-width: 1360px; height: 88px; margin: auto; padding: 0 34px; display: flex; align-items: center; justify-content: space-between; }
    .brand { display:flex; align-items:center; gap:11px; color:#fff; font-weight:700; letter-spacing:-.02em; text-decoration:none; }
    .brand-mark { width:29px; height:29px; display:grid; place-items:center; color:#cdb1ff; border:1px solid rgba(212,185,255,.58); border-radius:9px 9px 12px 9px; box-shadow: inset 0 0 13px rgba(166,112,255,.2), 0 0 14px rgba(150,95,255,.12); }
    nav { display:flex; gap:24px; align-items:center; }
    nav a { color:#aeb1ca; font-size:14px; text-decoration:none; transition:color .25s ease; }
    nav a:hover, nav a[aria-current="page"] { color:#fff; }
    .nav-cta { padding:10px 15px; border-radius:10px; color:#e8ddff; border:1px solid rgba(180,135,255,.44); background:linear-gradient(180deg, rgba(135,85,229,.2), rgba(70,31,142,.18)); box-shadow:inset 0 1px rgba(255,255,255,.12), 0 0 16px rgba(143,88,255,.12); }
    main { max-width:1360px; margin:auto; padding: 38px 34px 98px; }
    .eyebrow { display:inline-flex; align-items:center; gap:8px; margin:0 0 16px; color:#be9aff; font-size:12px; font-weight:760; letter-spacing:.11em; text-transform:uppercase; }
    .eyebrow::before { content:""; width:22px; height:1px; background:currentColor; box-shadow:0 0 8px currentColor; }
    .intro { max-width:720px; margin-bottom:47px; }
    h1 { margin:0; font-size:clamp(35px, 4.5vw, 66px); line-height:1.03; letter-spacing:-.06em; font-weight:730; }
    .intro p { max-width:600px; margin:19px 0 0; color:var(--muted); font-size:17px; line-height:1.65; }
    .cards { width:min(1120px, 100%); margin:0 auto; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:26px; }
    .card { position:relative; min-height:435px; overflow:hidden; border-radius:26px; padding:46px 45px; isolation:isolate; background:radial-gradient(80% 100% at 6% 0%, rgba(84,57,181,.13), transparent 54%), linear-gradient(130deg, rgba(8,10,28,.5), rgba(6,7,21,.72)); transition:transform .35s cubic-bezier(.2,.8,.2,1), filter .35s ease; }
    .card::before { content:""; position:absolute; inset:0; z-index:-1; padding:1px; border-radius:inherit; background:linear-gradient(128deg, rgba(234,224,255,.84), rgba(169,114,255,.74) 31%, rgba(86,62,149,.28) 67%, rgba(225,211,255,.61)); -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0); -webkit-mask-composite:xor; mask-composite:exclude; opacity:.96; }
    .card::after { content:""; position:absolute; inset:-1px; z-index:-2; border-radius:inherit; background:radial-gradient(42% 8% at 50% 0, rgba(226,204,255,.8), transparent 75%), radial-gradient(42% 16% at 50% 100%, rgba(125,74,251,.46), transparent 75%); filter:blur(8px); opacity:.55; }
    .card:hover { transform:translateY(-6px); filter:brightness(1.08); }
    .card__metal { position:absolute; inset:8px; border-radius:20px; pointer-events:none; background:linear-gradient(122deg, rgba(255,255,255,.07), transparent 17%, transparent 77%, rgba(226,202,255,.045)); box-shadow:inset 0 1px rgba(255,255,255,.13), inset 0 -18px 32px rgba(17,7,53,.18); }
    .card__topline { position:absolute; top:0; left:17%; right:17%; height:1px; background:linear-gradient(90deg, transparent, #efdfff 44%, #b27cff 57%, transparent); box-shadow:0 0 13px #b479ff; opacity:.8; }
    .copy { position:relative; z-index:2; max-width:94%; }
    .tag { display:block; margin-bottom:17px; color:#bb92ff; font-size:13px; font-weight:750; letter-spacing:.085em; text-transform:uppercase; }
    h2 { max-width: 500px; margin:0; font-size:clamp(28px,3vw,39px); line-height:1.08; letter-spacing:-.052em; font-weight:710; }
    .copy p { margin:18px 0 0; max-width:455px; color:#b5b8ca; font-size:15px; line-height:1.62; }
    .card-link { display:inline-flex; align-items:center; gap:10px; margin-top:26px; color:#c49aff; font-size:14px; font-weight:650; text-decoration:none; }
    .card-link span { font-size:22px; line-height:12px; transition:transform .25s ease; }
    .card-link:hover span { transform:translateX(5px); }
    .art { position:absolute; z-index:1; right:22px; bottom:15px; width:49%; height:48%; pointer-events:none; }
    .art::before { content:""; position:absolute; inset:18% -12% -4% -6%; background:radial-gradient(ellipse at 48% 76%, rgba(139,91,255,.47), transparent 31%), radial-gradient(ellipse at 45% 92%, rgba(102,54,229,.34), transparent 52%); filter:blur(14px); }
    .platform { position:absolute; width:65%; height:24%; left:16%; bottom:4%; border-radius:50%; transform:perspective(340px) rotateX(59deg); background:linear-gradient(135deg, #13152c, #4b297e 55%, #14152e); border:1px solid rgba(219,191,255,.78); box-shadow:0 12px 15px #02030c, 0 0 27px rgba(148,82,255,.6), inset 0 1px rgba(255,255,255,.5); }
    .platform::after { content:""; position:absolute; inset:11%; border-radius:50%; border:1px solid rgba(221,195,255,.62); box-shadow: inset 0 0 14px rgba(175,103,255,.8), 0 0 12px rgba(177,111,255,.55); }
    .document { position:absolute; z-index:2; width:42%; aspect-ratio:.71; left:29%; bottom:18%; clip-path:polygon(10% 0, 85% 7%, 100% 20%, 97% 100%, 0 90%, 2% 14%); background:linear-gradient(135deg, #efe9ff 0%, #b9a1ff 37%, #6f4bc9 78%, #b99cff 100%); border-radius:12px; filter:drop-shadow(0 12px 11px rgba(11,3,40,.72)) drop-shadow(0 0 13px rgba(183,132,255,.75)); box-shadow:inset 12px 5px 20px rgba(255,255,255,.55), inset -14px -18px 21px rgba(53,25,134,.4); }
    .document::before { content:""; position:absolute; top:1px; right:0; width:31%; height:24%; clip-path:polygon(0 0,100% 35%,100% 100%,13% 88%); background:linear-gradient(135deg,#7b5ed9,#efe8ff); box-shadow:-3px 4px 10px rgba(56,20,135,.42); }
    .document::after { content:""; position:absolute; inset:15% 22%; background:repeating-linear-gradient(to bottom, rgba(255,255,255,.62) 0 2px, transparent 2px 10px); opacity:.47; }
    .chip { position:absolute; z-index:2; width:20%; aspect-ratio:1.25; border-radius:8px; background:linear-gradient(145deg, #252142, #0c0d20 72%); border:1px solid rgba(185,151,255,.55); box-shadow:0 8px 12px #01020b, inset 0 1px rgba(255,255,255,.25), 0 0 13px rgba(128,72,241,.4); }
    .chip.a { left:0; bottom:16%; } .chip.b { right:0; bottom:12%; width:17%; } .chip.c { right:10%; bottom:0; width:18%; }
    .card--bottom .copy { position:absolute; left:45px; right:45px; bottom:42px; }
    .card--bottom .art { top:19px; bottom:auto; opacity:.82; }
    .card--abstract .diagram { position:absolute; top:47px; left:48px; width:41%; height:34%; opacity:.65; background:radial-gradient(circle at 28% 30%, rgba(189,151,255,.68) 0 2px, transparent 3px), radial-gradient(circle at 71% 25%, rgba(161,218,255,.53) 0 2px, transparent 3px), radial-gradient(circle at 55% 76%, rgba(190,142,255,.65) 0 2px, transparent 3px); }
    .card--abstract .diagram::before { content:""; position:absolute; inset:20% 9% 18%; background:linear-gradient(155deg, transparent 49%, rgba(170,142,255,.34) 49.5% 50.5%, transparent 51%), linear-gradient(25deg, transparent 49%, rgba(119,173,255,.25) 49.5% 50.5%, transparent 51%); }
    .card--ai .ai-orb { position:absolute; width:184px; aspect-ratio:1; right:50px; top:38px; border-radius:50%; background:radial-gradient(circle at 38% 30%, #b9b5ff, #6a3cc9 22%, #171337 57%, transparent 69%); filter:drop-shadow(0 0 22px rgba(141,88,255,.55)); opacity:.78; }
    .card--ai .ai-orb::before, .card--ai .ai-orb::after { content:""; position:absolute; inset:17%; border:1px solid rgba(225,216,255,.44); border-radius:50%; box-shadow:0 0 14px rgba(190,158,255,.46); }
    .card--ai .ai-orb::after { inset:34%; }
    .section-end { margin-top:65px; padding:36px 0 0; border-top:1px solid rgba(179,145,255,.22); display:flex; justify-content:space-between; gap:30px; align-items:center; color:#a6aac4; }
    .section-end strong { color:#e5dcff; font-size:18px; }
    @media (max-width:800px) { .site-header { padding:0 20px; height:72px; } nav a:not(.nav-cta) { display:none; } main{padding:35px 20px 70px}.cards{grid-template-columns:1fr;gap:18px}.card{min-height:420px;padding:35px}.card--bottom .copy{left:35px;right:35px;bottom:34px}.card--abstract .diagram{left:38px}.section-end{display:block}.section-end p{line-height:1.5} }
    @media (max-width:430px) { .card { min-height:455px; padding:31px 28px; }.card--bottom .copy { left:28px; right:28px; }.art { width:58%; right:3px; }.copy { max-width:100%; } h2{font-size:30px}.copy p{font-size:14px} }
  </style>
</head>
<body>
  <div class="page">
    <header class="site-header">
      <a href="#top" class="brand"><span class="brand-mark">✦</span>Balíčky</a>
      <nav aria-label="Hlavní navigace"><a href="#top" aria-current="page">Praktická část</a><a href="#balicky">Obsah balíčků</a><a href="#kontakt" class="nav-cta">Vybrat balíček</a></nav>
    </header>
    <main id="top">
      <div class="intro"><span class="eyebrow">Praktická část bez chaosu</span><h1>Začněte přesně tam,<br>kde právě jste.</h1><p>Čtyři cesty k praktické části, které vedou od prvního nápadu až po hotovou, přehledně vystavěnou práci.</p></div>
      <section class="cards" id="balicky" aria-label="Možnosti balíčků">
        <article class="card card--start"><div class="card__metal"></div><div class="card__topline"></div><div class="copy"><span class="tag">Nemám nic</span><h2>Nemám nic, takže<br>jsem v podstatě ani<br>nezačal/a</h2><p>Celou praktickou si v pohodě vytvoříte od začátku až do konce. Balíček obsahuje kompletní postup pro praktickou část, včetně všech částí, metodiky, charakteristiky, analýz a dalších kroků.</p><a class="card-link" href="#kontakt">Získat kompletní postup <span>→</span></a></div><div class="art"><div class="platform"></div><div class="document"></div><i class="chip a"></i><i class="chip b"></i><i class="chip c"></i></div></article>
        <article class="card card--abstract"><div class="card__metal"></div><div class="card__topline"></div><div class="copy"><span class="tag">Chybí mi část práce</span><h2>Nemohu s tím<br>pohnout</h2><p>I na tohle balíček myslí. Můžete se věnovat pouze jedné části. Najdete ji podle úvodního obsahu nebo popisů nad jednotlivými nadpisy.</p><a class="card-link" href="#kontakt">Najít potřebnou část <span>→</span></a></div><div class="diagram"></div></article>
        <article class="card card--bottom card--abstract"><div class="card__metal"></div><div class="card__topline"></div><div class="diagram"></div><div class="copy"><span class="tag">Mám v tom zmatek</span><h2>Potřebuji vidět<br>souvislosti</h2><p>Triky a postupy vás provedou všemi sekcemi. Jednoduše porovnáte, co už v práci máte, a co je potřeba doplnit.</p><a class="card-link" href="#kontakt">Srovnat si práci <span>→</span></a></div></article>
        <article class="card card--bottom card--ai"><div class="card__metal"></div><div class="card__topline"></div><div class="ai-orb"></div><div class="copy"><span class="tag">Chci použít AI</span><h2>Nevím ale jak<br>správně začít</h2><p>Balíček podrobně vysvětluje, jak AI jednoduše a účelně využít i v praktické části. Od promyšleného zadání po kontrolu výsledku.</p><a class="card-link" href="#kontakt">Projít AI postup <span>→</span></a></div></article>
      </section>
      <div class="section-end" id="kontakt"><strong>Vyberte si cestu, která odpovídá vaší práci.</strong><p>Každý blok funguje jako přímý vstup do konkrétní části balíčku.</p></div>
    </main>
  </div>
</body>
</html>`;

export default {
  async fetch(request, env, ctx) {
    void env;
    void ctx;
    if (new URL(request.url).pathname !== "/") return new Response("Not found", { status: 404 });
    return new Response(page, { headers: { "content-type": "text/html; charset=utf-8" } });
  },
};
