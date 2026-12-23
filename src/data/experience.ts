// Work history, independent builds, skills, and education on the About page (and the short
// experience strip on Home). Keep it in step with public/resume.pdf.
export const jobs = [
  {
    role: 'QC Technician',
    org: 'Rentex Computer and Audio Visual Rentals',
    dates: 'Feb 2026 – Present',
    short: 'Test and inspect electromechanical, electronic, and optical equipment.',
    points: [
      'Test and inspect electromechanical, electronic, and optical equipment against performance and quality specifications.',
      'Isolate electrical, mechanical, firmware, and network faults to the component level, then decide between repair and service.',
      'Document results and escalate recurring failure trends to service and management.',
    ],
  },
  {
    role: 'Sous Chef and Line Cook',
    org: 'Figidini, Bayberry Garden, Central Public House',
    dates: 'Apr 2023 – Jan 2026',
    short: 'Directed production workflow and staff during high-volume service.',
    points: ['Directed production workflow and staff during high-volume service, against strict timing and procedures.'],
  },
];

export const builds = [
  {
    title: 'Suzuki DR-Z400S supermoto conversion',
    status: 'Ongoing',
    short: 'Fork, brake, wheel, and drivetrain swaps, assembled to factory torque specifications.',
    text: 'Fork and triple clamp swaps, brake upgrades, and wheel and drivetrain changes, assembled to factory torque specifications. I check fit and clearance at each step, calculate final drive gearing, and model supporting parts in Fusion 360.',
  },
  {
    title: 'ESP32 and Pico W instrument display',
    status: 'In development',
    short: 'A gauge display and shift light, prototyped and debugged on the bench.',
    text: 'A gauge display and shift-light module at the breadboard stage. I choose the sensors, solder the prototypes, and debug them with a multimeter, oscilloscope, and logic analyzer.',
  },
];

export const skills = [
  { area: 'Design', items: 'SolidWorks, Fusion 360, engineering drawings' },
  { area: 'Test and inspection', items: 'Functional testing, calipers, micrometers, fault isolation, test documentation' },
  { area: 'Electronics', items: 'Multimeter, oscilloscope, logic analyzer, through-hole and surface mount soldering, ESP32, Pico W' },
  { area: 'Mechanical', items: 'Precision assembly, torque specification, brake, suspension, engine, and drivetrain work' },
  { area: 'Software', items: 'C, Linux, Git, make' },
];

export const education = [
  {
    school: 'Bristol Community College',
    detail: 'A.S. Engineering Transfer, Mechanical Engineering track. Planned transfer to UMass Dartmouth.',
    dates: 'Aug 2025 – Present',
  },
  { school: 'Universal Technical Institute', detail: 'Automotive Technology, graduate', dates: 'Sep 2015 – Aug 2016' },
];
