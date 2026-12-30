/**
 * PROJECT CATALOG & CASE STUDY DATA
 * ---------------------------------------------------------------------------
 * Each project includes strictly honest, non-fabricated case study sections.
 * Duration, research findings, metrics, and usability outcomes are clearly
 * marked where you can add real data later without inventing fake numbers.
 */

export type ProjectCategory =
  | 'All Projects'
  | 'UI/UX Design'
  | 'Web Design'
  | 'Mobile Apps'
  | 'XR & Experiments'
  | 'Branding';

export type MockupId =
  | 'moodify'
  | 'messconnect'
  | 'queueless'
  | 'croeso'
  | 'tiffin'
  | 'spotify-xr'
  | 'starblaze';

export interface CaseStudySection {
  id: string;
  label: string;
  heading: string;
  body: string[];
  bullets?: string[];
  highlightNote?: string;
  layout?: 'text' | 'split' | 'tokens' | 'flows' | 'persona' | 'decisions' | 'screens' | 'wireframe-compare';
  items?: Array<{
    title: string;
    detail: string;
    meta?: string;
  }>;
  tokens?: {
    palette: Array<{ name: string; hex: string }>;
    typography: Array<{ role: string; value: string }>;
  };
  flowSteps?: Array<{ step: string; action: string; outcome: string }>;
  persona?: {
    name: string;
    context: string;
    goals: string[];
    frustrations: string[];
  };
}

export interface ProjectData {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  filters: Exclude<ProjectCategory, 'All Projects'>[];
  shortDescription: string;
  featured: boolean;
  year: string;
  role: string;
  tools: string[];
  duration: string;
  statusNote: string;
  mockupId: MockupId;
  accentColor: string;
  previewImage?: string;
  heroSummary: string;
  caseStudySections: CaseStudySection[];
  learnings: string[];
  nextSlug: string;
}

export const PROJECT_FILTERS: ProjectCategory[] = [
  'All Projects',
  'UI/UX Design',
  'Web Design',
  'Mobile Apps',
  'XR & Experiments',
  'Branding',
];

