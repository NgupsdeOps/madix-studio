/**
 * MADIX Studio Portfolio Projects Data
 * Note: All demonstration entries are strictly labelled as Concept Projects.
 * To add genuine client work later, append a new object with isConcept: false.
 */
export const PROJECTS_DATA = [
  {
    id: 'nojozi-venue',
    title: 'Nojozi Venue',
    category: 'Hospitality & Events',
    location: 'Kibler Park, Johannesburg South',
    liveUrl: 'https://nojozivenue.com',
    summary:
      'A dedicated event venue website and online booking enquiry platform designed to showcase venue facilities and streamline event requests.',
    challenge:
      'Prospective event hosts needed a clear way to explore the venue, understand available packages, and submit structured booking requests without slow back-and-forth messaging.',
    solution:
      'Designed and deployed a responsive venue website featuring clear event sections, structured booking enquiry forms wired for direct email notifications, and mobile-first navigation.',
    highlights: [
      'Structured online venue booking and enquiry workflow',
      'Direct automated form notifications for incoming event leads',
      'Mobile-responsive gallery and venue overview pages',
      'Deployed on Vercel with fast global edge delivery',
    ],
    techStack: ['React', 'Vite', 'Formspree', 'Vercel'],
  },
  {
    id: 'legendary-detailing',
    title: 'Legendary Detailing',
    category: 'Automotive & Detailing',
    location: 'Johannesburg South',
    liveUrl: 'https://legendarydetailing.autos',
    summary:
      'A high-contrast service showcase and booking platform built for a multi-location and mobile vehicle detailing brand.',
    challenge:
      'Customers across two fixed branches and mobile call-outs needed transparent service tiers, clear pricing expectations, and a fast way to request a detailing slot from their phone.',
    solution:
      'Built and launched a fast, conversion-focused web platform organizing detailing packages clearly and routing booking enquiries directly to the operations team.',
    highlights: [
      'Clear breakdown of detailing packages and mobile service options',
      'Streamlined online appointment and quote request form',
      'Fast mobile loading tailored for on-the-go vehicle owners',
      'Custom domain deployment on legendarydetailing.autos',
    ],
    techStack: ['React', 'Vite', 'Formspree', 'Vercel'],
  },




];