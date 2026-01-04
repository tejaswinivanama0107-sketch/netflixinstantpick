
export interface Recommendation {
  title: string;
  year: string;
  rating: string;
  duration: string;
  description: string;
  genre: string;
  imageUrl: string;
  videoUrl: string;
  bgmUrl: string; // Specific background music for the title
}

export type Step = 'idle' | 'genre' | 'runtime' | 'loading' | 'intro' | 'results';

export enum Genre {
  Thriller = 'Thriller',
  Comedy = 'Comedy',
  Drama = 'Drama',
  FeelGood = 'Feel-Good',
  SciFi = 'Sci-Fi',
  Documentary = 'Documentary'
}

export enum Runtime {
  Short = 'Short (≤30 min)',
  Medium = 'Medium (30-60 min)',
  Long = 'Movie (Full-length)'
}
