// Builds the static pages: node build.mjs. Edit the text here, run it, commit the result.
// To show an email link on the site, set CONTACT_EMAIL before running it.
import fs from "node:fs";
const S = "https://theosux.github.io", UPDATED = "2026-12-29", MAIL = process.env.CONTACT_EMAIL || "";
const GH = "https://github.com/Theosux", LI = "https://www.linkedin.com/in/teodor-cotovanu/", IG = "https://www.instagram.com/teosux/";
const PRESS = "https://business-review.eu/tech/it/team-phage-wins-first-prize-worth-e2000-with-a-technology-that-detects-errors-and-attacks-on-gnss-signals-304046";
const a = (t, h) => `<a href="${h}">${t}</a>`;
const mail = MAIL ? a("Email", "mailto:" + MAIL) : "";

const projects = [
  { id: "phage", name: "Phage", year: "2026", text: "A smoke detector for GPS. Phage warns telecom sites, power substations and ports when their satellite signal is jammed or faked.",
    more: "It flagged 19 of 20 interference cases recorded at Jammertest 2025 in Norway, with a median first alarm of 6 seconds.", stack: "Python, C, SystemVerilog, Lean", links: [["Website", "https://phage.space"], ["Press", PRESS]] },
  { id: "resto", name: "Resto", year: "2026", text: "Live restaurant availability, straight from the till. Diners see which places have free tables right now.",
    more: "I co-founded it and built the product as CTO: apps, real-time server, POS integrations and an MCP server for AI assistants.", stack: "React, TypeScript, Supabase, Bun, WebSockets, Fly.io", links: [["Website", "https://restonow.app"]] },
  { id: "contest-workflow", name: "Cloudflight AI contest workflow", year: "2026", text: "AI agents that compete. They download, solve, check and submit each contest level.",
    more: "Five levels in about 9 minutes, and 9th place in the world.", stack: "Claude Code, Python, OR-Tools, multi-agent orchestration", links: [["Code", GH + "/ccc-ai-engineer-classic"]] },
  { id: "animation-framework", name: "Animation Framework", year: "2026", text: "A cartoon engine written entirely in code. 2D characters, 3D worlds, zero AI video.",
    more: "Custom ink, lens blur and lighting shaders, procedural textures and synthesised sound. It has rendered six full animated films.", stack: "TypeScript, three.js, GLSL, Remotion, Python", links: [["Code", GH + "/animation-framework"]] },
  { id: "shipit", name: "ShipIt", year: "2026", text: "Turns a week of Reddit complaints into scored business ideas, with a plan to win the first customer.",
    more: "Works in English and Romanian. Built with Iustin Epanu.", stack: "Next.js, TypeScript, GPT-4o-mini, Zod", links: [["Code", GH + "/ShipIt"]] },
  { id: "le-mot-ecrit", name: "Le mot écrit", year: "2023", text: "A French-language student magazine, online: culture, food, fashion, sport and technology.",
    more: "Written and built by a team of high-school editors.", stack: "Next.js, React", links: [["Read it", "https://projet-en-francais.vercel.app"], ["Code", GH + "/projet-en-francais"]] },
];
const contests = [
  { rank: "1st", c: "g", name: "12th CASSINI Hackathon Romania", when: "November 2026", result: "1st of 19 teams, €2,000, and a place in the European final", text: "EU Space for Peace and Resilience, run for the EU space agency (EUSPA). We won with Phage.", links: [["Press", PRESS], ["Phage", "https://phage.space"]] },
  { rank: "2nd", c: "s", name: "Cloudflight Coding Contest, Data/AI", when: "October 2026", result: "2nd in Cluj, 5th in Romania, 11th in the world", text: "An AI autopilot plus a game bot that taught itself to play, AlphaZero-style.", links: [["Code", GH + "/ccc-ai-engineer-data-ai"]] },
  { rank: "3rd", c: "b", name: "Cloudflight Coding Contest, Classic", when: "October 2026", result: "3rd in Cluj, 3rd in Romania, 9th in the world", text: "Powered by the AI contest workflow I built.", links: [["Code", GH + "/ccc-ai-engineer-classic"]] },
  { rank: "Finalist", c: "", name: "HACKSTAGE", when: "December 2026", result: "Finalist, top 21", text: "Beach, Please! Rewind turns festival-goers' own clips into personal films, backed by a simulation of 133,000 fans.", links: [["Demo", "https://bp-rewind.vercel.app"]] },
  { rank: "2026", c: "", name: "NASA Space Apps Challenge", when: "November 2026", result: "Built burnrate", text: "Traces every NASA microgravity flame test to its source: 24 investigations and 2,001 tests in one place.", links: [["Website", "https://burnrate.website"], ["Code", "https://github.com/d0br1n/flame-in-freefall"]] },
  { rank: "2026", c: "", name: "BANK/RUPT fintech hackathon", when: "November 2026", result: "Built SteadyPlan", text: "Instalment plans for dental clinics, with an AI agent that is never allowed to make up a number.", links: [] },
  { rank: "2025", c: "", name: "Craiova Hackathon", when: "October 2025", result: "Built SmoothAIOperator", text: "An AI control room for CNC factories that writes G-code and predicts when machine parts will fail.", links: [["Code", GH + "/frontend-for-hackathon"]] },
];

