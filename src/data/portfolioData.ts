export type NavTabId = 'home' | 'course' | 'activities' | 'reflection' | 'author';

export type ActivityArtifact =
  | {
      kind: 'image';
      src: string;
      caption: string;
      alt: string;
    }
  | {
      kind: 'image-pair';
      beforeSrc: string;
      beforeLabel: string;
      afterSrc: string;
      afterLabel: string;
      caption: string;
    }
  | {
      kind: 'pdf';
      src: string;
      title: string;
      pageCountLabel: string;
    }
  | {
      kind: 'google-slides';
      embedUrl: string;
      externalUrl: string;
      title: string;
      previewImage?: string;
    }
  | {
      kind: 'google-drive';
      embedUrl: string;
      externalUrl: string;
      title: string;
      previewImage?: string;
    }
  | {
      kind: 'external-app';
      url: string;
      title: string;
      subtitle: string;
      previewImage?: string;
    };

export interface ActivityItem {
  id: number;
  roman: string;
  shortTitle: string;
  title: string;
  description: string;
  category: string;
  formatLabel: string;
  focusTag: string;
  clothColor: string;
  clothAccent: string;
  coverImage?: string;
  coverMotif: 'photo' | 'survey' | 'ai-ml' | 'lesson-plan' | 'transform' | 'slides' | 'app' | 'recitation' | 'certificate' | 'innovative' | 'cafe' | 'ethics' | 'advocacy' | 'deal';
  artifacts: ActivityArtifact[];
}

export interface AuthorGalleryPhoto {
  id: string;
  src: string;
  title: string;
  context: string;
}

export const NAV_ITEMS: { id: NavTabId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'course', label: 'About the Course' },
  { id: 'activities', label: 'Activities' },
  { id: 'reflection', label: 'Reflection' },
  { id: 'author', label: 'About the Author' },
];

export const HOME_CONTENT = {
  eyebrow: 'BTLED · Major in Home Economics · 3rd Year',
  name: 'Rubie A. Quintin',
  subtitle: 'PCK 2 — Technology for Teaching and Learning 1 E-Portfolio',
  intro:
    'Hi! My name is Rubie A. Quintin, a third-year Bachelor of Technology and Livelihood Education (BTLED) student at University of Camarines Norte, majoring in Home Economics. I am a responsible and hardworking person who is always willing to learn new things and improve my skills. I enjoy exploring my creativity, especially in cooking and crafting. My goal is to become a competent and dedicated teacher who can inspire and make a positive difference in the lives of my future students.',
  portraitSrc: '/media/profile.png',
  portraitCaption: 'Rubie A. Quintin · University of Camarines Norte',
};

export const COURSE_CONTENT = {
  pill: 'Course Details',
  title: 'Technology for Teaching and Learning 1',
  paragraph1:
    'Technology for Teaching and Learning 1 (TTL 1) introduces pre-service teachers to the foundational principles, frameworks, and practical applications of Information and Communication Technology (ICT) in education.',
  paragraph2:
    'Through hands-on activities, digital content creation, and critical reflection, the course equips future educators to integrate technology meaningfully, creatively, and ethically into learner-centered classrooms.',
  metadata: [
    { label: 'Course Code', value: 'PCK2' },
    { label: 'Instructor', value: 'Aldrin Jake Asis, MAEd' },
    { label: 'Term', value: '1st Semester / 2026' },
  ],
};

