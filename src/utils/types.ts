export interface Bio {
  content: string;
}

export interface EventDto {
    id: string;
    eventEntry: Event[];
}

export interface Event {
  id: string;
  title: string;
  description: string;
  image: { url: string }[];
  dates: string[];
  type: string;
  bookingUrl: string;
  isTicketAvailable: boolean;
  location: string;
}

export interface YoutubeVideo {
    title: string;
    videoUrl: string;
    displayOrder: number;
}

export interface Media {
    id: string;
    url: string;
    height: number;
}

export interface Article {
    id: string;
    author: string;
    title: string;
    category: ('cinema' | 'teatro' | 'televisione' | 'evento')[];
    content: string;
    image: Asset[];
    videos?: Asset[];
    publisher: string;
    subtitle: string;
    createdAt: Date;
    articleUrl: string;
}

export interface Curriculum {
    experience: string;
    prizes: { html: string };
    studies: { html: string };
}

export interface Experience {
    cinema: ExperienceEntry[];
    teather: ExperienceEntry[];
    television: ExperienceEntry[];
    advertise: ExperienceEntry[];
    videoclip: ExperienceEntry[];
    dubbing: ExperienceEntry[];
    web: ExperienceEntry[];
}

export interface ExperienceEntry {
    description: string;
    role: string;
    year: number;
    endYear: number;
}

export interface Showreel {
    title: string;
    url: string;
}

export interface CurriculumPdfDto {
    cvFile: CurriculumPdf;
}

export interface CurriculumPdf {
    url: string;
    fileName: string;
    mimeType: string;
    size: number;
}

export interface InstagramPost {
    instagramUrl: string;
    displayOrder?: number | null;
}

export interface Asset {
    url: string;
    mimeType?: string;
}

export interface UpcomingProject {
    id: string;
    title: string;
    subtitle?: string;
    category: ('cinema' | 'teatro' | 'televisione' | 'evento')[];
    content?: string;
    releaseDate?: string | null;
    releaseLabel?: string | null;
    externalUrl?: string | null;
    image: Asset[];
    videos: Asset[];
    createdAt: string;
}
