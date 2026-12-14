import type { HomeContent, VitaContent } from './de';

export const home: HomeContent = {
  meta: {
    title: 'Dr. Manuel Mennig | Psychotherapy Berlin',
    description:
      'Psychotherapy practice in Berlin-Neukölln – Dr. Manuel Mennig, licensed psychological psychotherapist. Cognitive behavioural therapy, individual & group therapy, adult ADHD assessment and coaching.',
  },

  hero: {
    eyebrow: 'Licensed Psychological Psychotherapist',
    name: 'Dr. Manuel Mennig',
  },

  quote: {
    quote:
      'Between stimulus and response there is a space. In that space is our power to choose our response. In our response lies our growth and our freedom.',
    author: 'Viktor Frankl',
  },

  about: {
    aboutHeading:
      'Grounded Support · Structured Calm · Warmth in Every Encounter',
    aboutDescription:
      'People often describe me as calm and thoughtful. As a steady presence in our conversations, I offer you the stability you need to approach even difficult topics safely. It matters to me to create a clear, uncluttered atmosphere in which we can make sense of the complexity of your experience together.',
    aboutPoints: [
      {
        title: 'Analytical and caring',
        text: 'My thinking is shaped by science, without losing room for your emotions. With this analytical clarity, I help you find the common thread in your story and keep sight of the bigger picture.',
      },
      {
        title: 'Structure and lightness',
        text: 'I value a clear direction in the therapeutic process. At the same time, I believe that human warmth and a touch of humour can make even difficult processes a little lighter.',
      },
      {
        title: 'Science and empathy',
        text: 'I work according to evidence-based clinical standards. For me, professional expertise is no contradiction to genuine interest – it is the secure foundation for meeting each other as equals.',
      },
    ],
    aboutTrainingList: [
      'Group therapy',
      'Relaxation techniques',
      'Schema therapy',
      'Compassion Focused Therapy (CFT)',
      'Imagery Rescripting and Reprocessing Therapy (IRRT)',
      'Emotion-Focused Therapy (EFT)',
      'Body psychotherapy',
      'EMDR (Eye Movement Desensitization and Reprocessing)',
    ],
    aboutEducationList: [
      {
        title:
          'State licensure as Psychological Psychotherapist (Approbation)',
        subtitle: 'Cognitive behavioural therapy (IPAM Marburg)',
      },
      {
        title: 'Doctorate (Dr. rer. nat.)',
        subtitle:
          'University of Marburg | Thesis: Problematic Internet Use',
      },
      {
        title: 'Psychology degrees (M.Sc. & B.Sc.)',
        subtitle: 'University of Marburg',
      },
    ],
  },

  services: {
    eyebrow: 'Services',
    title: 'How I can support you',
    psychotherapie: {
      label: 'Psychotherapy',
      title: 'Individual & Group Therapy',
      description:
        'I treat the full spectrum of mental health conditions in two settings, which can also complement each other.',
      subsections: [
        {
          title: 'Individual therapy',
          text: 'In individual therapy, your personal story is at the centre. You have a protected, confidential space to talk openly about what is weighing on you. Based on a thorough diagnostic assessment, we develop strategies together that are tailored precisely to your specific challenges. The goal is to open up new perspectives and to strengthen your ability to act in everyday life in a lasting way.',
        },
        {
          title: 'Group therapy',
          text: 'For many people, group therapy does not sound appealing at first. Personal topics in front of strangers? Less room for your own concerns? These reservations are understandable — and, in my experience, rarely hold up.\n\nWhat research shows: for a wide range of mental health conditions, group therapy is just as effective as individual therapy. And it offers something that cannot be replicated one-on-one. In a group, you experience that other people struggle with similar patterns — this alone has a relieving effect that no therapeutic technique can replace. You see how others deal with difficulties and gain perspectives on your own experience that do not arise in individual sessions. Social patterns — withdrawal, adapting, over-adapting, difficulties with closeness or setting boundaries — show up directly in the group and can be worked on where they arise: in contact with other people. And last but not least: listening to and helping others has a proven positive effect on your own well-being.\n\nThe group consists of 3–9 people, is carefully put together and led by me. What is discussed stays in the group.',
        },
      ],
    },
    coaching: {
      label: 'Coaching',
      title: 'Psychological Counselling & Coaching',
      paragraphs: [
        'In addition to psychotherapy, I offer psychological counselling and coaching for people who want to develop personally or professionally. There does not have to be a specific problem. It can also be about getting to know yourself better, questioning your own patterns of behaviour or finding out what really matters to you in life.',
        'Possible topics include self-esteem, personal relationships, setting boundaries, perfectionism or dealing with your own high standards. Professional topics may include reorientation, decision-making or leadership responsibility.',
        'My counselling draws on my experience as a psychotherapist and on methods from various therapeutic approaches. Alongside joint reflection, practical exercises as well as emotion- and body-oriented methods may be used, depending on your concerns.',
        'Coaching serves personal and professional development and is not a substitute for psychotherapy in the treatment of mental health conditions.',
        '<strong>Fee:</strong> €200 per 50 minutes, paid privately.',
      ],
    },
    adhs: {
      label: 'Assessment',
      title: 'ADHD Assessment for Adults',
      paragraphs: [
        'In adulthood, ADHD often presents differently than in children – for example through difficulty concentrating, inner restlessness, forgetfulness or problems with self-organisation. However, similar symptoms can also have other causes. A careful assessment helps to understand what lies behind them.',
        'The assessment includes in-depth conversations, standardised interviews and questionnaires, as well as ruling out other possible causes. At the end, we discuss the results together and you receive a written diagnostic report, which can serve as a basis for further treatment. Any medication would be prescribed by a medical doctor.',
        '<strong>Process and fees:</strong> Usually three appointments of 50 minutes each, plus evaluation and preparation of the diagnostic report. The expected total cost is <strong>€550–600</strong>, billed according to the German fee schedule for psychotherapists (GOP).',
        'I offer the comprehensive ADHD assessment as a private service. It is not billed to statutory health insurance. For patients with statutory insurance, we clarify in advance whether private use of this service is possible under the applicable rules. Patients with private insurance should check reimbursement options with their insurer beforehand.',
        'If you are interested, feel free to get in touch by email.',
      ],
    },
    seminare: {
      label: 'For institutions',
      title: 'Workshops & Seminars',
      description:
        'Tailor-made formats for universities, training institutes and companies.',
      ctaText: 'Enquire',
      ctaHref: '#contact',
    },
  },

  processCost: {
    process: {
      eyebrow: 'Process',
      title: 'How we start working together',
      steps: [
        {
          title: 'Getting in touch',
          description:
            'Contact me by email (preferred) or leave a message on my answering machine.',
        },
        {
          title: 'Initial consultation (Sprechstunde)',
          description:
            'In 50 minutes, we get to know each other and find out whether we are a good fit.',
        },
        {
          title: 'Trial sessions (Probatorik)',
          description:
            'Over 2–4 sessions, we deepen our understanding and define goals.',
        },
        {
          title: 'Therapy phase',
          description:
            'Acute, short-term or long-term therapy – depending on your needs.',
        },
      ],
    },
    costs: {
      eyebrow: 'Fees',
      title: 'Fees & Sessions',
      items: [
        {
          label: 'Statutory health insurance (GKV)',
          price: 'Costs are fully covered',
        },
        {
          label: 'Private health insurance & Beihilfe',
          price: 'Depending on your plan',
        },
        {
          label: 'Self-paying clients',
          price:
            'GOP<br><small>(German fee schedule for psychotherapists)</small>',
        },
        { label: 'Coaching', price: '€200 per 50 minutes' },
        {
          label: 'ADHD assessment',
          price: 'approx. €550–600, private service, billed according to GOP',
        },
        { label: 'Workshops & Seminars', price: 'By arrangement' },
      ],
      note: 'As a therapist licensed to treat statutory patients, I bill your statutory health insurance directly. If you have private insurance, please check cost coverage with your insurer in advance.',
    },
  },

  approach: {
    eyebrow: 'Approach',
    title: 'How I work',
    description:
      'For me, effective therapy connects two levels: a deep understanding of your story and concrete change in the here and now. My aim is grounded support on equal footing that gives you the structure and calm you need to regain your ability to act and your quality of life in a lasting way.',
    main: {
      label: 'Core method',
      title: 'Modern Cognitive Behavioural Therapy',
      description:
        'The foundation of my work is cognitive behavioural therapy (CBT) – a scientifically grounded method known for its transparency and high effectiveness. Contrary to the prejudice that CBT is \u201Csuperficial\u201D or only focuses on symptoms, modern research shows that its effects are profound and reach the very roots of our experience.',
      items: [
        {
          title: 'Perspectives and experience',
          text: 'At the centre are your inner patterns of evaluation. This does not mean that stressful events or life circumstances do not weigh heavily – on the contrary: your experience and your distress are fully valid. But over the course of our lives, we often develop automatic patterns of thinking and feeling that can keep us stuck in difficult phases. Together, we explore how these beliefs came about and why they may be standing in your way today.',
        },
        {
          title: 'From understanding to action',
          text: 'A deep understanding of your own story is important, but understanding alone rarely leads to change. Real relief comes when we find the courage to have new experiences in the here and now. The brain learns through experience: lasting change requires new paths in everyday life. That is why we develop concrete strategies together that help you regain your ability to act step by step and release long-standing blocks.',
        },
      ],
    },
    secondary: {
      title: 'Integrative approach',
      description:
        'No person and no life situation fits into a rigid framework. That is why I work integratively and continuously pursue further training. My aim is to combine different evidence-based methods so that they fit your experience precisely. Where a purely rational approach reaches its limits, I complement therapy with emotion- and body-oriented approaches from the so-called \u201Cthird wave\u201D:',
      methods: [
        {
          title: 'Schema therapy',
          text: 'Understanding and changing deeply rooted life patterns and early imprints – especially when painful experiences from the past still have an impact.',
        },
        {
          title: 'Emotion-focused & body-psychotherapeutic approaches',
          text: 'To strengthen access to your own inner experience and to noticeably release emotional blocks.',
        },
        {
          title: 'ACT & Compassion Focused Therapy (CFT)',
          text: 'To foster acceptance and develop a stabilising, compassionate way of relating to yourself.',
        },
        {
          title: 'IRRT (Imagery Rescripting)',
          text: 'For the emotional reprocessing of distressing memories using inner imagery.',
        },
      ],
    },
  },

  contact: {
    title: 'Contact',
    introText:
      'All sessions are also available in English. The best way to reach me is by email.',
    capacities: {
      title: 'Current availability',
      items: [
        '<strong>Statutory health insurance:</strong> My places for individual psychotherapy covered by statutory health insurance are currently full. Appointments for the initial psychotherapeutic consultation (Sprechstunde) at my practice are allocated via the appointment service (Terminservicestelle) – phone 116117 or <a href="https://www.116117.de" target="_blank" rel="noopener noreferrer">www.116117.de</a>.',
        '<strong>Private insurance and Beihilfe:</strong> Enquiries for individual psychotherapy are welcome at any time.',
        '<strong>Self-paying clients:</strong> Psychological counselling and coaching can be requested at any time. Enquiries about the privately billed ADHD assessment are also welcome. We will clarify the requirements and costs in advance.',
        '<strong>Group therapy:</strong> I am planning to offer a new therapy group, expected to start in the <strong>second quarter of 2027</strong>. If you are interested, feel free to get in touch by email now.',
      ],
    },
    email: 'praxis@manuelmennig.de',
    phoneDisplay: '0151 – 537 893 26',
    address: 'Okerstr. 12, 12049 Berlin',
    addressLink:
      'https://www.openstreetmap.org/search?query=Okerstr.+12%2C+12049+Berlin',
  },
};