export const ACTIVITIES: ActivityItem[] = [
  {
    id: 1,
    roman: 'I',
    shortTitle: 'Experiential\nLearning Survey',
    title: 'Activity 1: Experiential Learning Survey',
    description:
      'In this activity, we conducted a survey among high school teachers about experiential learning. We gathered their responses and learned about their experiences and teaching practices. We also presented our findings properly, which helped us improve our communication and presentation skills.',
    category: 'Field Research',
    formatLabel: '2 Field & Deck Photos',
    focusTag: 'Teacher Survey & Presentation',
    clothColor: '#2B3A4A',
    clothAccent: '#E3B98E',
    coverImage: '/media/act01-2.jpg',
    coverMotif: 'survey',
    artifacts: [
      {
        kind: 'image',
        src: '/media/act01-1.jpg',
        caption: 'Experiential Learning Survey — Group Presentation Title Slide (BTLED 3A)',
        alt: 'Experiential Learning Survey slide featuring team members including Rubie Quintin',
      },
      {
        kind: 'image',
        src: '/media/act01-2.jpg',
        caption: 'Classroom Presentation & Documentation with Group Members and Instructor',
        alt: 'Group photo inside classroom after presenting the Experiential Learning Survey',
      },
    ],
  },
  {
    id: 2,
    roman: 'II',
    shortTitle: 'Teachable\nMachine',
    title: 'Activity 2: Teachable Machine',
    description:
      'In this activity, we explored Teachable Machine, an AI tool that can recognize and classify images, sounds, and body movements. We learned how to train a simple machine learning model using examples. This activity helped us understand how artificial intelligence can be used in education and other real-life situations.',
    category: 'AI Exploration',
    formatLabel: 'Model Training Screenshot',
    focusTag: 'Image Classification (98% Match)',
    clothColor: '#1E3C3B',
    clothAccent: '#9EE4D3',
    coverImage: '/media/act02-1.png',
    coverMotif: 'ai-ml',
    artifacts: [
      {
        kind: 'image',
        src: '/media/act02-1.png',
        caption: 'Google Teachable Machine — Trained Image Classifier (Tumbler vs. Umbrella)',
        alt: 'Teachable Machine interface showing trained classes for Tumbler and Umbrella with 98% prediction confidence',
      },
    ],
  },
  {
    id: 3,
    roman: 'III',
    shortTitle: 'AI-Generated\nLesson Plan',
    title: 'Activity 3: Lesson Plan (AI generated)',
    description:
      'For this activity, we used artificial intelligence to generate a lesson plan. We learned how AI can help teachers organize learning objectives, activities, and assessments. It also showed us that AI can make lesson planning easier, but teachers still need to check and improve its content.',
    category: 'Instructional Design',
    formatLabel: '6-Page Detailed Lesson Plan PDF',
    focusTag: 'Grade 7 TLE · Home Economics',
    clothColor: '#3B2C45',
    clothAccent: '#E7C89E',
    coverMotif: 'lesson-plan',
    artifacts: [
      {
        kind: 'pdf',
        src: '/media/act03-lesson-plan.pdf',
        title: 'Grade 7 TLE Home Economics Detailed Lesson Plan (Cookery)',
        pageCountLabel: '6 Pages · PDF Document',
      },
    ],
  },
  {
    id: 4,
    roman: 'IV',
    shortTitle: 'Real Photo to\nAI Image',
    title: 'Activity 4: Image (real pic to AI generated)',
    description:
      'In this activity, we transformed a real picture into an AI-generated image. We explored how artificial intelligence can change the appearance and style of an original photo. This activity helped us appreciate how AI can support creativity and the production of visual learning materials.',
    category: 'Visual Media AI',
    formatLabel: 'Before → After Pair',
    focusTag: 'Stylized Portrait Transformation',
    clothColor: '#5B2B39',
    clothAccent: '#F3D1B0',
    coverImage: '/media/act04-1.webp',
    coverMotif: 'transform',
    artifacts: [
      {
        kind: 'image-pair',
        beforeSrc: '/media/act04-2.jpg',
        beforeLabel: 'Original Real Photo',
        afterSrc: '/media/act04-1.webp',
        afterLabel: 'AI-Generated Style',
        caption: 'Real portrait transformed into a 3D stylized AI illustration while preserving pose and crocheted details',
      },
    ],
  },
  {
    id: 5,
    roman: 'V',
    shortTitle: 'AI-Generated\nPresentation',
    title: 'Activity 5: PPT (AI generated)',
    description:
      'For this activity, we used AI to create a PowerPoint presentation. We learned how AI can help organize information, create slides, and present lessons in a more creative way. It also taught us the importance of reviewing the content to make sure it is accurate and appropriate.',
    category: 'Presentation Design',
    formatLabel: 'Live Google Slides Deck',
    focusTag: 'AI Slide Authoring & Review',
    clothColor: '#4A3122',
    clothAccent: '#F2C98A',
    coverImage: '/media/act05-preview.png',
    coverMotif: 'slides',
    artifacts: [
      {
        kind: 'google-slides',
        embedUrl:
          'https://docs.google.com/presentation/d/1113QUioPw07cEXwOjY2VlLq55WOhjx5CG-KtrcjsqDc/embed?start=false&loop=false&delayms=3000',
        externalUrl:
          'https://docs.google.com/presentation/d/1113QUioPw07cEXwOjY2VlLq55WOhjx5CG-KtrcjsqDc/edit?slide=id.p2#slide=id.p2',
        title: 'AI-Generated Teaching Presentation (Google Slides)',
        previewImage: '/media/act05-preview.png',
      },
    ],
  },
  {
    id: 6,
    roman: 'VI',
    shortTitle: 'Cookery 7\nAI Web App',
    title: 'Activity 6: App (AI generated)',
    description:
      'In this activity, we explored how AI can help create a simple application. We discovered that technology can make app development easier, even for beginners. This experience helped us understand how applications can support teaching, learning, and classroom activities.',
    category: 'EdTech Prototyping',
    formatLabel: 'Interactive AI Studio App',
    focusTag: 'Cookery 7 Lesson Lab',
    clothColor: '#1E2E4A',
    clothAccent: '#F3C77F',
    coverImage: '/media/act06-preview.png',
    coverMotif: 'app',
    artifacts: [
      {
        kind: 'external-app',
        url: 'https://cookery-7-lesson-lab.ai.studio',
        title: 'Cookery 7 Lesson Lab',
        subtitle: 'Interactive Grade 7 Home Economics learning application generated with AI Studio',
        previewImage: '/media/act06-preview.png',
      },
    ],
  },
  {
    id: 7,
    roman: 'VII',
    shortTitle: 'Oral\nRecitation',
    title: 'Activity 7: Oral Recitation',
    description:
      'During this activity, I experienced answering questions through oral recitation. I had to recite twice because I could not get the correct answer on my first attempt. Although it was challenging, I learned to be more patient, attentive, and confident when answering questions.',
    category: 'Classroom Participation',
    formatLabel: 'Classroom Photo',
    focusTag: 'Resilience & Confidence',
    clothColor: '#4D2B3B',
    clothAccent: '#EAC8B5',
    coverImage: '/media/act07-1.jpg',
    coverMotif: 'recitation',
    artifacts: [
      {
        kind: 'image',
        src: '/media/act07-1.jpg',
        caption: 'Oral Recitation in Class — Responding to Generative AI Concept Prompts',
        alt: 'Rubie Quintin standing in front of the classroom smartboard during oral recitation',
      },
    ],
  },
  {
    id: 8,
    roman: 'VIII',
    shortTitle: 'FutureLearn\nCertificate',
    title: 'Activity 8: Certificate (Join an Online Community of Learning Through FutureLearn)',
    description:
      'In this activity, I joined an online learning community through FutureLearn. I explored learning opportunities and gained additional knowledge through online courses and activities. This experience taught me that learning does not only happen inside the classroom because we can also learn through digital platforms.',
    category: 'Online Learning Community',
    formatLabel: '2-Page Verified Certificate PDF',
    focusTag: 'FutureLearn · Arden University',
    clothColor: '#2E2A4D',
    clothAccent: '#E9B9D4',
    coverMotif: 'certificate',
    artifacts: [
      {
        kind: 'pdf',
        src: '/media/act08-certificate.pdf',
        title: 'Mindset for Success: Thriving as a Distance Learner Student — Certificate of Achievement',
        pageCountLabel: '2 Pages · Certificate & Transcript',
      },
    ],
  },
  {
    id: 9,
    roman: 'IX',
    shortTitle: 'Unit 6: Innovative\nTechnologies',
    title: 'Activity 9: Unit 6. Innovative technologies for teaching, learning, and assessment',
    description:
      'In this unit, we explored different innovative technologies used in teaching, learning, and assessment. We learned how digital tools can make classroom activities more interactive, engaging, and effective. This lesson helped me understand the importance of using technology to improve students’ learning experiences.',
    category: 'Digital Assessment',
    formatLabel: '2 Module Screenshots',
    focusTag: 'Interactive Teaching & Assessment',
    clothColor: '#193D37',
    clothAccent: '#A5DFC9',
    coverImage: '/media/act09-1.jpg',
    coverMotif: 'innovative',
    artifacts: [
      {
        kind: 'image',
        src: '/media/act09-1.jpg',
        caption: 'Unit 6 Assessment — Score 6 of 6 on AI Privacy and Formative Feedback',
        alt: 'Unit 6 mobile module screen showing score 6 of 6',
      },
      {
        kind: 'image',
        src: '/media/act09-2.jpg',
        caption: 'Unit 6 Activity 7 — Pilot Plan Using Google Forms for Online & Offline Assessment',
        alt: 'Unit 6 pilot plan reflection input on Google Forms assessment',
      },
    ],
  },
  {
    id: 10,
    roman: 'X',
    shortTitle: 'World Café\nExchange',
    title: 'Activity 10: World Café',
    description:
      'The World Café activity was one of the most meaningful learning experiences for me. We moved from one table to another, allowing us to exchange ideas and gather information from different group members. Through this activity, I learned many new things because everyone shared their knowledge, opinions, and experiences.',
    category: 'Collaborative Learning',
    formatLabel: 'Classroom Photo',
    focusTag: 'Peer Knowledge Rotation',
    clothColor: '#48342A',
    clothAccent: '#F0CFA8',
    coverImage: '/media/act10-1.jpg',
    coverMotif: 'cafe',
    artifacts: [
      {
        kind: 'image',
        src: '/media/act10-1.jpg',
        caption: 'World Café Table Rotation — Sharing Perspectives Across Student Groups',
        alt: 'Students seated in a classroom circle exchanging ideas during the World Café activity',
      },
    ],
  },
  {
    id: 11,
    roman: 'XI',
    shortTitle: 'Unit 7: Ethical\nTechnology Use',
    title: 'Activity 11: Unit 7. Social, Ethical, and Legal Responsibilities in Technology Use',
    description:
      'In this unit, we learned about our responsibilities when using technology. We discussed the importance of respecting others\' privacy, protecting personal information, avoiding plagiarism, and using digital platforms responsibly. This activity reminded me that technology should always be used safely, ethically, and respectfully.',
    category: 'Digital Citizenship',
    formatLabel: '3 Module & Pledge Screenshots',
    focusTag: 'Ethics, Privacy & Digital Etiquette',
    clothColor: '#272E4A',
    clothAccent: '#A6BCEE',
    coverImage: '/media/act11-1.jpg',
    coverMotif: 'ethics',
    artifacts: [
      {
        kind: 'image',
        src: '/media/act11-1.jpg',
        caption: 'Unit 7 Check — Score 7 of 7 on Digital Access and Environmental Stewardship',
        alt: 'Unit 7 quiz result showing 7 of 7 score',
      },
      {
        kind: 'image',
        src: '/media/act11-2.jpg',
        caption: 'Unit 7 Activity 6 — Personal Commitment Pledge for Safe Digital Spaces',
        alt: 'Unit 7 digital citizenship commitment pledge screenshot',
      },
      {
        kind: 'image',
        src: '/media/act11-3.jpg',
        caption: 'Submitted Pledge to Instructor — Practicing Digital Etiquette & Verification',
        alt: 'Rubie Quintin private comment pledge submitted to Aldrin Jake Asis',
      },
    ],
  },
  {
    id: 12,
    roman: 'XII',
    shortTitle: 'Advocacy\nCampaign',
    title: 'Activity 12: Advocacy Campaign',
    description:
      'For our advocacy campaign, our topic was online bullying. We discussed how cyberbullying affects people’s emotions, confidence, and well-being. Through this activity, we encouraged everyone to be responsible digital citizens, respect others online, and help prevent online bullying.',
    category: 'Social Advocacy',
    formatLabel: 'Google Drive Campaign Media',
    focusTag: 'Anti-Cyberbullying Awareness',
    clothColor: '#562733',
    clothAccent: '#F2B2A8',
    coverImage: '/media/act12-preview.png',
    coverMotif: 'advocacy',
    artifacts: [
      {
        kind: 'google-drive',
        embedUrl: 'https://drive.google.com/file/d/1nikLwrLj7qL9f1TtWxOJ1nmxb8DiKccU/preview',
        externalUrl:
          'https://drive.google.com/file/d/1nikLwrLj7qL9f1TtWxOJ1nmxb8DiKccU/view?usp=sharing',
        title: 'Online Bullying Prevention Advocacy Campaign',
        previewImage: '/media/act12-preview.png',
      },
    ],
  },
  {
    id: 13,
    roman: 'XIII',
    shortTitle: 'Deal or No Deal\nBriefcase #22',
    title: 'Activity 13: Deal or No Deal',
    description:
      'During this activity, I was the first one to answer and choose a briefcase. I confidently selected briefcase number 22 and participated in the game. It was an exciting experience that helped me practice quick thinking, decision-making, and confidence in front of my classmates.',
    category: 'Gamified Learning',
    formatLabel: '2 Classroom Photos',
    focusTag: 'Quick Thinking & Confidence',
    clothColor: '#3D2E1E',
    clothAccent: '#F5CE7A',
    coverImage: '/media/act13-1.jpg',
    coverMotif: 'deal',
    artifacts: [
      {
        kind: 'image',
        src: '/media/act13-1.jpg',
        caption: 'Week-Talk Deal or No Deal — Rubie Quintin & Instructor in Front of Game Board',
        alt: 'Rubie Quintin and instructor giving thumbs up beside the Deal or No Deal screen',
      },
      {
        kind: 'image',
        src: '/media/act13-2.jpg',
        caption: 'BTLED Class Group Photo After the Interactive Deal or No Deal Session',
        alt: 'Full class photo in front of the Week-Talk Deal or No Deal screen',
      },
    ],
  },
];

