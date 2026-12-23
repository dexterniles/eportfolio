// The Coursework section on Home: only classes that matter to an employer, newest first.
// Keep each one to about five topics and three projects.
export interface Course {
  code: string;
  title: string;
  term: string;
  topics: string[];
  // `href` is a page here, or `source` is a folder in this repo to link on GitHub.
  projects: { title: string; href?: string; source?: string }[];
}

export const courses: Course[] = [
  {
    code: 'CAD111',
    title: 'Mechanical Design with SolidWorks',
    term: 'Fall 2026',
    topics: ['Parametric part modeling', 'Assemblies and mates', 'ASME drawing standards', 'GD&T', 'Configurations and design tables'],
    projects: [
      { title: 'Arbor Press', href: '/projects/arbor-press' },
      { title: '4-Inch C-Clamp', href: '/projects/c-clamp' },
      { title: 'Drawing Templates', href: '/projects/drawing-templates' },
    ],
  },
  {
    code: 'CIS158',
    title: 'Intro to Procedural Programming in C',
    term: 'Spring 2026',
    topics: ['Pointers and dynamic memory', 'Structs, linked lists and trees', 'Multi-file programs and makefiles', 'File processing', 'Linux, Bash and Git'],
    projects: [
      { title: 'AV Gear Rental Tracker', href: '/projects/rental-tracker' },
      { title: 'Binary Search Tree', source: 'public/code/cis158/binary-search-tree' },
      { title: 'Bit Packing', source: 'public/code/cis158/bit-packing' },
    ],
  },
];
