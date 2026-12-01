// Every course on the site. Courses with `sections` get project pages and a big card on the home page;
// courses without sections are "outline" courses: a summary, topics, and key coursework.
// Add projects with a matching `course` value (and a section slug) under src/content/projects/.

// Every course on the site. Courses with `sections` get project pages and a big card on the home page;
// courses without sections are "outline" courses: a summary, topics, and key coursework.
// Add projects with a matching `course` value (and a section slug) under src/content/projects/.

export interface CourseSection {
  slug: string;
  title: string;
  blurb: string;
  // Optional sub-headings for a long section. A project joins one with `group: <slug>` in its front
  // matter; projects without a group are listed last under "Other". Previous/Next on a project page
  // stays inside its group.
  groups?: SectionGroup[];
}

export interface SectionGroup {
  slug: string;
  title: string;
  blurb?: string;
  link?: { href: string; label: string }; // e.g. the assembly these parts belong to
  compact?: boolean; // render cards in a tighter 4-column grid (good for multi-part assembly families)
}

export interface Course {
  slug: string;
  code: string;
  title: string;
  term: string;
  status: 'In progress' | 'Completed';
  software: string; // tools label shown on cards and the course page
  summary: string;
  topics: string[];
  sections: CourseSection[]; // leave empty for an outline course
  coursework?: string[]; // key assignments, shown on outline courses
  outcomes?: string[]; // course learning outcomes / objectives from the syllabus
  genEd?: string; // Bristol Gen. Ed. competency met, if listed in the syllabus
  showCompetencyKey?: boolean; // show the industry competencies key alongside outcomes
}