export const REFLECTION_CONTENT = {
  eyebrow: 'Course Synthesis · PCK 2',
  title: 'Reflection',
  pullQuote:
    '“Being a good teacher means being willing to learn, adapt, and grow—using technology thoughtfully while keeping human judgment, creativity, and care at the center.”',
  paragraphs: [
    'My journey in PCK 2 – Technology for Teaching and Learning has been a meaningful and enjoyable experience. Throughout the different activities, I learned that technology is not only used for entertainment but can also make teaching and learning easier, more creative, and more effective. From conducting surveys and exploring AI tools to creating lesson plans, presentations, images, and applications, I discovered how technology can help us become more prepared and innovative future teachers.',
    'There were also activities that challenged me, especially during oral recitation, when I needed two attempts to get the correct answer. However, I realized that making mistakes is part of learning, and every experience gives me an opportunity to improve. Activities like the World Café also taught me the value of teamwork, communication, and sharing knowledge with others. I learned that we can gain more understanding when we listen to different ideas and experiences.',
    'Most importantly, this subject taught me to use technology responsibly. As a future teacher, I should not depend entirely on AI or digital tools because my own knowledge, creativity, and judgment are still important. I must also consider accuracy, privacy, and the possible effects of technology on my students. Overall, PCK 2 helped me become more open to new technologies and reminded me that being a good teacher means being willing to learn, adapt, and grow. I will carry these lessons with me as I continue my journey toward becoming a future educator.',
  ],
};

