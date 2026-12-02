/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT ME — everything personal on the site comes from here.
 *  Both the terminal intro and the main site read this file.
 * ─────────────────────────────────────────────────────────────
 */

/**
 * Leave `status` off for finished work. 'in-progress' shows a badge on the normal card;
 * 'planned' moves the item into the section's roadmap ("planned") list.
 */
export type ProjectStatus = 'in-progress' | 'planned'

export type Project = {
  slug: string // used by the `open <slug>` terminal command
  status?: ProjectStatus
  name: string
  description: string
  tags: string[]
  repo?: string
  live?: string
  /** Optional extra paragraphs shown on the project's own page (/projects/<slug>). */
  details?: string[]
  /** Optional bullet points shown on the project's own page, e.g. key features. */
  highlights?: string[]
  /**
   * Optional screenshots. Put the files in /public and use paths like '/projects/<slug>/shot.png'.
   * The first image is the cover: it's shown on the project card and leads the gallery.
   */
  images?: ProjectImage[]
  /**
   * Optional demo videos (put them in /public too). Used as the card cover when there are no images.
   * Strip location metadata before adding phone videos — iPhones embed GPS coordinates.
   */
  videos?: ProjectVideo[]
}

export type ProjectImage = { src: string; alt: string; caption?: string; width: number; height: number }

/** width/height are the displayed size (portrait phone video = 1080×1920). codecs: e.g. 'hvc1' for iPhone HEVC. */
export type ProjectVideo = { src: string; caption?: string; width: number; height: number; codecs?: string }

export type Social = { label: string; href: string; handle: string }


