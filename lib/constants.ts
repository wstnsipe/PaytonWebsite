// ─────────────────────────────────────────────────────────────────────────────
// Business constants — all real data from paytontreeservice.com
// Update these values as business information changes.
// ─────────────────────────────────────────────────────────────────────────────

export const BUSINESS = {
  name:       'Payton Tree Service',
  owner:      'Travis Payton',
  tagline:    'Expert Tree Care Guaranteed',
  license:    'WE-10119A',
  cert:       'ISA Certified Arborist',
  experience: '~20 Years',
  phone:      '(256) 337-7674',
  phoneHref:  'tel:2563377674',
  email:      'travislpayton@outlook.com',
  emailHref:  'mailto:travislpayton@outlook.com',
  facebook:   'https://www.facebook.com/PaytonTreeService/',
  bookingUrl: 'https://forms.gle/z5mhLvSchnTL8KT38', // original Google Form — replaced by native form
  // TODO: Add real address once confirmed by client — current site uses a placeholder
  address:    null as string | null,
  // TODO: Add real service area once confirmed by client
  serviceArea: null as string | null,
} as const

export const HOURS = [
  { days: 'Monday – Wednesday', hours: '9:00 AM – 6:00 PM' },
  { days: 'Thursday – Friday',  hours: '9:00 AM – 8:00 PM' },
  { days: 'Saturday',           hours: '9:00 AM – 6:00 PM' },
  { days: 'Sunday',             hours: 'Closed' },
] as const

// ─── Navigation ──────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: 'Home',     href: '/'        },
  { label: 'Services', href: '/services'},
  { label: 'About',    href: '/about'   },
  { label: 'Contact',  href: '/contact' },
] as const

// ─── Services ─────────────────────────────────────────────────────────────────
// All service descriptions are rewritten from the original site copy.
export const SERVICES = [
  {
    id:          'removal',
    slug:        'removal',
    name:        'Tree Removal',
    shortDesc:   'Safe, thorough removal of dead, dying, or unwanted trees — with full debris cleanup included.',
    icon:        'TreeDeciduous',
    fullDesc: `Trees are valuable — to your property, your landscape, and the environment. But circumstances arise where removal is the right call: a tree that's dead or dying and poses a fall risk, a tree compromised by disease or storm damage, or one that simply needs to come down to make way for construction or a landscape change.

Whatever the reason, Travis approaches every removal with the same discipline: a thorough assessment, a safe execution plan, and a clean site when the work is done. All resulting debris is hauled away, and Payton Tree Service is committed to leaving your property in better shape than they found it.`,
    // IMAGE: Replace src with actual removal/downed-tree photo from client
    // Placeholder: dramatic tree removal scene
    image: {
      src: '/images/tree-removal.jpg',
      alt: 'Professional tree removal in progress',
      placeholder: 'https://images.unsplash.com/photo-1590856029826-c7a73142bbf1?w=900&q=80',
    },
  },
  {
    id:          'pruning',
    slug:        'pruning',
    name:        'Pruning',
    shortDesc:   'ISA-standard pruning for health, structure, safety, and aesthetic appeal.',
    icon:        'Scissors',
    fullDesc: `In a natural forest, trees self-prune in response to their environment. In a residential setting, that process needs a skilled hand. Proper pruning addresses a range of real needs: improving a tree's structural health, removing hazardous limbs, clearing a building or utility line, increasing fruit production, or simply maintaining the aesthetic character of a well-kept property.

The difference between beneficial pruning and harmful cutting comes down to knowledge, training, and technique. As an ISA Certified Arborist, Travis prunes in accordance with established arboricultural standards — methods designed to accomplish the homeowner's goals without compromising the long-term health of the tree.`,
    // IMAGE: Replace src with pruning action photo — arborist in tree or close-up of clean cut
    image: {
      src: '/images/tree-pruning.jpg',
      alt: 'ISA-standard tree pruning by certified arborist',
      placeholder: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&q=80',
    },
  },
  {
    id:          'tree-care',
    slug:        'tree-care',
    name:        'Tree Care & Root Health',
    shortDesc:   'Root collar excavation, soil correction, and proper planting for long-term tree health.',
    icon:        'Sprout',
    fullDesc: `Most of what determines whether a tree thrives or declines isn't visible from a distance — it's happening at the root system. Improper planting depth, soil compaction, and mulch piled against the trunk are among the most common contributors to long-term tree health problems, and they're often invisible until serious damage has already been done.

Travis offers root collar excavation — the careful removal of soil or mulch that has accumulated against the base of a tree trunk — exposing the root flare to air as it should be. Circling and girdling roots, which can slowly strangle a tree over years, can also be identified and pruned during this process. For new plantings, proper site preparation and installation technique can mean the difference between a tree that thrives for generations and one that struggles from day one.`,
    // IMAGE: Replace src with root collar / base-of-tree photo, or arborist inspecting soil
    image: {
      src: '/images/tree-care.jpg',
      alt: 'Tree root collar care and soil health assessment',
      placeholder: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=900&q=80',
    },
  },
  {
    id:          'cabling',
    slug:        'cabling',
    name:        'Tree Cabling',
    shortDesc:   'Structural support for mature trees at risk of limb failure — protecting your property and the tree.',
    icon:        'Link',
    fullDesc: `As trees mature and develop multiple large limbs or co-dominant stems, the mechanical stress at the point where those limbs meet can become significant — particularly during high winds, ice loads, or severe weather. Cabling is a way of providing supplemental structural support that reduces that risk without removing the limb or the tree.

Using either steel or synthetic cable installed in the upper canopy, cabling decreases the load on the union between trunk branches, helping to protect a tree you value from a failure that could damage property or pose a safety hazard. Travis will evaluate your trees and provide an honest assessment of whether cabling is appropriate — it's not the right solution for every situation, but when it is, it can extend the safe life of a significant tree by many years.`,
    // IMAGE: Replace src with mature forked tree or large-canopy specimen
    image: {
      src: '/images/tree-cabling.jpg',
      alt: 'Mature tree with co-dominant stems requiring cabling support',
      placeholder: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=900&q=80',
    },
  },
  {
    id:          'specialty',
    slug:        'specialty',
    name:        'Specialty & Log Milling',
    shortDesc:   'Grapple trailer for large-volume removal, plus log delivery or staging for portable sawmill use.',
    icon:        'Truck',
    fullDesc: `Most tree services haul away what comes down. Travis takes it a step further. With a grapple loading dump trailer, Payton Tree Service can efficiently handle large-scale removal jobs and give your timber a meaningful second use rather than sending it to the mulch pile.

If you'd like to have removed trees sawn into boards, logs can be stacked and staged on-site for a portable sawmill operator, or Travis can deliver them directly to a permanent mill. Whether you're planning a rustic build, want the wood for a personal project, or simply want to see a good tree put to good use, this is a service worth asking about.`,
    // IMAGE: Replace src with grapple trailer, log pile, or timber staging photo from client
    image: {
      src: '/images/log-milling.jpg',
      alt: 'Grapple trailer and log staging for sawmill use',
      placeholder: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&q=80',
    },
  },
] as const