export const AUTHOR_CONTENT = {
  eyebrow: 'About the Author',
  name: 'Rubie A. Quintin',
  role: 'Bachelor of Technology and Livelihood Education · Major in Home Economics (BTLED-HE)',
  institution: 'University of Camarines Norte',
  bio: 'This is Rubie A. Quintin, a third-year student Bachelor of Technology and Livelihood Education Major in Home Economics (BTLED-HE) at University of Camarines Norte. She is a dedicated student who continues to develop her knowledge, skills, and creativity through different learning experiences. As a future educator, she believes that technology plays an important role in making teaching and learning more meaningful, accessible, and engaging. Through PCK 2, she gained valuable experiences that will help her become a more responsible, creative, and innovative teacher in the future.',
  highlights: [
    { label: 'Program', value: 'BTLED — Home Economics' },
    { label: 'Year Level', value: '3rd Year Pre-Service Educator' },
    { label: 'Interests', value: 'Cooking, Crafting & Creative Teaching' },
    { label: 'University', value: 'University of Camarines Norte' },
  ],
};

// All verified photographs with real people (including the extra World Café photo in New folder)
export const AUTHOR_GALLERY_PHOTOS: AuthorGalleryPhoto[] = [
  {
    id: 'portrait',
    src: '/media/profile.png',
    title: 'Formal Portrait',
    context: 'Rubie A. Quintin · BTLED-HE',
  },
  {
    id: 'cafe-extra',
    src: '/media/author-cafe-extra.jpg',
    title: 'Peer Table Exchange',
    context: 'Classroom Collaboration (Archival Photo)',
  },
  {
    id: 'survey-team',
    src: '/media/act01-2.jpg',
    title: 'Experiential Survey Team',
    context: 'Activity 1 · Presentation Group',
  },
  {
    id: 'real-portrait',
    src: '/media/act04-2.jpg',
    title: 'Crocheted Craft Portrait',
    context: 'Activity 4 · Original Reference Photo',
  },
  {
    id: 'oral-recitation',
    src: '/media/act07-1.jpg',
    title: 'Oral Recitation',
    context: 'Activity 7 · Classroom Participation',
  },
  {
    id: 'world-cafe',
    src: '/media/act10-1.jpg',
    title: 'World Café Circle',
    context: 'Activity 10 · Group Knowledge Exchange',
  },
  {
    id: 'deal-stage',
    src: '/media/act13-1.jpg',
    title: 'Briefcase #22',
    context: 'Activity 13 · Deal or No Deal',
  },
  {
    id: 'deal-class',
    src: '/media/act13-2.jpg',
    title: 'BTLED Class Session',
    context: 'Activity 13 · Cohort Group Photo',
  },
];
