export interface TimelineRow {
  id: string;
  year: string;
  role: string;
  organization: string;
  period: string;
  bullets: string[];
  detailsOnLeft: boolean;
}

export const TIMELINE_ROWS: TimelineRow[] = [
    {
        id: 'EXEGY',
        year: '2025',
        role: 'Software Development Engineer',
        organization: 'Exegy',
        period: '2025 – 2026',
        bullets: [
            'Developer working on automation and orchestration of core software test suites using platforms such as pytest and Kubernetes.',
            'Dealing with real time financial market data using command line tools in Linux environments. To extract, encode, decode and modify multicast UDP data.',
        ],
        detailsOnLeft: true,
    },
    {
        id: 'NMUK',
        year: '2023',
        role: 'Engineer',
        organization: 'Nissan Motor Manufacturing UK',
        period: '2023 – 2025',
        bullets: [
            'Lead developer in a team dedicated to data analytics and deploying machine learning solutions to cloud infrastructure.',
            'Specialisation in industrial data engineering, managing and orchestrating end-to-end data collection and processing pipelines.',
        ],
        detailsOnLeft: true,
    },
    {
        id: 'NMUK-Placement',
        year: '2021',
        role: 'Machine Learning Engineer (Industrial Placement)',
        organization: 'Nissan Motor Manufacturing UK',
        period: '2021 – 2022',
        bullets: [
            'Designed and implemented machine learning solutions to optimise efficiencies in manufacturing processes.',
            'Collected and analysed millions of data points to reduce costs and improve production competitiveness.',
        ],
        detailsOnLeft: true,
    },
    {
        id: 'QUB',
        year: '2019',
        role: 'Computer Science (BSc)',
        organization: "Queen's University Belfast",
        period: '2019 – 2023',
        bullets: [
            'Graduated with Second Class Honours, First Division.',
            'Specialising in Machine Learning, with a dissertation titled "Generation of Music Notation Using Deep Learning" I developed a model and interface to convert audio files into musical notation.',
            'Other specialist modules include: Deep Learning, Cloud Computing and Malware analysis.'
        ],
        detailsOnLeft: true,
    },
];