const bio = "Teodor Cotovanu is a software and AI engineer from Romania, studying Computer Science at Babeș-Bolyai University in Cluj-Napoca. Winner of the 12th CASSINI Hackathon Romania with Phage, 9th in the world at the Cloudflight Coding Contest, and co-founder and CTO of Resto.";
const person = {
  "@type": "Person", "@id": S + "/#person", name: "Teodor Cotovanu", givenName: "Teodor-Cristian", familyName: "Cotovanu",
  alternateName: ["Cotovanu Teodor", "Teodor Coțovanu", "Coțovanu Teodor", "Teodor-Cristian Cotovanu", "Teodor-Cristian Coțovanu", "Cotovanu Teodor-Cristian", "Teo Cotovanu", "Theosux"],
  description: bio, url: S + "/", ...(MAIL ? { email: "mailto:" + MAIL } : {}), jobTitle: "Software and AI Engineer", nationality: { "@type": "Country", name: "Romania" },
  homeLocation: { "@type": "Place", name: "Cluj-Napoca, Romania" },
  affiliation: { "@type": "CollegeOrUniversity", name: "Babeș-Bolyai University", url: "https://www.cs.ubbcluj.ro/" },
  alumniOf: { "@type": "HighSchool", name: "Mihai Eminescu National College, Botoșani" },
  award: contests.slice(0, 4).map((c) => `${c.result}, ${c.name}, ${c.when}`),
  knowsAbout: ["Artificial intelligence", "AI agents", "Multi-agent systems", "Machine learning", "Full-stack development", "TypeScript", "React", "Next.js", "Python", "PyTorch", "three.js", "GLSL", "PostgreSQL", "Supabase", "Claude Code", "Model Context Protocol"],
  knowsLanguage: ["ro", "en"], sameAs: [GH, LI, IG],
};

const page = ({ path, title, desc, type = "WebPage", body, extra = [], index = true }) => {
  const url = S + path;
  const ld = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebSite", "@id": S + "/#website", url: S + "/", name: "Teodor Cotovanu", inLanguage: "en", publisher: { "@id": S + "/#person" } },
    { "@type": type, "@id": url + "#page", url, name: title, description: desc, inLanguage: "en", dateModified: UPDATED, isPartOf: { "@id": S + "/#website" }, [type === "ProfilePage" ? "mainEntity" : "about"]: { "@id": S + "/#person" } },
    person, ...extra] };
  const nav = [["Projects", "/#projects"], ["Contests", "/#contests"], ["About", "/about/"], ["CV", "/cv/"]].map(([t, h]) => `<a href="${h}"${h === path ? ' aria-current="page"' : ""}>${t}</a>`).join("");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="author" content="Teodor Cotovanu">
