/* ════════════════════════════════════════════════════════════════════
   CONTENT — edit this file to update the website.
   ════════════════════════════════════════════════════════════════════

   Quick guide
   ───────────
   • Text: just change the words between the quotes.
   • Images: drop the file in  public/images/  and write its filename,
     e.g.  photo: 'me.jpg'
   • Resume: drop your PDF in  public/  as  resume.pdf  (replace the old
     one). The "resume" link appears automatically once the file name is
     set below.
   • Lists (work, projects, posts, photos…): copy an existing { … } block,
     paste it, and change the values. Newest first.
   • Dates: write them as 'YYYY-MM-DD' (posts, photos) or any text you
     like (work, education).
   • Don't forget the comma after each } block.

   Writing blog posts (the `body` field)
   ─────────────────────────────────────
   Write between the backticks ` `. Leave an empty line between paragraphs.
     ## Heading               → a small heading
     - item                   → a bulleted list
     **bold**  *italic*       → bold / italic
     `code`                   → inline code
     [text](https://…)        → a link
     ![caption](photo.jpg)    → an image from public/images/  (on its own line)
   Set  draft: true  to hide a post on the live site (it still shows
   while you run `npm start`, so you can preview it).
   ════════════════════════════════════════════════════════════════════ */

/* ── about you ─────────────────────────────────────────────────────── */

export const site = {
  name: 'casper adamus',
  tagline: 'cse & math',            // shown after your name in the header

  photo: 'me.jpg',                 // in public/images/ — '' to hide
  photoCaption: 'me, with a good dog',

  // Home page intro. One string per paragraph.
  bio: [
    "Hi, I'm Casper :)",
    'I study Computer Engineering and Applied Mathematics at UConn (class of 2028). Right now I\'m a software engineer co-op at RTX, after interning there over the summer, and a software developer at i3.',
  ],

  // The typed-out words on the home page.
  roles: ['computer engineer', 'applied mathematician', 'software developer', 'builder of things'],

  // Short intro at the top of the about page.
  aboutIntro:
    "I'm Casper Adamus, a Computer Engineering & Applied Mathematics student at UConn. I've had the opportunity to be part of many influential projects and experiences.",

  location: 'Connecticut — U.S. citizen',
  status: 'open to opportunities', // '' to hide the green status line
  email: 'adamus.casper@gmail.com',

  resume: 'resume.pdf',            // file in public/ — '' to hide the resume links

  links: [
    { label: 'github',   url: 'https://github.com/casperadamus' },
    { label: 'linkedin', url: 'https://linkedin.com/in/casperadamus' },
  ],
};

/* ── resume ────────────────────────────────────────────────────────── */

export const work = [
  {
    role: 'Software Engineer Co-op',
    org: 'RTX',
    short: 'rtx (co-op)',           // name used in the sidebar
    place: 'East Hartford, CT',
    date: 'sep 2026 – now',
    summary: 'Back at RTX as a co-op on the CTC team.',
    points: [
      'Returning to RTX as a Software Engineer co-op on the CTC team, building on prior summer internship experience with the organization.',
    ],
  },
  {
    role: 'Software Developer',
    org: 'i3 (Internal Insights & Innovation)',
    short: 'i3',
    place: 'Storrs, CT',
    date: 'oct 2025 – now',
    summary: 'OCR ingestion with Google Cloud Vision, plus auth and account backends.',
    points: [
      'Engineered a high-throughput data ingestion pipeline leveraging the Google Cloud Vision API to perform OCR on complex nutrition labels, improving data-capture accuracy and throughput.',
      'Managed backend systems for account requests and user authentication supporting grant-sponsored initiatives.',
      'Collaborated directly with clients to gather requirements, provide technical guidance, and deliver tailored solutions aligned with grant objectives and stakeholder needs.',
    ],
  },
  {
    role: 'Software Engineer Intern',
    org: 'RTX',
    short: 'rtx (intern)',
    place: 'East Hartford, CT',
    date: 'jun 2026 – aug 2026',
    summary: 'Replaced a legacy project database with React + Django, saving over $1M.',
    points: [
      'Replaced a costly legacy project database system with a React frontend and Django backend, eliminating years of recurring maintenance overhead and saving the organization over $1M.',
      'Built an interactive React-based network-graph visualization mapping interconnected engine components, streamlining access to technical engine data.',
      'Developed a live calendar interface integrating an internal API to display real-time classroom information.',
    ],
  },
  {
    role: 'IT Intern',
    org: 'East Hartford Public Schools',
    short: 'east hartford ps',
    place: 'East Hartford, CT',
    date: 'jul 2025 – aug 2025',
    summary: 'A large classroom-technology rollout: networking, device management, and repairs.',
    points: [
      'Managed a large-scale classroom-technology rollout: network connectivity testing, device integration into centralized management consoles, and provisioning/repair of ChromeOS and Windows hardware to security and software standards.',
    ],
  },
  {
    role: 'Data & Client Support Intern',
    org: 'Pratt & Whitney',
    short: 'pratt & whitney',
    place: 'East Hartford, CT',
    date: 'jun 2024 – aug 2024',
    summary: 'Onboarding workflows for aerospace stakeholders; SQL fleet data for BI dashboards.',
    points: [
      'Streamlined end-to-end onboarding workflows for aerospace stakeholders and leveraged SQL to extract and normalize fleet data for client-facing BI dashboards.',
    ],
  },
];

