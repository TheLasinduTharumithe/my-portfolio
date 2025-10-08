export interface Project {
    id: number;
    title: string;
    description: string;
    technologies: string[];
    category: string;
    githubUrl?: string;
    liveUrl?: string;
    image?: string;
}

export interface Qualification {
    id: number;
    title: string;
    institution: string;
    year: string;
    description: string;
    certificateUrl?: string;
}