export const PROJECTS: ProjectData[] = [
  {
    slug: 'moodify',
    number: '01',
    title: 'Moodify',
    subtitle: 'Music Application',
    categoryLabel: 'Mobile Application / UI/UX Design',
    filters: ['UI/UX Design', 'Mobile Apps'],
    shortDescription:
      'A music application that helps users discover playlists based on their current mood.',
    featured: true,
    year: 'Concept Study',
    role: 'UI/UX Designer (End-to-End Concept)',
    tools: ['Figma', 'Adobe Illustrator', 'Prototyping'],
    duration: 'Self-paced Concept',
    statusNote: 'Concept case study — visuals & flows prepared for portfolio showcase.',
    mockupId: 'moodify',
    accentColor: '#FF632B',
    previewImage: 'images/projects/moodify-cover-midnight.jpg',
    heroSummary:
      'Most music apps ask you to pick a genre or remember an artist when all you really know is how you feel. Moodify reframes discovery around emotional intent—calm, restless, focused, nostalgic—so getting to the right soundtrack takes seconds.',
    caseStudySections: [
      {
        id: 'overview',
        label: '01 / Overview',
        heading: 'Designing music discovery around emotion, not catalogs.',
        body: [
          'Opening a streaming app during a late-night commute or study block often turns into endless scrolling through editorial shelves. Moodify starts from a simpler question: "How do you want this moment to sound?"',
          'The interface keeps album artwork front and center inside a restrained dark shell, letting color, pacing, and mood tags drive the atmosphere without visual noise.',
        ],
      },
      {
        id: 'problem',
        label: '02 / Problem & Objectives',
        heading: 'Choice overload kills the moment you want to press play.',
        body: [
          'Traditional streaming hierarchies organize tracks by genre, release date, or algorithmic charts. Those work well when you already know what you want, but add friction when you are picking audio purely by emotional state.',
        ],
        bullets: [
          'Reduce decision time between opening the app and starting a resonant track.',
          'Make mood selection tactile and immediate rather than hidden inside search filters.',
          'Give playlists visual personality without distracting from playback controls.',
          'Keep one-handed thumb navigation effortless on mobile viewports.',
        ],
        highlightNote: 'Objective: Shift first interaction from "Search" to "Tune your mood."',
      },
      {
        id: 'research',
        label: '03 / Research Approach',
        heading: 'Framing listening habits before drawing screens.',
        body: [
          'This concept focuses on mapping everyday listening triggers—commuting, late-night wind-downs, deep work, and social hangouts—to understand what cues help someone commit to a playlist.',
          'Qualitative listening observations framed the initial concept. Structured participant interviews and task-timing sessions are planned for the next validation round rather than simulated with synthetic data.',
        ],
        layout: 'decisions',
        items: [
          {
            title: 'Key Hypothesis',
            detail: 'Listeners mentally categorize music by energy and mood ("slow rain," "midnight drive") more often than formal genre labels.',
            meta: 'HYPOTHESIS',
          },
          {
            title: 'Primary Friction',
            detail: 'Long horizontal carousels force repetitive scanning before a user hears a single preview note.',
            meta: 'OBSERVATION',
          },
          {
            title: 'Testing Plan',
            detail: 'Validate mood-dial comprehension and playlist switching speed through moderated prototype sessions.',
            meta: 'NEXT STEP',
          },
        ],
      },
      {
        id: 'ia-flow',
        label: '04 / Flow & Architecture',
        heading: 'Three taps from open to flow state.',
        layout: 'flows',
        body: [
          'Information architecture strips secondary feeds away from the home canvas so the mood selector, quick audio preview, and active mini-player live in one continuous vertical rhythm.',
        ],
        flowSteps: [
          { step: '01', action: 'Open Home', outcome: 'Immediate mood spectrum greets user above the fold.' },
          { step: '02', action: 'Pick Energy & Tone', outcome: 'Deck shifts artwork, BPM cue, and recommended mixes.' },
          { step: '03', action: 'Sample & Lock', outcome: 'Play instantly or blend adjacent moods into a live queue.' },
          { step: '04', action: 'Refine Playback', outcome: 'Minimal player with lyrics focus, queue peek, and sleep cue.' },
        ],
      },
      {
        id: 'design-system',
        label: '05 / Design System',
        heading: 'Dark listening stage with warm tactile accents.',
        layout: 'tokens',
        body: [
          'Because album artwork already carries dense color information, the UI chrome stays strictly monochrome charcoal and off-white, reserving burnt orange exclusively for active playback states and mood selection.',
        ],
        tokens: {
          palette: [
            { name: 'Stage Black', hex: '#0B0B0B' },
            { name: 'Deck Surface', hex: '#141414' },
            { name: 'Control Rail', hex: '#1F1F1F' },
            { name: 'Accent Pulse', hex: '#FF632B' },
            { name: 'Primary Ink', hex: '#F5F5F5' },
          ],
          typography: [
            { role: 'Track & Mood Title', value: 'Space Grotesk · 24px / -0.03em' },
            { role: 'Artist & Meta', value: 'Inter · 13px / 400' },
            { role: 'Timecode & BPM', value: 'IBM Plex Mono · 11px / tabular-nums' },
          ],
        },
      },
      {
        id: 'wireframe-compare',
        label: '06 / Wireframe vs Final UI',
        heading: 'Structural clarity underneath expressive artwork.',
        layout: 'wireframe-compare',
        body: [
          'Toggle between the low-fidelity structural blueprint and the final composed interface directly below — or turn on Designer Mode (press D) anywhere on the site to inspect all mockups live.',
        ],
      },
      {
        id: 'decisions',
        label: '07 / Design Decisions',
        heading: 'Small choices that shape the feel.',
        layout: 'decisions',
        body: [],
        items: [
          {
            title: 'Why mood chips over a complex slider matrix?',
            detail: 'A 2D coordinate pad looks clever in screenshots, but single-word emotional chips paired with an intensity toggle stay far easier to read and tap with one thumb.',
            meta: 'USABILITY',
          },
          {
            title: 'Why dark-first chrome?',
            detail: 'Music is often selected in dim rooms or evening transit. A low-glare canvas keeps contrast comfortable and lets cover photography set the tone.',
            meta: 'ATMOSPHERE',
          },
          {
            title: 'Why persistent BPM & runtime metadata?',
            detail: 'Monospace runtime hints give listeners subtle pacing cues before committing to a playlist.',
            meta: 'INFORMATION SCENT',
          },
        ],
      },
    ],
    learnings: [
      'Restraint in UI chrome makes expressive content like album artwork feel far more intentional.',
      'Mapping navigation around user intent rather than database taxonomy drastically simplifies early screens.',
      'Next iteration: conduct structured listening tests with real participants and add quantitative task timings here.',
    ],
    nextSlug: 'messconnect',
  },
  {
    slug: 'messconnect',
    number: '02',
    title: 'MessConnect',
    subtitle: 'Student Mess Management Platform',
    categoryLabel: 'Web Application / UX Design',
    filters: ['UI/UX Design', 'Web Design'],
    shortDescription:
      'A student-focused platform that brings daily menus, mess information, feedback and suggestions into one place.',
    featured: true,
    year: 'Campus UX Concept',
    role: 'UX Designer & UI Designer',
    tools: ['Figma', 'User Flows', 'Wireframing', 'HTML / CSS'],
    duration: 'Self-paced Concept',
    statusNote: 'Campus-focused web application concept. Add verified survey/feedback data when ready.',
    mockupId: 'messconnect',
    accentColor: '#FF632B',
    heroSummary:
      'Hostel dining information usually lives scattered across WhatsApp forwards, PDFs, and notice boards. MessConnect consolidates today’s menu, meal timings, announcements, and student feedback into one calm, scannable dashboard.',
    caseStudySections: [
      {
        id: 'overview',
        label: '01 / Overview',
        heading: 'One reliable source of truth for campus dining.',
        body: [
          'Checking what is being served for lunch shouldn’t require digging through three group chats. MessConnect brings menus, live dining updates, structured feedback, and menu suggestions together so both students and mess committees operate with clarity.',
          'The web layout prioritizes quick morning scanning first — meal window, highlights, and dietary markers — while giving committee members a transparent queue of student feedback.',
        ],
      },
      {
        id: 'problem',
        label: '02 / Problem Statement',
        heading: 'Fragmented updates create avoidable daily friction.',
        body: [
          'When meal changes, special menus, or timing notices are posted informally across messaging groups, students miss updates and feedback rarely reaches decision-makers in a structured form.',
        ],
        bullets: [
          'Centralize daily and weekly menus with unmistakable active-meal highlighting.',
          'Turn vague complaints into structured ratings and actionable dish suggestions.',
          'Surface dining hours, special announcements, and holiday notices visibly.',
          'Balance student simplicity with committee-level moderation tools.',
        ],
      },
      {
        id: 'persona',
        label: '03 / Persona Frame',
        heading: 'Designing around hurried mornings and late-night checks.',
        layout: 'persona',
        body: [
          'Archetype persona framed to guide screen prioritization ahead of formal field interviews.',
        ],
        persona: {
          name: 'Hostel Resident Student (Archetype)',
          context: 'Checks meal details between classes, lectures, and evening studio hours on both phone and laptop.',
          goals: [
            'Know today’s breakfast, lunch, snacks, and dinner in under five seconds.',
            'Flag a genuine quality issue or suggest a menu tweak without awkwardness.',
            'See whether committee announcements changed meal timing today.',
          ],
          frustrations: [
            'Scrolling through buried PDF menus and noisy group messages.',
            'Submitting feedback into a void with no visible response or status.',
            'No quick glance at what is happening right now vs tomorrow.',
          ],
        },
      },
      {
        id: 'ia-flow',
        label: '04 / Information Architecture',
        heading: 'Structured by urgency: Now, This Week, Voice.',
        layout: 'flows',
        body: [
          'The dashboard organizes information strictly by how frequently a student checks it, putting the active meal slot and live notice strip permanently at the top of the workspace.',
        ],
        flowSteps: [
          { step: '01', action: 'Live Meal Card', outcome: 'Highlights the current serving window and menu items.' },
          { step: '02', action: 'Weekly Schedule', outcome: 'Scannable day-by-day grid with veg/special indicators.' },
          { step: '03', action: 'Feedback Loop', outcome: 'Quick meal pulse rating plus optional structured comment.' },
          { step: '04', action: 'Suggestion Board', outcome: 'Upvotable ideas with transparent committee status tags.' },
        ],
      },
      {
        id: 'wireframe-compare',
        label: '05 / Wireframe vs Final UI',
        heading: 'Dense utility made calm through spacing and typographic rhythm.',
        layout: 'wireframe-compare',
        body: [
          'Flip the toggle below to compare the underlying 12-column dashboard grid against the finished dark-mode MessConnect interface.',
        ],
      },
      {
        id: 'design-system',
        label: '06 / Design System',
        heading: 'Clean tabular layout built for repeated daily scanning.',
        layout: 'tokens',
        body: [
          'The visual system favors hairline rules over heavy card boxes, letting time labels, status badges, and menu lists stay effortless to read at a glance.',
        ],
        tokens: {
          palette: [
            { name: 'Canvas', hex: '#0F0F0F' },
            { name: 'Panel', hex: '#161616' },
            { name: 'Rule Line', hex: '#292929' },
            { name: 'Live Slot Accent', hex: '#FF632B' },
            { name: 'Text Primary', hex: '#F5F5F5' },
          ],
          typography: [
            { role: 'Dashboard Heading', value: 'Space Grotesk · 28px / -0.03em' },
            { role: 'Menu Rows', value: 'Inter · 14px / 1.5' },
            { role: 'Times & Status Codes', value: 'IBM Plex Mono · 11px / uppercase' },
          ],
        },
      },
    ],
    learnings: [
      'Everyday student tools benefit more from speed and predictability than flashy visuals.',
      'Showing feedback status (Received → Under Review → Updated) builds trust far better than a bare submit form.',
      'Future work: collect real hostel pilot feedback and publish verified usability findings.',
    ],
    nextSlug: 'queueless',
  },
  {
    slug: 'queueless',
    number: '03',
    title: 'QueueLess',
    subtitle: 'Smart Queue Management Application',
    categoryLabel: 'Mobile Application / Product Design',
    filters: ['UI/UX Design', 'Mobile Apps'],
    shortDescription:
      'A digital queue management experience that allows users to book tokens remotely and track their position in real time.',
    featured: true,
    year: 'Product Design Concept',
    role: 'Product & UI/UX Designer',
    tools: ['Figma', 'User-Flow Mapping', 'Prototyping'],
    duration: 'Self-paced Concept',
    statusNote: 'Product design concept. No synthetic wait-time reduction statistics included.',
    mockupId: 'queueless',
    accentColor: '#FF632B',
    heroSummary:
      'Waiting in physical lines steals attention simply because you never know how long it will take or if stepping away means losing your spot. QueueLess replaces anxious standing with remote token booking, transparent live tracking, and timely turn alerts.',
    caseStudySections: [
      {
        id: 'overview',
        label: '01 / Overview',
        heading: 'Turning uncertain waiting into calm, predictable time.',
        body: [
          'Whether at a clinic counter, bank branch, campus office, or service desk, the worst part of a queue isn’t just duration — it’s uncertainty. QueueLess puts live queue status directly in a user’s pocket so they can book a slot remotely and arrive right as their turn approaches.',
        ],
      },
      {
        id: 'problem',
        label: '02 / Problem & Objectives',
        heading: 'Why physical lines feel longer than they are.',
        body: [
          'Without clear position feedback, people stand rigidly in crowded lobbies afraid of missing their number being called.',
        ],
        bullets: [
          'Allow effortless remote token generation for nearby counters and services.',
          'Present current token, remaining turns, and estimated arrival window unambiguously.',
          'Deliver progressive nudges ("5 turns away," "Head to Counter 3") instead of noisy spam.',
          'Provide a graceful buffer/pause flow when someone runs two minutes late.',
        ],
      },
      {
        id: 'ia-flow',
        label: '03 / Core User Flow',
        heading: 'From discovery to counter in four clear states.',
        layout: 'flows',
        body: [
          'Each screen commits to a single primary question so stressed users on the move never have to hunt for information.',
        ],
        flowSteps: [
          { step: '01', action: 'Choose Service', outcome: 'Browse nearby venues with current queue load hints.' },
          { step: '02', action: 'Reserve Token', outcome: 'Receive unique ticket ID and live counter assignment.' },
          { step: '03', action: 'Track Live', outcome: 'Watch progress ring advance and get calm push nudges.' },
          { step: '04', action: 'Check In', outcome: 'Show ticket barcode/code when called; complete smoothly.' },
        ],
      },
      {
        id: 'wireframe-compare',
        label: '04 / Wireframe vs Final UI',
        heading: 'High-contrast legibility designed for a quick glance while walking.',
        layout: 'wireframe-compare',
        body: [
          'Switch between wireframe layout bones and the finished multi-screen mobile presentation.',
        ],
      },
      {
        id: 'decisions',
        label: '05 / Design Decisions',
        heading: 'Reducing cognitive load during impatient moments.',
        layout: 'decisions',
        body: [],
        items: [
          {
            title: 'Oversized Token Number',
            detail: 'Your ticket code dominates the screen vertically so it can be scanned from arm’s length at a busy counter.',
            meta: 'LEGIBILITY',
          },
          {
            title: 'Progressive Alert Cadence',
            detail: 'Instead of constant status pings, notifications escalate gently only when action is actually needed.',
            meta: 'CALM TECH',
          },
          {
            title: 'One-Tap "Running Late" Defer',
            detail: 'Real life happens. Offering a controlled skip-by-two option preserves fairness without forcing users to re-queue from zero.',
            meta: 'EDGE CASE',
          },
        ],
      },
    ],
    learnings: [
      'Designing for real-world movement demands bigger tap targets, higher contrast, and ruthless text reduction.',
      'Edge cases (late arrival, counter pause, cancelled slot) define whether a queue app feels trustworthy.',
      'Next step: run hallway usability tests and log real task-completion observations.',
    ],
    nextSlug: 'croeso',
  },
  {
    slug: 'croeso',
    number: '04',
    title: 'Croeso',
    subtitle: 'College Freshers Event Website',
    categoryLabel: 'Web Design / Event Experience',
    filters: ['Web Design', 'UI/UX Design', 'Branding'],
    shortDescription:
      'An expressive digital home for a college freshers event—bringing schedules, identity, and campus energy together.',
    featured: false,
    year: 'SID Nagpur Event',
    role: 'Web Designer & PR/Social Media Lead',
    tools: ['Figma', 'HTML', 'CSS', 'Adobe Illustrator'],
    duration: 'Event Cycle',
    statusNote: 'Built around live college event storytelling — update event date/lineup details as needed.',
    mockupId: 'croeso',
    accentColor: '#FF632B',
    previewImage: 'images/projects/croeso-stage.jpg',
    heroSummary:
      'Croeso ("Welcome" in Welsh) deserved a digital invite that felt like stepping inside a design-college event rather than reading a plain poster PDF. The website pairs bold editorial typography, clear event scheduling, and high-energy atmosphere.',
    caseStudySections: [
      {
        id: 'overview',
        label: '01 / Overview',
        heading: 'Setting the tone before the doors even open.',
        body: [
          'As part of event PR and digital outreach at Symbiosis Institute of Design, Nagpur, creating a live event website meant uniting identity, clarity, and excitement in one link students actually wanted to share.',
        ],
      },
      {
        id: 'objectives',
        label: '02 / Objectives',
        heading: 'Practical information wrapped in memorable atmosphere.',
        body: [],
        bullets: [
          'Give incoming freshers an unmistakable visual welcome that reflects campus culture.',
          'Keep venue, timing, dress code, and schedule scannable on mobile screens.',
          'Maintain visual cohesion across pre-event teasers, the live site, and post-event recaps.',
        ],
      },
      {
        id: 'wireframe-compare',
        label: '03 / Wireframe vs Final UI',
        heading: 'Editorial hierarchy built for quick mobile RSVP reading.',
        layout: 'wireframe-compare',
        body: [
          'Inspect how the minimal poster grid transforms into a dramatic dark web experience.',
        ],
      },
      {
        id: 'decisions',
        label: '04 / Creative Direction',
        heading: 'Stage lighting as a digital palette.',
        layout: 'decisions',
        body: [],
        items: [
          {
            title: 'High-Contrast Stage Mood',
            detail: 'Dark charcoal framing lets architectural orange light cues and oversized typography carry the entire visual energy.',
            meta: 'ART DIRECTION',
          },
          {
            title: 'Mobile-First Schedule Strips',
            detail: 'Most event links are opened from Instagram bios and WhatsApp chats, so every block stacks cleanly at 390px.',
            meta: 'CONTEXT',
          },
        ],
      },
    ],
    learnings: [
      'Event websites have a short, high-attention lifecycle — clarity beats over-engineering every time.',
      'Leading PR alongside web design taught me how pre-event hype and practical utility reinforce each other.',
    ],
    nextSlug: 'tiffin-subscription',
  },
  {
    slug: 'tiffin-subscription',
    number: '05',
    title: 'Tiffin Subscription',
    subtitle: 'Meal Subscription Application',
    categoryLabel: 'Mobile Application / UI/UX Design',
    filters: ['UI/UX Design', 'Mobile Apps'],
    shortDescription:
      'A home-style meal subscription app designed to simplify daily planning, skipping, and flexible tiffin delivery.',
    featured: false,
    year: 'UI/UX Concept',
    role: 'UI/UX Designer',
    tools: ['Figma', 'Persona Development', 'Prototyping'],
    duration: 'Self-paced Concept',
    statusNote: 'Concept design focused on flexible subscription control for students and young professionals.',
    mockupId: 'tiffin',
    accentColor: '#FF632B',
    previewImage: 'images/projects/tiffin-meal.jpg',
    heroSummary:
      'Subscribing to home-style tiffin meals often breaks down on flexibility — skipping a day means awkward phone calls, and tracking remaining credits lives in a paper diary. This concept makes pausing, swapping, and peeking at tomorrow’s dabba effortless.',
    caseStudySections: [
      {
        id: 'overview',
        label: '01 / Overview',
        heading: 'Bringing everyday warmth and digital control to tiffin routines.',
        body: [
          'Unlike one-off food delivery apps, a tiffin subscription is a calm daily habit. The app focuses on clarity around upcoming meals, pause cut-off windows, and transparent plan balances — styled with rich, appetizing dark-table photography rather than loud discount banners.',
        ],
      },
      {
        id: 'persona',
        label: '02 / Persona Frame',
        heading: 'Built for students and working folks juggling unpredictable schedules.',
        layout: 'persona',
        body: [],
        persona: {
          name: 'Away-from-Home Student / Intern (Archetype)',
          context: 'Relies on a daily tiffin service for balanced home-style meals across weekdays.',
          goals: [
            'Skip lunch or dinner with one tap before the cut-off time.',
            'Always know remaining meals in the current cycle.',
            'Swap between light and full meal boxes without calling a coordinator.',
          ],
          frustrations: [
            'Paying for missed meals because cancelling required texting early.',
            'Zero visibility into the next day’s menu until the dabba arrives.',
            'Cluttered food-delivery patterns full of coupons when they just want consistency.',
          ],
        },
      },
      {
        id: 'wireframe-compare',
        label: '03 / Wireframe vs Final UI',
        heading: 'Editorial meal framing paired with quick skip controls.',
        layout: 'wireframe-compare',
        body: [
          'Compare the stripped-back wireframe structure against the final meal subscription interface.',
        ],
      },
      {
        id: 'decisions',
        label: '04 / Key Interaction Decisions',
        heading: 'Zero guilt, zero phone calls to adjust a meal.',
        layout: 'decisions',
        body: [],
        items: [
          {
            title: 'Visible Cut-Off Countdown',
            detail: 'Displaying the exact window to skip or modify today’s box eliminates ambiguity and wasted food.',
            meta: 'CLARITY',
          },
          {
            title: 'Calendar-First Plan View',
            detail: 'A horizontal weekly strip lets users spot active, skipped, and paused days instantly.',
            meta: 'SCANNABILITY',
          },
        ],
      },
    ],
    learnings: [
      'Recurring utility apps earn loyalty by respecting the user’s routine instead of demanding constant attention.',
      'Good photography lets minimal typography feel warm and inviting even on a dark interface.',
    ],
    nextSlug: 'spotify-xr',
  },
  {
    slug: 'spotify-xr',
    number: '06',
    title: 'Spotify XR',
    subtitle: 'Spatial Interface Redesign Concept',
    categoryLabel: 'XR & Experiments / Interaction Design',
    filters: ['XR & Experiments', 'UI/UX Design'],
    shortDescription:
      'An exploratory redesign translating everyday music listening into an atmospheric, gaze-friendly spatial interface.',
    featured: false,
    year: 'Spatial Experiment',
    role: 'Interaction & Spatial UI Concept Designer',
    tools: ['Figma', 'Blender', 'Spatial UI Study'],
    duration: 'Self-paced Concept',
    statusNote: 'Independent conceptual exploration inspired by spatial computing ergonomics.',
    mockupId: 'spotify-xr',
    accentColor: '#FF632B',
    previewImage: '',
    heroSummary:
      'What happens when music leaves a flat rectangle and occupies the room around you? Spotify XR explores layered depth, low-glare translucent panels, generous gaze targets, and lyrics anchored subtly in physical space.',
    caseStudySections: [
      {
        id: 'overview',
        label: '01 / Overview',
        heading: 'Listening inside the room, not staring at a floating phone.',
        body: [
          'Simply stretching a 2D mobile app onto a headset feels fatiguing and rigid. This experiment rethinks playback across depth planes: album presence stays softly grounded in front, queue and controls float within comfortable reach, and lyrics breathe calmly beside the listening window.',
        ],
      },
      {
        id: 'objectives',
        label: '02 / Spatial Principles',
        heading: 'Comfort, depth hierarchy, and peripheral restraint.',
        body: [],
        bullets: [
          'Keep active visual contrast soft against dimly lit interior environments.',
          'Increase target sizes and padding significantly for gaze-and-pinch ergonomics.',
          'Separate ambient context (artwork & synced lyrics) from active controls (play, scrub, queue).',
          'Avoid cluttered chrome so the real room remains part of the listening atmosphere.',
        ],
      },
      {
        id: 'wireframe-compare',
        label: '03 / Wireframe vs Final Spatial Concept',
        heading: 'Spatial grid planes before material refraction.',
        layout: 'wireframe-compare',
        body: [
          'Switch between the Z-plane spatial wireframe diagram and the finished environmental mockup.',
        ],
      },
      {
        id: 'decisions',
        label: '04 / Concept Notes',
        heading: 'Adapting 2D habits for three dimensions.',
        layout: 'decisions',
        body: [],
        items: [
          {
            title: 'Depth as Hierarchy',
            detail: 'Instead of stacking heavy borders, slight z-offset and soft atmospheric falloff distinguish active controls from background lyrics.',
            meta: 'DEPTH',
          },
          {
            title: 'Curved Peripheral Dock',
            detail: 'Primary playback transport rests closer to the user’s natural lower sightline to reduce neck strain.',
            meta: 'ERGONOMICS',
          },
        ],
      },
    ],
    learnings: [
      'Spatial UI amplifies every mistake in spacing — generous negative space is even more vital in 3D.',
      'Exploring emerging mediums sharpens core fundamentals like contrast, scale, and visual calm.',
    ],
    nextSlug: 'starblaze',
  },
  {
    slug: 'starblaze',
    number: '07',
    title: 'StarBlaze',
    subtitle: 'Sports Event Visual Identity',
    categoryLabel: 'Branding / Visual Identity',
    filters: ['Branding'],
    shortDescription:
      'A bold, high-energy visual identity system created for a competitive sports event — built across posters, banners, and motion cues.',
    featured: false,
    year: 'Visual Identity Concept',
    role: 'Visual & Brand Designer',
    tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Figma'],
    duration: 'Self-paced Concept',
    statusNote: 'Identity showcase — swap hero/poster imagery with final print photos whenever ready.',
    mockupId: 'starblaze',
    accentColor: '#FF632B',
    previewImage: '',
    heroSummary:
      'StarBlaze leans into raw kinetic energy — sharp geometric slashes, stark carbon-black contrast, blazing orange accents, and modular Swiss typography engineered to stay unmistakable across stadium banners, jerseys, and phone screens.',
    caseStudySections: [
      {
        id: 'overview',
        label: '01 / Overview',
        heading: 'Identity built to move at full speed.',
        body: [
          'Sports identities fail when they collapse into messy clip-art flames and illegible gradients. StarBlaze strips athletic energy down to three disciplined ingredients: angular directionality, tight grotesque typography, and relentless orange-on-black contrast.',
        ],
      },
      {
        id: 'design-system',
        label: '02 / Identity System',
        heading: 'A tight visual grammar built for courts, merch, and feeds.',
        layout: 'tokens',
        body: [
          'Every element snaps to a 15-degree forward slant to imply momentum without sacrificing legibility across schedules, bibs, or social scorecards.',
        ],
        tokens: {
          palette: [
            { name: 'Carbon Matte', hex: '#0B0B0B' },
            { name: 'Blaze Signal', hex: '#FF632B' },
            { name: 'Chalk White', hex: '#F5F5F5' },
            { name: 'Steel Mid', hex: '#292929' },
          ],
          typography: [
            { role: 'Wordmark & Numbers', value: 'Space Grotesk Bold · -0.05em' },
            { role: 'Fixture Tables', value: 'IBM Plex Mono · tabular-nums' },
            { role: 'Supporting Info', value: 'Inter Medium · 14px' },
          ],
        },
      },
      {
        id: 'wireframe-compare',
        label: '03 / Construction Grid vs Identity Output',
        heading: 'Swiss modular structure driving athletic momentum.',
        layout: 'wireframe-compare',
        body: [
          'Flip between the underlying construction grid and the finished StarBlaze identity composition.',
        ],
      },
      {
        id: 'decisions',
        label: '04 / System Applications',
        heading: 'Consistency without repetition.',
        layout: 'decisions',
        body: [],
        items: [
          {
            title: 'High-Distance Legibility',
            detail: 'Poster lockups and directional arrows rely on stark luminance contrast so event signage reads clearly across sunlit grounds.',
            meta: 'SIGNAGE',
          },
          {
            title: 'Modular Scorecard Templates',
            detail: 'A reusable typographic grid lets PR volunteers publish live match results fast without breaking brand coherence.',
            meta: 'SYSTEMS',
          },
        ],
      },
    ],
    learnings: [
      'Constraining a brand system to two main colors plus black creates instant recognition across chaotic event spaces.',
      'Designing reusable templates matters just as much as crafting the hero poster.',
    ],
    nextSlug: 'moodify',
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
