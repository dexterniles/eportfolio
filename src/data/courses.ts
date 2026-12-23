// Courses listed on the Coursework page, newest first.
export interface Course {
  code: string;
  title: string;
  term: string;
  covers: string; // one line
}

export const courses: Course[] = [
  { code: 'CAD111', title: 'Mechanical Design w/ SolidWorks', term: 'Fall 2026', covers: 'Parametric parts, assemblies, and engineering drawings' },
  { code: 'PHY211', title: 'General Physics I', term: 'Fall 2026', covers: 'Calculus-based mechanics, with a weekly lab' },
  { code: 'MTH215', title: 'Calculus II', term: 'Fall 2026', covers: 'Integration techniques, polar curves, and series' },
  { code: 'ENG215', title: 'Technical Writing', term: 'Fall 2026', covers: 'Reports, proposals, and instructions for business and industry' },
  { code: 'MTH214', title: 'Calculus I', term: 'Summer 2026', covers: 'Limits, derivatives, and an introduction to integration' },
  { code: 'CIS158', title: 'Intro to Procedural Programming', term: 'Spring 2026', covers: 'C on Linux: pointers, data structures, Git, and makefiles' },
  { code: 'CHM113', title: 'Fundamentals of Chemistry I', term: 'Spring 2026', covers: 'Stoichiometry, gases, thermochemistry, and bonding' },
];