<meta name="robots" content="${index ? "index, follow, max-image-preview:large" : "noindex"}">
${index ? `<link rel="canonical" href="${url}">\n` : ""}<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#1c1521" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/sg-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css">
<meta property="og:type" content="${type === "ProfilePage" ? "profile" : "website"}">
<meta property="og:site_name" content="Teodor Cotovanu">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${S}/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Teodor Cotovanu, software and AI engineer">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="wrap top"><a href="/">Teodor Cotovanu</a><nav aria-label="Main">${nav}</nav></header>
<main id="main" class="wrap">
${body}
</main>
<footer><div class="wrap"><p>Teodor Cotovanu, Cluj-Napoca, Romania</p><p class="links"><a rel="me" href="${GH}">GitHub</a><a rel="me" href="${LI}">LinkedIn</a><a rel="me" href="${IG}">Instagram</a>${mail}</p></div></footer>
</body>
</html>
`;
};
const links = (l) => (l.length ? `<p class="links">${l.map(([t, h]) => a(t, h)).join("")}</p>` : "");

const home = page({ path: "/", title: "Teodor Cotovanu | Software and AI engineer", type: "ProfilePage",
  desc: "Teodor Cotovanu, software and AI engineer in Cluj-Napoca, Romania. CASSINI Hackathon winner, 9th in the world at the Cloudflight Coding Contest.",
  extra: [{ "@type": "ItemList", name: "Projects by Teodor Cotovanu", itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "CreativeWork", name: p.name, description: p.text, url: `${S}/#${p.id}`, sameAs: p.links[0][1], dateCreated: p.year, contributor: { "@id": S + "/#person" } } })) }],
  body: `<div class="hero">
<h1>Teodor Cotovanu</h1>
<p class="lede">I build AI products and win hackathons with them. Software and AI engineer in Cluj-Napoca, Romania.</p>
<p class="links">${a("GitHub", GH)}${a("LinkedIn", LI)}${a("CV", "/cv/")}${mail}</p>
<figure class="frame"><img src="/engine.webp" srcset="/engine-960.webp 960w, /engine.webp 1920w" sizes="(max-width: 70rem) 95vw, 66rem" width="1920" height="1080" fetchpriority="high" alt="Cartoon village lane at sunset: a man in a top hat, a sheep, a duck and a rooster stare as a huge explosion rises behind them"><figcaption>A frame from my ${a("animation engine", "#animation-framework")}. Every pixel is drawn by code.</figcaption></figure>
</div>
<section id="projects"><h2>Projects</h2><div class="projects">
${projects.map((p) => `<article id="${p.id}"><h3>${p.name}</h3><p>${p.text} ${p.more}</p><p class="stack">${p.stack}</p>${links(p.links)}</article>`).join("\n")}
</div></section>
<section id="contests"><h2>Contests and hackathons</h2><ol class="contests">
${contests.map((c) => `<li><span class="rank ${c.c ? "big " + c.c : ""}" aria-hidden="true">${c.rank}</span><div><h3>${c.name}</h3><p><span class="result">${c.result}.</span> <span class="soft">${c.when}</span></p><p>${c.text}</p>${links(c.links)}</div></li>`).join("\n")}
</ol></section>` });