export const vita: VitaContent = {
  meta: {
    title: 'CV | Dr. Manuel Mennig',
    description:
      'Professional background, clinical and academic positions of Dr. Manuel Mennig, licensed psychological psychotherapist in Berlin.',
  },
  pageTitle: 'Professional Background',
  currentTitle: 'Current position',
  historyTitle: 'Clinical & academic positions',
  currentPosition: {
    period: 'since 2026',
    title: 'Private practice',
    location: 'Berlin-Neukölln',
    description: 'Outpatient psychotherapy',
  },
  careerHistory: [
    {
      period: '2024 – 2025',
      title: 'Psychotherapist in an outpatient practice',
      location: 'Berlin',
      description: 'Treatment of patients with statutory health insurance',
    },
    {
      period: '2022 – 2024',
      title: 'Vitos Clinic for Psychiatry and Psychotherapy',
      location: 'Marburg',
      description:
        'Inpatient acute care (focus: affective disorders), leading psychoeducational groups',
    },
    {
      period: '2021 – 2022',
      title: 'Asklepios Fachklinik Fürstenhof',
      location: 'Bad Wildungen',
      description: 'Psychosomatic department, leading group therapy',
    },
    {
      period: '2019 – 2022',
      title: 'Lecturer',
      location: 'University of Marburg',
      description:
        'Seminar “Affective Disorders”, leading the clinical intervention practicum',
    },
    {
      period: '2018 – 2021',
      title: 'Psychotherapist in training',
      location: 'Psychotherapy Outpatient Clinic Marburg',
      description: 'Outpatient psychotherapy under supervision',
    },
    {
      period: '2015 – 2019',
      title: 'Doctoral scholarship holder',
      location: 'University of Marburg',
      description: 'Department of Clinical Psychology and Psychotherapy',
    },
  ],
};
