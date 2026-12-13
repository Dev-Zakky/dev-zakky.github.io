/* =====================================================================
   YOUR WEBSITE CONTENT: edit this file only.
   ---------------------------------------------------------------------
   * Change any text between the quotes '...'.
   * To REMOVE an item, delete its whole { ... }, line, including the comma.
   * To ADD an item, copy an existing { ... }, and change the text.
   * To HIDE a whole section, set it to false under "sections".
   * If you use an apostrophe inside text, write it as \'  (e.g. 'I\'m')
   Save the file and refresh the browser to see your changes.
   ===================================================================== */

window.SITE = {

  /* ---------- Show or hide whole sections (true = show, false = hide) */
  sections: {
    about: true,
    skills: true,
    experience: true,
    projects: true,
    education: true,
    contact: true,
    marquee: true          // the scrolling band of words under the top section
  },

  /* ---------- Basic info */
  firstName: 'Zakky',
  lastName: 'Mahroof',
  logo: 'zakky',                       // text in the top-left corner
  photo: 'assets/zakky.webp',          // replace this file to change your photo
  location: 'Sri Lanka',
  status: 'Open to internships and entry-level roles',   // green badge; set to '' to hide

  /* ---------- Top section (hero) */
  roles: [                             // the typing animation cycles through these
    'Software Engineer Intern',
    'IT Undergraduate',
    'Data & QA Enthusiast',
    'Aspiring Cloud/DevOps Engineer'
  ],
  intro: 'IT undergraduate at the University of Moratuwa, currently a Software Engineer Intern at Vyrian, Inc. I like turning messy data into clear decisions and ideas into working software.',
  heroChips: [                         // the two floating labels on the photo
    { icon: 'U', title: 'BIT, Moratuwa', sub: '2023 to 2026' },
    { icon: 'V', title: 'Vyrian, Inc.', sub: 'Software Engineer Intern' }
  ],
  orbit: ['Py', 'C#', 'JS', 'SQL', 'BI', 'Git'],   // small badges circling the photo

  marquee: ['Software Engineering', 'Data Analytics', 'Quality Assurance', 'Power BI',
            'Python', 'C#', 'SQL', 'Cloud & DevOps', 'Web Development'],

  /* ---------- About */
  aboutTitle: 'Data-minded, detail-driven and building toward software engineering.',
  about: [                             // each line is one paragraph. <strong>word</strong> makes it bold
    'I\'m a <strong>Bachelor of Information Technology</strong> undergraduate at the <strong>University of Moratuwa</strong>. At <strong>Vyrian, Inc.</strong> I moved from inside sales into a software engineering internship. In sales I managed business data, CRM records and reporting for global operations, including a structured outreach pipeline of thousands of leads.',
    'Before that I cleaned and standardised project data and contributed to <strong>Power BI</strong> reporting at Wood Couture, and handled data processing and operational reporting at QS4QS. Those roles taught me analytical thinking, attention to detail and how to work well with cross-functional teams in remote and hybrid settings.',
    'I\'m now growing into <strong>Software Engineering, QA, Data Analytics and Cloud/DevOps</strong>, and I\'m always happy to connect with recruiters, engineers and fellow students.'
  ],
  stats: [                             // big counting numbers
    { number: 18, label: 'months at Vyrian, Inc.' },
    { number: 13, label: 'technical skills' },
    { number: 4,  label: 'certifications' },
    { number: 4,  label: 'languages spoken' }
  ],
  languages: [                         // level = bar length from 0 to 100
    { name: 'Tamil',   note: 'Native',          level: 100 },
    { name: 'English', note: 'Professional',    level: 80 },
    { name: 'Sinhala', note: 'Limited working', level: 50 },
    { name: 'Arabic',  note: 'Elementary',      level: 25 }
  ],

  /* ---------- Skills
     category must be one of the names in skillCategories.
     icon = 1 to 3 characters shown in the coloured square. color = any CSS colour. */
  skillsIntro: 'Built through university coursework, personal projects and day-to-day work with real business data.',
  skillCategories: ['Languages', 'Web', 'Data', 'Tools'],
  skills: [
    { name: 'Python',            category: 'Languages', icon: 'Py',  color: '#3776ab' },
    { name: 'C#',                category: 'Languages', icon: 'C#',  color: '#7b3fbf' },
    { name: 'JavaScript',        category: 'Web',       icon: 'JS',  color: '#d4a20b' },
    { name: 'HTML',              category: 'Web',       icon: '<>',  color: '#e34c26' },
    { name: 'CSS',               category: 'Web',       icon: '{}',  color: '#2965f1' },
    { name: 'SQL',               category: 'Data',      icon: 'SQL', color: '#0e7490' },
    { name: 'MySQL',             category: 'Data',      icon: 'My',  color: '#00758f' },
    { name: 'MS SQL Server',     category: 'Data',      icon: 'MS',  color: '#b4282e' },
    { name: 'Power BI',          category: 'Data',      icon: 'BI',  color: '#c99a06' },
    { name: 'Excel',             category: 'Data',      icon: 'XL',  color: '#1d7044' },
    { name: 'Git',               category: 'Tools',     icon: 'Git', color: '#f05032' },
    { name: 'GitHub',            category: 'Tools',     icon: 'GH',  color: '#30363d' },
    { name: 'Linux',             category: 'Tools',     icon: '$_',  color: '#3b3b3b' },
    { name: 'Quality Assurance', category: 'Tools',     icon: 'QA',  color: '#3d5bff' }
  ],

  /* ---------- Experience (newest first). current: true adds the "Now" badge.
     The first 2 jobs show their points open; the rest have a "Show details" button. */
  experience: [
    {
      title: 'Software Engineer Intern', company: 'Vyrian, Inc.', place: 'Houston, Texas (remote)',
      when: 'Oct 2026 to present', current: true,
      points: [
        'Moved from the sales team into a software engineering internship at the same company.',
        'Applying programming, databases and problem solving to real internal work.'
      ]
    },
    {
      title: 'Inside Sales Representative', company: 'Vyrian, Inc.', place: 'Houston, Texas (remote)',
      when: 'Jul 2025 to Oct 2026',
      points: [
        'Managed client inquiries, quotations and follow-ups to support global sales operations.',
        'Tracked and analysed a structured outreach pipeline of thousands of leads, with CRM records and reporting.',
        'Ran company domain and industry analysis to qualify leads effectively.',
        'Coordinated with internal teams for smooth order processing and customer satisfaction.'
      ]
    },
    {
      title: 'Data Management Associate', company: 'Wood Couture', place: 'Colombo, Sri Lanka',
      when: 'Jan 2026 to Apr 2026',
      points: [
        'Reviewed, organised and maintained project PDF and Excel documentation with a focus on accuracy.',
        'Cleaned, formatted and standardised data and files to support efficient project workflows.',
        'Worked with Power BI and data visualisation tools on reporting and business insights.',
        'Maintained structured digital filing systems and delivered project files on time with internal teams.'
      ]
    },
    {
      title: 'Data Administrator', company: 'QS4QS', place: 'Colombo, Sri Lanka',
      when: 'Nov 2024 to Feb 2025',
      points: [
        'Managed and organised business data in Excel, keeping records accurate and up to date.',
        'Handled data processing and operational reporting, keeping data accessible and secure.',
        'Scheduled and coordinated meetings with timely follow-ups.'
      ]
    },
    {
      title: 'Customer Service Representative', company: 'Fashion Bug (Pvt) Ltd.', place: 'Colombo, Sri Lanka',
      when: 'Mar 2023 to Aug 2023',
      points: [
        'Resolved customer inquiries promptly and helped with product selection and sales.',
        'Managed inventory and visual merchandising, and worked with the team to hit daily sales goals.'
      ]
    }
  ],

  /* ---------- Projects
     image: put a screenshot in the assets folder and write e.g. 'assets/hotel.png'.
            Leave it '' to show a designed placeholder instead.
     live / code: links to the live demo and the GitHub repo. Leave '' to hide the button. */
  projectsIntro: 'Projects where I put software design, databases and problem solving into practice.',
  projects: [
    {
      name: 'Hotel Management System',
      description: 'A desktop application for running hotel operations: rooms, guests, bookings and records, backed by a relational database I designed.',
      tech: ['C#', 'Microsoft SQL Server', 'Database design'],
      image: '', live: '', code: ''
    },
    {
      name: 'Digital Library',
      description: 'A responsive web application for browsing and finding books. It adapts cleanly from desktop to mobile, with a focus on usable, accessible front-end design.',
      tech: ['HTML', 'CSS', 'JavaScript', 'Responsive design'],
      image: '', live: '', code: ''
    }
  ],

  /* ---------- Education (newest first). main: true makes it larger. */
  education: [
    { years: '2023 to 2026', school: 'University of Moratuwa', detail: 'Bachelor\'s degree, Information Technology', main: true },
    { years: '2026', school: 'Informatics Institute of Technology (IIT)', detail: 'Professional Certificate in Data Science' },
    { years: '2024 to 2025', school: 'CASED Institute', detail: 'Diploma in English · Diploma in Office Management' },
    { years: '2012 to 2020', school: 'Sammanthurai National School', detail: 'Secondary education' }
  ],
  certifications: [
    'Programming Basics',
    'Introduction to FinTech',
    'Complete Guide to Front-End Dev: HTML, CSS & JavaScript',
    'Problem Solving (Basic)'
  ],

  /* ---------- Contact */
  contactTitle: 'Let\'s build something',
  contactHighlight: 'together.',
  contactText: 'I\'m looking for internship and entry-level roles in software engineering, QA, data analytics and cloud/DevOps. My inbox is always open.',
  email: 'zakkymahroof@gmail.com',
  /* icon can be: linkedin, github, medium, web, cv, email */
  links: [
    { label: 'LinkedIn',        url: 'https://www.linkedin.com/in/zakkymahroof', icon: 'linkedin' },
    { label: 'Medium blog',     url: 'https://medium.com/@zakkymahroof',         icon: 'medium' },
    { label: 'folll.io',        url: 'https://folll.io/zakkymahroof',            icon: 'web' },
    { label: 'Résumé (FlowCV)', url: 'https://flowcv.me/zakky-mahroof',          icon: 'cv' }
    // Add GitHub like this (remove the // at the start):
    // ,{ label: 'GitHub', url: 'https://github.com/YOUR-USERNAME', icon: 'github' }
  ]
};
