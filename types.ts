export interface Project {
    id: string;
    title: string;
    logo: string;
    description: string;
    shortDesc: string;
    images?: string[];
}

export interface Tournament {
    url: string;
    name: string;
    date: string;
    sponsors?: string[];
}

export interface Player {
  id: string;
  name: string;
  age: number;
  pfp: string;
  country: {
    name: string;
    flagUrl: string;
  };
  region: 'NA' | 'EU' | 'APAC';
  earnings: number;
  medals: {
    gold: number;
    silver: number;
    bronze: number;
  };
  bio?: string;
  socials?: {
    youtube?: string;
    twitch?: string;
  };
}