export const courses: Course[] = [
  {
    slug: 'cad111',
    code: 'CAD111',
    title: 'Mechanical Design w/ SolidWorks',
    term: 'Fall 2026',
    status: 'In progress',
    software: 'SolidWorks',
    summary: 'Parametric part modeling, assemblies, and engineering drawings in SolidWorks.',
    topics: [
      'Fully defined parametric part modeling',
      'Assemblies and advanced mates',
      'Third-angle projection and ASME drawing standards',
      'Custom drawing templates and detail drawings',
      'Geometric dimensioning and tolerancing (GD&T)',
      'Toolbox, configurations, and design tables',
      'CSWA certification prep',
    ],
    sections: [
      { slug: 'assemblies', title: 'Assemblies', blurb: 'Parts mated together into working mechanisms.' },
      { slug: 'drawings', title: 'Drawings', blurb: 'Dimensioned engineering drawings ready for the shop.' },
      {
        slug: 'models',
        title: 'Models',
        blurb: 'Individual parts built from sketches and features.',
        groups: [
          {
            slug: 'reverse-engineering',
            title: '3D Sketching & Reverse Engineering',
            blurb: 'Everyday products modeled in SolidWorks, including a wire rack built from a 3D sketch.',
          },
          {
            slug: 'arbor-press',
            title: 'Arbor Press',
            blurb: 'Parts of the A1000 arbor press, a rack-and-pinion hand press.',
            link: { href: '/cad111/assemblies/a1000', label: 'See the assembly' },
            compact: true,
          },
          {
            slug: 'c-clamp',
            title: 'C-Clamp',
            blurb: 'Parts of the C1000 4" C-clamp.',
            link: { href: '/cad111/assemblies/c1000', label: 'See the assembly' },
            compact: true,
          },
          { slug: 'vise', title: "Machinist's Vise", blurb: 'Parts from the V1000 machinist vise.', compact: true },
          { slug: 'corkscrew', title: 'Corkscrew', blurb: 'Parts from the CS1000 corkscrew.', compact: true },
          { slug: 'practice', title: 'Practice Parts', blurb: 'Stand-alone parts from the CAD111 exercises.' },
          { slug: 'tutorials', title: 'SolidWorks Tutorials', blurb: 'The first parts, built step by step.' },
        ],
      },
      { slug: 'templates', title: 'Drawing Templates', blurb: 'My own SolidWorks sheet templates, each with a title block, tolerance block, and revision block.' },
      { slug: 'design-project', title: 'Design Project', blurb: 'An original project taken from concept sketches to models, assemblies, and drawings.' },
    ],
    outcomes: [
      'Demonstrate common fully defined parametric modeling functions and assembly mating features.',
      'Utilize third angle projection.',
      'Follow current ASME (American Society of Mechanical Engineers) engineering standards.',
      'Create accurate detail drawings.',
      'Construct student drawing templates.',
      'Research online mechanical and manufacturing processes, terminology, standards, and products.',
      'Utilize digital software, databases, and tools vital to the mechanical and manufacturing engineering trade.',
      'Assess online resources for individual and/or team projects.',
    ],
    showCompetencyKey: true,
  },
  {
    slug: 'cis158',
    code: 'CIS158',
    title: 'Intro to Procedural Programming',
    term: 'Spring 2026',
    status: 'Completed',
    software: 'C · Linux',
    summary: 'Programming in C on Linux: the command line, Vim, Git, makefiles, pointers, and data structures.',
    topics: [
      'Linux command line, Vim, and Bash',
      'Git version control',
      'Variables, expressions, and the preprocessor',
      'Control flow: if/else and loops',
      'Functions, strings, and arrays',
      'Pointers and dynamic memory',
      'Makefiles and multi-file programs',
      'Enums and bitwise operations',
      'Structs, unions, and recursion',
      'Linked lists, stacks, queues, and trees',
      'File processing and command-line arguments',
    ],
    sections: [
      { slug: 'final-project', title: 'Final Project', blurb: 'The capstone program that pulls the semester together.' },
      { slug: 'c-projects', title: 'C Programs', blurb: 'Weekly code projects, from printf and scanf to pointers, structs, and file I/O.' },
    ],
    genEd: 'Information Literacy',
    outcomes: [
      'Login to a Unix/Linux system using secure shell and execute bash shell commands or shell scripts from the prompt including the use of filename substitution.',
      'Create, change to and remove directories using absolute and relative path names.',
      'Create and use a function using the C programming language.',
      'Create and execute make file to compile one or more C programs into binary.',
      'Create C functions that properly apply the use of various shell looping and decision statements.',
      'Create C functions that use pointers for variable and array access.',
    ],
  },

  // ---- Outline courses (newest first) ----
  {
    slug: 'eng215',
    code: 'ENG215',
    title: 'Technical Writing',
    term: 'Fall 2026',
    status: 'In progress',
    software: 'APA 7 · Microsoft 365',
    summary:
      'Writing for business and industry (memos, letters, reports, proposals, and instructions), taught through a zombie-apocalypse theme.',
    topics: [
      'Audience and purpose analysis',
      'Memos, formal letters, and professional email',
      'Technical definitions and descriptions',
      'Field reports and incident reports',
      'Writing step-by-step instructions',
      'Proposals and progress reports',
      'Primary research: surveys and interviews',
      'APA style, citation, and grammar',
      'Ethics and bias-free language',
      'Collaborative writing in teams',
    ],
    coursework: [
      'Memos, a formal letter, and a definitions memo',
      'Group field report, incident report, and set of instructions',
      'Research proposal and progress report',
      'Final project: a researched Emergency Preparedness Guide in APA format',
    ],
    sections: [],
    outcomes: [
      'Recognize and address the needs of different audiences.',
      'Create a variety of technical and business documents, including letters, memorandums, short reports, formal emails and so on, employing the writing process.',
      'Demonstrate mastery of the different formats for business and technical documents.',
      'Display solid proofreading skills relative to grammatical, mechanical, and usage issues.',
      'Work within groups and collaboratively create technical and business documents.',
      'Undertake research, identifying relevant print and electronic documents and, when appropriate, developing such applications for primary source investigation as surveys, questionnaires, interviews, and experiments.',
      'Employ the MLA method of documentation or another recognized field-specific system such as the American Psychological Association (APA) and the Council of Science Editors (CSE).',
    ],
  },
  {
    slug: 'mth215',
    code: 'MTH215',
    title: 'Calculus II',
    term: 'Fall 2026',
    status: 'In progress',
    software: 'TI-84+ · WebAssign · Desmos',
    summary:
      'Integration techniques and applications, parametric and polar curves, and infinite sequences and series.',
    topics: [
      'Area between curves and average value',
      'Volumes of revolution (disks and washers)',
      'Integration by parts',
      'Trigonometric integrals and substitution',
      'Partial fractions',
      'Improper integrals',
      'Arc length',
      'Parametric equations and polar coordinates',
      'Sequences and series',
      'Convergence tests: integral, comparison, alternating, ratio',
      'Power series',
      'Taylor and Maclaurin series',
    ],
    coursework: [
      'Weekly WebAssign problem sets',
      '10 labs using WolframAlpha and Desmos',
      'Two timed exams with fully worked solutions',
    ],
    sections: [],
    genEd: 'Quantitative and Symbolic Reasoning',
    outcomes: [
      'Compute the area between curves, volumes of solids of revolution, the average value of a function and arc length of a function.',
      'Compute antiderivatives of functions using several techniques.',
      'Use numerical techniques to approximate definite integrals.',
      'Determine whether sequences and series converge or diverge.',
      'Approximate functions as Taylor polynomials.',
      'Analyze, graph and compute the derivatives of parametric equations and functions in polar coordinates.',
    ],
  },
  {
    slug: 'phy211',
    code: 'PHY211',
    title: 'General Physics I',
    term: 'Fall 2026',
    status: 'In progress',
    software: 'Calculus-based · Simulation labs',
    summary:
      'Calculus-based mechanics: kinematics, Newton’s laws, energy, momentum, and rotation, with a lab each week.',
    topics: [
      'Units, dimensional analysis, and vectors',
      'Kinematics in one and two dimensions',
      'Newton’s laws of motion',
      'Friction and air drag',
      'Centripetal force and universal gravitation',
      'Work, energy, and conservation of energy',
      'Momentum and collisions',
      'Torque and rotational equilibrium',
      'Analyzing lab data and sources of error',
    ],
    coursework: [
      'Weekly problem sets and simulation labs',
      'Three midterm exams: kinematics, dynamics, and conservation laws',
      'Cumulative final exam',
    ],
    sections: [],
    genEd: 'Scientific Reasoning and Discovery',
    outcomes: [
      'Apply knowledge of forces, energy, momentum, and torque to solve both numerical and symbolic physics problems.',
      'Utilize mathematical tools such as dimensional analysis, vectors, and basic calculus.',
      'Model real world situations using physics tools and concepts.',
      'Analyze laboratory data, including sources of error.',
      'Recognize the power and proper usage of scientific thinking and methods.',
      'Solve unfamiliar problem types using familiar techniques, a process which requires critical and abstract thinking.',
    ],
  },
  {
    slug: 'mth214',
    code: 'MTH214',
    title: 'Calculus I',
    term: 'Summer 2026',
    status: 'Completed',
    software: 'TI-84+ · WebAssign',
    summary:
      'Limits, continuity, and derivatives, with an introduction to integration of algebraic, trigonometric, logarithmic, and exponential functions.',
    topics: [
      'Limits: graphically, numerically, and analytically',
      'Continuity',
      'Derivatives and differentiation rules',
      'Derivatives of trigonometric, logarithmic, and exponential functions',
      'Applications: extrema, curve sketching, and approximation',
      'Antiderivatives',
      'Areas under curves and Riemann sums',
      'The Fundamental Theorem of Calculus and substitution',
    ],
    coursework: ['WebAssign homework for every section', 'Eight labs', 'Four exams'],
    sections: [],
    outcomes: [
      'Define the limit of a function and determine its value graphically, numerically and analytically.',
      'Determine if a function is continuous at a given point.',
      'Compute the derivative of a function.',
      'Apply the concept of differentiation to various applications such as extrema, curve sketching and approximation.',
      'Define an antiderivative.',
      'Develop methods to find both approximate and exact areas under a curve.',
    ],
  },
  {
    slug: 'chm113',
    code: 'CHM113',
    title: 'Fundamentals of Chemistry I',
    term: 'Spring 2026',
    status: 'Completed',
    software: 'Mastering Chemistry · Virtual labs',
    summary:
      'Chemistry for science and engineering majors: measurement, atomic structure, stoichiometry, gases, thermochemistry, and chemical bonding.',
    topics: [
      'Measurement and dimensional analysis',
      'Atoms, elements, and the periodic table',
      'Molecules, compounds, and nomenclature',
      'Chemical reactions and stoichiometry',
      'Solutions and aqueous reactions',
      'Gas laws',
      'Thermochemistry',
      'The quantum-mechanical model of the atom',
      'Periodic trends',
      'Chemical bonding: Lewis structures and molecular shapes',
      'Liquids, solids, and intermolecular forces',
    ],
    coursework: [
      'Online homework and quizzes for each chapter',
      'Virtual labs: measurement, density, calorimetry, periodic trends, molecular shapes, and empirical formulas',
      'Three exams and a cumulative final',
    ],
    sections: [],
    genEd: 'Scientific Reasoning and Discovery',
    outcomes: [
      'Classify chemical substances as elements, compounds, or mixtures; recognize the names and formulas of pure substances.',
      'Perform calculations involving the mole concept.',
      'Make measurements of physical quantities such as mass, volume, length, etc. and analyze data using techniques such as graphing.',
      'Employ balanced chemical equations to solve stoichiometric problems.',
      'Perform calculations involving volume, temperature, pressure, and amount of gas using the correct gas laws.',
      'Carry out calculations involving amounts of reactants, products, and enthalpy of reaction.',
      'Explain the relationship between the electron configuration of elements and their chemical properties.',
    ],
  },
];

export const courseSlugs = courses.map((c) => c.slug) as [string, ...string[]];
