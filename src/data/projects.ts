// Facts that don't change with the language. Text lives in src/locales under projects.items.<id>.
export interface Project {
  id: string;
  tags: string[];
  githubUrl: string;
  image: string;
  video?: string;
  /** Start of each entry in projects.items.<id>.moments, in seconds */
  momentTimes: number[];
  /** What the visitor should know about the media, if it isn't a plain screen recording */
  mediaNote?: 'illustrated' | 'screenshot';
}

export const PROJECTS: Project[] = [
  {
    id: 'bma',
    tags: ['PyTorch', 'DistilBERT', 'Gemini API', 'Flask', 'SQLite'],
    githubUrl: 'https://github.com/Azil20/bma-mental-health-chatbot',
    image: '/projects/bma.webp',
    video: '/videos/bma-demo.mp4',
    momentTimes: [3, 8, 14],
    mediaNote: 'illustrated'
  },
  {
    id: 'fraudguard',
    tags: ['Python', 'Scikit-Learn', 'XGBoost', 'SMOTE', 'SHAP', 'Flask'],
    githubUrl: 'https://github.com/Azil20/credit-card-fraud-detection',
    image: '/projects/fraudguard.webp',
    video: '/videos/fraudguard-demo.mp4',
    momentTimes: [3, 9, 28, 34, 44]
  },
  {
    id: 'soukline',
    tags: ['Apache Kafka', 'Kafka Streams', 'Spring Boot', 'Java 17', 'Docker', 'JMeter'],
    githubUrl: 'https://github.com/Azil20/streaming-logs-kafka',
    image: '/projects/soukline.webp',
    video: '/videos/soukline-demo.mp4',
    momentTimes: [0, 3, 8, 10, 13, 19]
  },
  {
    id: 'cinematch',
    tags: ['Python', 'Scikit-Learn', 'TF-IDF', 'TruncatedSVD', 'Flask'],
    githubUrl: 'https://github.com/Azil20/movie-recommendation-system',
    image: '/projects/cinematch.webp',
    video: '/videos/cinematch-demo.mp4',
    momentTimes: [6, 15, 22]
  },
  {
    id: 'intelej',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Ollama'],
    githubUrl: 'https://github.com/Azil20/intel-ai-care-hub',
    image: '/projects/intelej.webp',
    momentTimes: [],
    mediaNote: 'screenshot'
  }
];