const about = page({ path: "/about/", title: "About Teodor Cotovanu", type: "ProfilePage",
  desc: "About Teodor Cotovanu (Teodor-Cristian Coțovanu): software and AI engineer, Computer Science student at Babeș-Bolyai University, CASSINI Hackathon winner.",
  extra: [{ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Teodor Cotovanu", item: S + "/" }, { "@type": "ListItem", position: 2, name: "About", item: S + "/about/" }] }],
  body: `<div class="prose hero">
<h1>About Teodor Cotovanu</h1>
<p class="lede">${bio}</p>

<h2 id="now">What I do</h2>
<p>I take products from an empty folder to a live site: database, backend, interface, pitch. AI agents are my main tool, and I build the workflows that make them fast and reliable.</p>
<p>In the last three months of 2026 my teams won the Romanian edition of a European space hackathon, placed 9th and 11th in the world on the same day, and reached the HACKSTAGE final.</p>

<h2 id="work">Work</h2>
<h3>Phage, founding team</h3>
<p class="soft">November 2026 to now</p>
<p>A smoke detector for GPS. I work on sales and customer research, and run benchmark studies on the detector. I researched 182 real GPS attack cases, contacted more than 400 people in the field, and ran calls with networks, labs and funds. ${a("phage.space", "https://phage.space")}</p>
<h3>Resto, co-founder and CTO</h3>
<p class="soft">May to December 2026</p>
<p>Live restaurant availability from the point-of-sale system. I designed and built the diner app, the venue and operator panels, the real-time server and the POS integrations. ${a("restonow.app", "https://restonow.app")}</p>
<h3>Social media manager, two companies in Bucharest</h3>
<p class="soft">May to August 2024</p>
<p>Produced and edited close to 1,000 videos.</p>

<h2 id="awards">Awards</h2>
<ul>
${contests.slice(0, 4).map((c) => `<li><strong>${c.name}</strong>, ${c.when}: ${c.result}.</li>`).join("\n")}
</ul>
<p>${a("All contests and hackathons", "/#contests")}</p>

<h2 id="projects">Projects</h2>
<ul>
${projects.map((p) => `<li>${a(p.name, "/#" + p.id)}: ${p.text}</li>`).join("\n")}
</ul>

<h2 id="education">Education</h2>
<dl>
<dt>2025 to 2028</dt><dd>BSc Computer Science, Babeș-Bolyai University, Cluj-Napoca. Now in year 2.</dd>
<dt>2021 to 2025</dt><dd>Mihai Eminescu National College, Botoșani. Maths and informatics olympiads.</dd>
</dl>

<h2 id="skills">Skills</h2>
<dl>
<dt>AI</dt><dd>AI agents, multi-agent workflows, Claude Code, MCP, LLM APIs, PyTorch, scikit-learn</dd>
<dt>Web</dt><dd>TypeScript, React, Next.js, Tailwind, Bun, WebSockets</dd>
<dt>Graphics</dt><dd>three.js, GLSL, Remotion</dd>
<dt>Data and cloud</dt><dd>PostgreSQL, Supabase, SQL, Fly.io, Vercel, Netlify</dd>
<dt>Languages</dt><dd>Python, Java, C++, C, JavaScript, x86 Assembly</dd>
<dt>Spoken</dt><dd>Romanian (native), English (C1, Cambridge)</dd>
</dl>

<h2 id="certificates">Certificates</h2>
<ul>
<li>Claude Academy: ${a("Claude Code 101", "https://academy.claude.com/verify/d5c518c295989d5c319f39f7ed0bd827")}, ${a("Claude 101", "https://academy.claude.com/verify/1f65a9578fe9149f8cb6220e24360ce7")}, ${a("AI Fluency", "https://academy.claude.com/verify/d382a293963ddf0f9e756188d2e7c4ea")}</li>
<li>Cambridge English, C1</li>
</ul>

<h2 id="volunteering">Volunteering</h2>
<p>Teacher assistant at Cambridge Star Centre in Botoșani, helping children prepare for their English exams.</p>

<h2 id="contact">Contact</h2>
<p>My full name is Teodor-Cristian Coțovanu, also written Cotovanu Teodor. These are my official profiles.</p>
<dl>
<dt>LinkedIn</dt><dd>${a("in/teodor-cotovanu", LI)}</dd>
<dt>GitHub</dt><dd>${a("Theosux", GH)}</dd>
<dt>Instagram</dt><dd>${a("@teosux", IG)}</dd>${MAIL ? `\n<dt>Email</dt><dd>${a(MAIL, "mailto:" + MAIL)}</dd>` : ""}
</dl>
</div>` });

const cv = page({ path: "/cv/", title: "CV | Teodor Cotovanu", desc: "CV of Teodor Cotovanu, software and AI engineer: experience, projects, awards, education and skills. Download as PDF.",
  body: `<div class="prose hero">
<h1>CV</h1>
<p class="lede">${bio}</p>
<p class="links">${a("Download the PDF", "/Teodor-Cotovanu-CV.pdf")}${a("Full profile", "/about/")}</p>
</div>
<figure class="frame"><a href="/Teodor-Cotovanu-CV.pdf"><img src="/cv.webp" width="1240" height="1754" alt="One-page CV of Teodor Cotovanu. The same content is on the About page."></a></figure>` });

const nf = page({ path: "/404.html", index: false, title: "Page not found | Teodor Cotovanu", desc: "This page does not exist.", body: `<div class="prose hero"><h1>Page not found</h1><p class="lede">This address does not exist. ${a("Go to the home page", "/")}.</p></div>` });

for (const d of ["about", "cv"]) fs.mkdirSync(d, { recursive: true });
fs.writeFileSync("index.html", home); fs.writeFileSync("about/index.html", about); fs.writeFileSync("cv/index.html", cv); fs.writeFileSync("404.html", nf);
fs.writeFileSync("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${S}/sitemap.xml\n`);
fs.writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["/", "/about/", "/cv/"].map((p) => `<url><loc>${S}${p}</loc><lastmod>${UPDATED}</lastmod></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync("favicon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect x="3" y="3" width="58" height="58" rx="9" fill="#f7c948" stroke="#2b1d30" stroke-width="6"/><path d="M17 19h30v8H36v20h-8V27H17z" fill="#2b1d30"/></svg>\n`);
