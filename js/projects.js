/* =====================================================================
   projects.js  —  Your project data + code that builds the cards
   =====================================================================
   WHY A SEPARATE FILE?
   Instead of hand-writing repetitive HTML for every project, we keep the
   DATA (a list of projects) separate from the PRESENTATION (how a card
   looks). To add a project you just add an object to the array below —
   the code turns it into HTML automatically. This is a core idea in
   programming: don't repeat yourself (DRY).
   ===================================================================== */


/* ---------------------------------------------------------------------
   1. THE DATA
   ---------------------------------------------------------------------
   `const` declares a value that won't be reassigned.
   `projects` is an ARRAY (a list), written with [ ].
   Each item is an OBJECT (a bundle of key: value pairs), written with { }.
   Edit these to describe YOUR projects. Leave `repo`/`demo` as "" (empty)
   to hide that link.
--------------------------------------------------------------------- */
const projects = [
  {
    icon: "🤖",
    title: "MCP Context Forge",
    description:
      "An open source registry and proxy that federates MCP, A2A, and " +
      "REST/gRPC APIs with centralized governance, discovery, and observability. " +
      "Optimizes Agent & Tool calling, and supports plugins.",
    tags: ["Python", "MCP", "REST APIs", "AI tooling"],
    repo: "https://github.com/IBM/mcp-context-forge",
    demo: "assets/swengdemo.mp4",
  },
  {
    icon: "📜",
    title: "Secrets of the Book of Kells — Video Game",
    description:
      "A video game built for Project 15, themed around the Book of Kells.",
    tags: ["Game Development", "Software Design", "React", "Frontend Design"],
    repo: "",
    demo: "",
    links: [
      { label: "Software Design", url: "assets/kells-software-design.mp4" },
      { label: "User Perspective", url: "assets/kells-user-perspective.mp4" },
    ],
  },
  {
    icon: "📡",
    title: "Morse Code Game — Raspberry Pi Pico",
    description:
      "An interactive Morse code learning game running on the Raspberry Pi Pico, " +
      "written in C and ARM assembly. Players tap a button to input dots and dashes; " +
      "the game decodes input in real time, drives a WS2812 RGB LED (green/orange/red " +
      "for lives), plays dot/dash tones and a congratulations melody via PWM buzzer, " +
      "and resets via watchdog after 9 seconds of inactivity. " +
      "Four levels of increasing difficulty — from character hints to full words from memory.",
    tags: ["C", "ARM Assembly", "Raspberry Pi Pico", "Embedded", "PWM", "PIO"],
    repo: "https://github.com/kcostell06/morse-code-pico",
    demo: "assets/morsedemo.mp4",
  },
  {
    icon: "🌳",
    title: "Binary Search Tree",
    description:
      "A generic, fully-tested Binary Search Tree in Java (adapted from " +
      "Sedgewick & Wayne) supporting insertion, search, floor/ceiling, " +
      "rank, select, and in-order traversal — with a comprehensive JUnit " +
      "test suite.",
    tags: ["Java", "Data Structures", "Algorithms", "JUnit"],
    repo: "https://github.com/kcostell06/Binary-Search-Tree",
    demo: "",
  },
  {
    icon: "🔗",
    title: "Generic Doubly Linked List",
    description:
      "A doubly linked list implemented from scratch in Java using generics " +
      "and the Iterator/ListIterator interfaces — supporting push, pop, " +
      "append, and bi-directional traversal, with full JUnit coverage.",
    tags: ["Java", "Data Structures", "Generics", "JUnit"],
    repo: "https://github.com/kcostell06/Doubly-Linked-List",
    demo: "",
  },
  {
    icon: "📐",
    title: "Collinearity Detection",
    description:
      "An algorithm in Java that counts sets of three collinear points " +
      "across three integer arrays, comparing a brute-force O(N³) approach " +
      "against a binary-search optimised O(N² log N) solution — with " +
      "empirical performance analysis.",
    tags: ["Java", "Algorithms", "Complexity Analysis"],
    repo: "https://github.com/kcostell06/Collinearity-Detection",
    demo: "",
  },
];


/* ---------------------------------------------------------------------
   2. BUILD ONE CARD'S HTML
   ---------------------------------------------------------------------
   A function is a reusable block of code. This one takes a single
   project object (`p`) and RETURNS a string of HTML for its card.
   We use a "template literal" (backticks ` `) which lets us drop
   variables straight into text with ${ ... }.
--------------------------------------------------------------------- */
function makeCard(p) {
  // Build the repo/demo links only if a URL was provided.
  // The ternary  condition ? A : B  means "if condition, use A, else B".
  const repoLink = p.repo
    ? `<a href="${p.repo}" target="_blank" rel="noopener">View Project ↗</a>`
    : "";
  const demoLink = p.demo
    ? `<a href="${p.demo}" target="_blank" rel="noopener">Demo Video ↗</a>`
    : "";
  // Optional extra named links: links: [{ label, url }]
  const extraLinks = (p.links || [])
    .map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${l.label} ↗</a>`)
    .join("");

  // .map() transforms each tag string into a <span>, then .join("")
  // glues them into one string with nothing between them.
  const tagHtml = p.tags
    .map((tag) => `<span>${tag}</span>`)
    .join("");

  return `
    <article class="project-card reveal">
      <div class="project-card__top">
        <span class="project-card__icon">${p.icon}</span>
        <div class="project-card__links">${repoLink}${demoLink}${extraLinks}</div>
      </div>
      <h3>${p.title}</h3>
      <p>${p.description}</p>
      <div class="project-card__tags">${tagHtml}</div>
    </article>
  `;
}


/* ---------------------------------------------------------------------
   3. PUT THE CARDS ON THE PAGE
   ---------------------------------------------------------------------
   document.getElementById finds the empty <div id="projects-grid"> in
   index.html. We build all cards, join them into one big string, and
   set it as that div's innerHTML (its inner content).
--------------------------------------------------------------------- */
const grid = document.getElementById("projects-grid");
if (grid) {
  grid.innerHTML = projects.map(makeCard).join("");
}
