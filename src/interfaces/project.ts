export interface Project {
  id: string;
  name: string;
  description: string;
  urlProject: string;
  urlRepo: string;
  category: string;
  thumbnail: Thumbnail;
  technologies: Technology[];
  createdAt: string;
}

export interface Technology {
  id: string;
  name: string;
  iconSvg: string;
}

export interface Thumbnail {
  url: string;
}