export const education = [
  {
    name: 'University of Connecticut',
    place: 'Storrs, CT',
    date: 'aug 2025 – may 2028',
    body: 'Dual degree: B.S. Computer Engineering & B.A. Mathematics (Applied Mathematics). Expected May 2028.',
    note: 'Partial Differential Equations · Probability · Number Theory · Applied Linear Algebra · Numerical Analysis · Electrical Circuits · Digital Logic Design',
  },
  {
    name: 'CCSU, CT State & UConn',
    date: '2021 – 2025',
    body: 'Dual enrollment. Completed 51 college credits in high school, mostly physics and mathematics.',
  },
  {
    name: 'New Britain High School',
    date: '2025',
    body: 'Graduated, class of 2025.',
  },
];

export const skills = {
  languages: ['Python', 'Java', 'C/C++', 'TypeScript', 'JavaScript', 'SQL'],
  frameworks: ['React.js', 'Django', 'Node.js', 'Laravel', 'Power BI'],
  'tools & methods': ['Agile', 'Jira', 'ServiceNow', 'Git', 'Google Cloud Platform', 'requirements analysis', 'system integration'],
};

export const awards = [
  { name: 'Samsung Solve for Tomorrow, State Finalist', date: '2023', body: 'Connecticut state finalist; awarded $2,500 in prizes.' },
  { name: "Lt. Governor's Computing Challenge", date: '2022', body: 'Recognized for excellence in computing.' },
  { name: 'OSHA General Industry Safety & Health', date: 'cert.' },
  { name: 'Seal of Biliteracy, Polish', date: 'cert.' },
];

export const volunteering = ['Boys & Girls Club of New Britain', 'NBHS IT', 'Jan Paweł II Polish School'];

export const interests = ['hiking', 'volleyball', 'reading', 'pure mathematics', 'fly fishing'];

/* ── projects ──────────────────────────────────────────────────────── */

export const projects = [
  {
    title: 'light switch',
    status: 'active',
    link: 'https://github.com/casperadamus/pi-remote',
    summary: 'A web interface for running Python and Bash scripts on a Raspberry Pi over SSH.',
    description:
      'A full-stack remote-execution interface with a Node.js backend managing secure SSH connections, enabling users to trigger Python and Bash scripts on a Raspberry Pi through a web-based GUI with asynchronous execution.',
    tech: ['Node.js', 'JavaScript', 'SSH/SFTP', 'Bash'],
    image: '',                      // optional screenshot in public/images/
  },
  {
    title: 'personal website',
    status: 'active',
    link: 'https://github.com/casperadamus/personalwebsite',
    summary: 'This site. React, deployed to GitHub Pages.',
    description:
      'This site. A small React app deployed to GitHub Pages, with a Fibonacci figure on the front page.',
    tech: ['React', 'CSS', 'GitHub Pages'],
    image: '',
  },
];

/* ── photos ────────────────────────────────────────────────────────── */
// Shown on /photos and as thumbnails in the sidebar (newest 4).
// The photos link appears in the menu once there is at least one photo.

export const photos = [
  // TODO: placeholder. Add real photos to public/images/ and list them here.
  { file: 'me.jpg', caption: 'me, with a good dog', date: '' },
];

/* ── blog ──────────────────────────────────────────────────────────── */
// slug = the post's web address: /#/blog/<slug>. Lowercase, dashes, no spaces.
// The blog link appears in the menu once there is at least one published post.

export const posts = [
  {
    slug: 'example-post',
    title: 'Example post',
    date: '2026-12-23',
    summary: 'A one-line description shown in lists.',
    draft: true,                    // ← delete this line to publish
    body: `
This is an example post. It only appears while you run the site locally,
because it's marked as a draft. Copy this block to start a real post.

## A small heading

Paragraphs are separated by an empty line. You can use **bold**, *italic*,
\`inline code\`, and [links](https://github.com/casperadamus).

- lists work
- like this

![a caption under the image](me.jpg)
`,
  },
];