export const profile = {
  name: 'Carter Hemrick',
  handle: 'carterhemrick', // shown as the terminal user: yourhandle@portfolio
  role: 'Software Engineer',
  location: 'Delaware, USA',
  about: [
    "Hello! I'm an aspiring software engineer and data analyst. ",
  ],
  skills: {
    languages: ['TypeScript', 'Python', 'SQL', 'HTML', 'CSS'],
    frontend: ['React', 'TanStack Router', 'Tailwind CSS', 'shadcn/ui'],
    backend: ['TanStack Start', 'Node.js', 'PostgreSQL', 'REST / RPC'],
    tools: ['Git', 'Vite',  "VsCode"],
  } as Record<string, string[]>,
  projects: [
    {
      slug: 'crunchthecap',
      name: 'CrunchTheCap',
      description: 'NHL Salary cap website that allows people to explore each NHL  teams salary cap situation, specific players historical contracts. The site also incorperates plenty of tools tailored towards multiple different types of users, including fans, journalists, NHL front office staff, and more.',
      tags: ['React', 'TanStack Start', 'Neon PostgresSQL', 'shadcn/ui', 'Tailwind', "Cloudflare Workers", "Fumadocs"],
      live: 'https://crunchthecap.com',
      images: [
        {
          src: '/projects/crunchthecap/team-overview.png',
          alt: 'Philadelphia Flyers team page showing cap space, cap breakdown, trade protection, roster vitals and draft picks',
          caption: 'Team overview: cap space, breakdown, roster vitals & draft picks',
          width: 1835,
          height: 864,
        },
        {
          src: '/projects/crunchthecap/draft-ranking.png',
          alt: 'Rank Machine draft board: a drag-and-drop 2027 draft ranking next to a sortable prospect pool',
          caption: 'Rank Machine: build, publish & share your own draft rankings',
          width: 1761,
          height: 867,
        },
        {
          src: '/projects/crunchthecap/contracts-grid.png',
          alt: 'Year-by-year cap hit grid for the forwards on a roster, with UFA/ARB status and a waiver-eligibility tooltip',
          caption: 'Multi-year contract grid with expiry status & waiver tracking',
          width: 1756,
          height: 766,
        },
        {
          src: '/projects/crunchthecap/player-profile.png',
          alt: 'Player profile page with bio details, cap figures and career contract summary',
          caption: 'Player profile & contract history',
          width: 1529,
          height: 734,
        },
        {
          src: '/projects/crunchthecap/trade-tracker.png',
          alt: 'Trade tracker listing two trades with cap in, cap out and net cap change for each team',
          caption: 'Trade tracker with net cap impact per team',
          width: 1307,
          height: 619,
        },
        // Save the league-outlook screenshot as public/projects/crunchthecap/league-overview.png,
        // set its real width/height, then uncomment:
        // {
        //   src: '/projects/crunchthecap/league-overview.png',
        //   alt: 'League overview with recent signings, recent transactions and a league-wide cap outlook table',
        //   caption: 'League overview: recent signings, transactions & cap outlook for every team',
        //   width: 1309,
        //   height: 721,
        // },
      ],
    },
    {
      slug: 'rfid-spotify-jukebox',
      name: 'RFID Spotify Jukebox',
      description: 'A project that integrates RFID technology with Spotify to create an automated music selection system.',
      tags: ["Python", "Spotify API", "RFID", "Soldering"],
      repo: 'https://github.com/',
    },
    {
      slug: 'wrapped-anytime',
      name: 'Wrapped Anytime',
      description: 'A web app that allows users to view their Spotify Wrapped data at any time of the year, not just during the official Wrapped season.',
      tags: ['shadcn/ui', 'Tailwind', 'Spotify API', 'React', "Vite"],
      repo: 'https://github.com/carts88/spotify-wrapped',
      images: [
        {
          src: '/projects/wrapped-anytime/top-artist-and-song.png',
          alt: 'Wrapped summary showing the top artist and top song with album art, plus stats like favorite decade and oldest and newest songs',
          caption: 'Your top artist & song, with listening stats',
          width: 1192,
          height: 756,
        },
        {
          src: '/projects/wrapped-anytime/top-lists.png',
          alt: 'Side-by-side ranked lists of the top 10 artists and top 10 songs with artwork',
          caption: 'Top 10 artists & songs',
          width: 1008,
          height: 644,
        },
      ],
    },
    {
      slug: 'smart-pixel-clock',
      status: 'planned',
      name: 'Smart Pixel Clock',
      description:
        'A homemade smart digital clock with a pixel display and a built-in voice assistant, designed, wired and soldered from scratch.',
      tags: ['Hardware', 'Soldering', 'LED Matrix', 'Voice Assistant'],
      details: [
        'A desk clock that does more than tell time: a pixel screen for the clock face and at-a-glance info, and a voice assistant to ask it things hands-free.',
      ],
      highlights: [
        'Drive a pixel (LED matrix) display for the clock face, with custom fonts and animations',
        'Add a microphone and speaker for a wake-word voice assistant',
        'Show extra info on the screen, such as weather, timers and alarms',
        'Design and build a case to house the electronics',
      ],
    },
  ] satisfies Project[],
  /**
   * Research — same shape as projects, shown in its own section and at /research/<slug>.
   * Planned items: `highlights` is shown as the plan on the item's page.
   */
  research: [
    {
      slug: 'nhl-contract-projection',
      status: 'planned',
      name: 'NHL Contract Projection Model',
      description:
        "A model that projects the term and cap hit of upcoming NHL contracts, for both RFAs and UFAs, from a player's age, production, usage and the cap environment at signing.",
      tags: ['Python', 'pandas', 'scikit-learn', 'SQL'],
      details: [
        'Every offseason the same question comes up: what will this player sign for? The goal is a projection that answers it with a cap hit, a term and a range around both, rather than a single guess.',
      ],
      highlights: [
        "Build a dataset of historical NHL contracts joined to the player's stats and usage in the seasons before signing",
        'Model cap hit as a share of the upper limit, so projections stay comparable as the cap rises',
        'Project term and cap hit together, since the two trade off against each other',
        'Back-test against recent signing classes and publish the misses as well as the hits',
      ],
    },
    {
      slug: 'nhl-trade-value',
      status: 'planned',
      name: 'Trade Value Projection Model',
      description:
        'A model that puts NHL players, prospects and draft picks on one value scale, weighing projected performance against cap hit and term, to estimate what a fair trade looks like.',
      tags: ['Python', 'pandas', 'SQL'],
      details: [
        'Trades mix very different assets: a pending UFA, a 19-year-old prospect, a second-round pick. This project aims to price them on a common scale so a trade can be judged as a whole.',
        "The scale starts with draft picks. Following Eric Tulsky's approach, it looks at every pick-for-pick trade where the slot of each pick was already known, and fits the value curve that teams' own trades imply. Everything else is then priced in those pick-value units, one layer at a time.",
      ],
      highlights: [
        'Build a base value curve for draft slots from every pick-for-pick trade where both slots were known',
        "Extend it to future picks, whose slot isn't known yet, using the range of places the team could finish and a discount for the years until the draft",
        'Price players against that base from trades that swapped players for picks, adjusting for projected impact, cap hit and remaining term',
        "Account for salary retention and contract term in a trade's value",
        'Test the model against real trades to see where teams agree and disagree with it',
      ],
    },
  ] satisfies Project[],
  socials: [
    { label: 'GitHub', href: 'https://github.com/carts88', handle: '@carts88' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/carter-h-3b1a872a4/skills/edit/forms/new', handle: 'Carter H' },
    { label: 'Twitter', href: 'https://x.com/carterhemrick', handle: '@carterhemrick' },
  ] satisfies Social[],
  resumeUrl: '', // e.g. '/resume.pdf' (put the file in /public)
}
