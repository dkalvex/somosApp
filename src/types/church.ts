export interface ServiceTime {
  id: string;
  day: string;
  dayEn: string;
  time: string;
  name: string;
  nameEn: string;
  description?: string;
  descriptionEn?: string;
}

export interface ChurchLocation {
  name: string;
  address: string;
  city: string;
  latitude: number;
  longitude: number;
  phone: string;
  email: string;
  website: string;
}

export interface Leader {
  id: string;
  name: string;
  role: string;
  roleEn: string;
  bio: string;
  bioEn: string;
  imageUrl: string;
  isPastor: boolean;
}

export interface SocialLink {
  platform: 'instagram' | 'youtube' | 'facebook' | 'twitter' | 'tiktok' | 'website';
  url: string;
  label: string;
}

export interface ChurchInfo {
  name: string;
  mission: string;
  missionEn: string;
  vision: string;
  visionEn: string;
  serviceTimes: ServiceTime[];
  location: ChurchLocation;
  leaders: Leader[];
  socialLinks: SocialLink[];
}