// ─── Trust signals ────────────────────────────────────────────────────────────
export const TRUST_SIGNALS = [
  { label: 'ISA Certified Arborist',  value: null },
  { label: 'Years Experience',        value: '~20' },
  { label: 'Licensed',                value: 'WE-10119A' },
  { label: 'Family-Owned & Operated', value: null },
] as const

// ─── Stats / differentiators ──────────────────────────────────────────────────
export const DIFFERENTIATORS = [
  {
    stat:    '~20',
    unit:    'Years',
    heading: 'Professional Experience',
    desc:    'Nearly two decades working with trees in residential and commercial settings — judgment that only comes from doing the work.',
  },
  {
    stat:    'ISA',
    unit:    'Certified',
    heading: 'Arborist Credential',
    desc:    "The industry's leading certification — meaning every cut, removal decision, and recommendation follows established best practices for tree health.",
  },
  {
    stat:    '100%',
    unit:    'Personal',
    heading: 'Owner-Operated',
    desc:    "When you hire Payton Tree Service, Travis does the work himself. No subcontracting. No strangers. Direct accountability on every job.",
  },
] as const

// ─── Credentials (About page) ─────────────────────────────────────────────────
export const CREDENTIALS = [
  {
    title: 'ISA Certified Arborist',
    desc:  'The International Society of Arboriculture Arborist certification is the recognized professional standard in tree care. It requires comprehensive knowledge of tree biology, pruning technique, risk assessment, and ongoing continuing education.',
    icon:  'Award',
  },
  {
    title: `Licensed · ${BUSINESS.license}`,
    desc:  `Payton Tree Service operates under license number ${BUSINESS.license}. Travis is committed to operating professionally and transparently.`,
    icon:  'FileCheck',
  },
  {
    title: 'Nearly Two Decades in the Field',
    desc:  'Approximately 20 years of professional tree care experience — covering every kind of job, terrain, and tree condition a residential or commercial property can present.',
    icon:  'Clock',
  },
  {
    title: 'Family-Owned & Operated',
    desc:  'This is not a franchise or a large crew company. Payton Tree Service is a family business — personal, accountable, and built on the reputation that comes from every single job.',
    icon:  'Home',
  },
] as const

// ─── Contact FAQ ──────────────────────────────────────────────────────────────
export const FAQ = [
  {
    q: 'Do you offer free estimates?',
    a: 'Travis will assess your property and discuss what your trees need before any work begins. Reach out by phone or email to get the conversation started.',
  },
  {
    q: 'Do you serve my area?',
    a: 'Call (256) 337-7674 to confirm availability in your location. Travis will let you know if your address falls within his service area.',
  },
  {
    q: 'Are you licensed and insured?',
    a: `Travis operates under license WE-10119A and holds ISA Arborist certification. For specific insurance questions, contact us directly at (256) 337-7674.`,
  },
  {
    q: 'What happens to the wood and debris?',
    a: 'All debris is hauled away as part of the job. If you would like logs kept for milling, mention it when you book — Payton Tree Service has the equipment to stage or deliver timber for sawmill use.',
  },
  {
    q: 'How do I prepare for a tree removal?',
    a: "Travis will walk you through what to expect during the consultation. General preparation typically involves clearing vehicle access to the work area. He'll advise on specifics during the assessment.",
  },
] as const
