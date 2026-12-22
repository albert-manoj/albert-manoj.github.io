const networkGraphic = '/graphics/project-1.svg'
const inspectionGraphic = '/graphics/project-2.svg'
const migrationGraphic = '/graphics/project-3.svg'
const reactGraphic = '/graphics/project-4.svg'

export const linkedin = 'https://www.linkedin.com/in/albert-manoj/'

export const projects = [
  {
    id: 'network', date: 'Full stack · 2022–2025',
    title: 'Configuration-driven network monitoring',
    description: 'Designed dynamic Angular interfaces and mobile-responsive dashboards for enterprise network monitoring. JSON-based form definitions and validation rules reduced development effort; Node.js services supported background scripts and distributed data integrations.',
    tags: ['Angular', 'Node.js', 'JSON', 'Grafana'], filters: ['Angular', 'Node.js'],
    graphic: networkGraphic, alt: 'Illustration of configuration-driven form architecture',
    detail: 'Built forms from structured configuration rather than hand-coding each campaign variation. Validation rules lived with the schema, and operational data was presented through dashboards.',
    impact: ['70%+ less campaign form-development effort', '50%+ fewer operational and validation bugs']
  },
  {
    id: 'inspection', date: 'Frontend lead contribution · 2025–2026',
    title: 'Digital inspection workflows',
    description: 'Led frontend development of a digital inspection module, translating business logic into user-focused workflows. Created shared Angular components and interactive visualizations, reducing duplication and reported feature development time by 30%.',
    tags: ['Angular', 'Component architecture', 'Visualization'], filters: ['Angular'],
    graphic: inspectionGraphic, alt: 'Illustrative dashboard with telemetry trend lines',
    detail: 'Translated digital inspection requirements into reusable components and interactive operational dashboards. Shared UI patterns helped make new features more consistent.',
    impact: ['30% reduction in feature development time']
  },
  {
    id: 'migration', date: 'Modernization · 2022',
    title: 'Legacy Angular upgrade',
    description: 'Migrated an enterprise web application from Angular 2 to Angular 10. Refactored legacy dependencies and isolated PrimeNG hover calculations to the active row instead of recalculating unnecessary rows.',
    tags: ['Angular migration', 'PrimeNG', 'Performance'], filters: ['Angular'],
    graphic: migrationGraphic, alt: 'Conceptual table illustrating recalculation limited to the active row',
    detail: 'Reduced redundant table processing by recalculating only the active row during hover interactions, alongside framework and dependency modernization.',
    impact: ['90%+ lower processing overhead for the optimized calculation']
  },
  {
    id: 'react', date: 'Selected engineering contributions',
    title: 'React enterprise workflows',
    description: 'Built React and Material UI dashboard workflows with Microsoft Entra ID authentication using MSAL. Implemented custom Google Analytics event tracking to support engagement measurement and ongoing reporting.',
    tags: ['React', 'MUI v5', 'MSAL', 'Analytics'], filters: ['React'],
    graphic: reactGraphic, alt: 'Illustration of authenticated enterprise dashboard experience',
    detail: 'Combined React/MUI workflows with Microsoft identity authentication and custom analytics events, supporting enterprise dashboards and measurable user interactions.',
    impact: ['Authenticated enterprise workflows', 'Custom analytics event tracking']
  }
]

export const milestones = [
  { date: 'Sep 2025 – Oct 2026', title: 'Angular Developer · Digital inspection', description: 'Reusable components, complex workflows, operational dashboards and visualization.', project: 'inspection' },
  { date: 'Jul 2022 – Sep 2025', title: 'Full Stack Developer · Network operations', description: 'Configuration-driven Angular interfaces, responsive dashboards, background services and telemetry visualization.', project: 'network' },
  { date: 'Feb 2022 – Jul 2022', title: 'Junior Software Engineer · Angular modernization', description: 'Major framework upgrade, legacy refactoring and targeted table performance optimization.', project: 'migration' },
  { date: 'May 2021 – Jan 2022', title: 'Junior Software Engineer · Web applications', description: 'React dashboards, responsive design, Drupal-based UI improvements and cross-browser consistency.', project: null }
]

export const skills = [
  { title: 'Frontend', items: ['Angular', 'React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'SCSS', 'Angular Material', 'MUI', 'PrimeNG'] },
  { title: 'Data & integration', items: ['REST APIs','Node.js','Express','SQL','MySQL','PostgreSQL','Amazon Redshift','D3.js','Chart.js','Grafana'] },
  { title: 'Engineering practices', items: ['Git','npm','pnpm','Webpack','Chrome DevTools','Jira','Agile/Scrum','Code reviews','Google Analytics'] }
]

export const configurations = {
  inspection: [
    {
      key: 'asset', label: 'Asset name', type: 'text', placeholder: 'e.g. Panel A-12',
      hint: '3–24 characters; start and end with a letter or number.',
      rules: { required: true, minLength: 3, maxLength: 24, pattern: '^[A-Za-z0-9][A-Za-z0-9 -]*[A-Za-z0-9]$', patternMessage: 'Use letters, numbers, spaces or hyphens; start and end with a letter or number.' }
    },
    {
      key: 'note', label: 'Inspection note', type: 'text', placeholder: 'e.g. No visible damage',
      hint: 'Describe the inspection in 10–120 characters.',
      rules: { required: true, minLength: 10, maxLength: 120 }
    }
  ],
  monitor: [
    {
      key: 'device', label: 'Device ID', type: 'text', placeholder: 'e.g. Sensor-82',
      hint: '2–10 letters, a hyphen, then 2–4 digits (Sensor-82).',
      rules: { required: true, pattern: '^[A-Za-z]{2,10}-[0-9]{2,4}$', patternMessage: 'Use a device ID like Sensor-82.' }
    },
    {
      key: 'threshold', label: 'Alert threshold (%)', type: 'number', placeholder: 'e.g. 80',
      hint: 'Whole number between 0 and 100.',
      rules: { required: true, min: 0, max: 100, integer: true }
    }
  ]
}
