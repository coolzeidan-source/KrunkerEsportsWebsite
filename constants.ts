import type { Project, Tournament } from './types';


const createImagePaths = (folder: string, count: number): string[] => {
    return Array.from({ length: count }, (_, i) => `/photos/${folder}/${i + 1}.png`);
};

export const PROJECTS: Project[] = [
    {
        id: 'frvr',
        title: 'FRVR Tournament Bot',
        logo: 'https://cdn.discordapp.com/emojis/1107515229828562964.webp?size=160',
        description: 'Built the definitive tournament automation bot for the Krunker community, utilized by FRVR, KPC, NACK, and KCS. The bot fully automates tournament logistics, including channel creation, map vetos (Bo1/3/5), and seamless integration with the Challonge.com bracket system.',
        shortDesc: 'Full Tournament Automation'
    },
    {
        id: 'kpc',
        title: 'KPC Bot',
        logo: 'https://cdn.discordapp.com/emojis/1270745587783958528.webp?size=80',
        description: 'A comprehensive security and management bot for the Krunker Pro Circuit. Alongside standard moderation and anti-cheat, it features a unique system to manage HTR (Has-To-Record) players—such as those returning from bans—ensuring complete competitive integrity.',
        shortDesc: 'Security & HTR Management',
        images: createImagePaths('KPC', 7),
    },
    {
        id: 'nack',
        title: 'NACK Bot',
        logo: 'https://cdn.discordapp.com/emojis/1258227634677088267.webp?size=160',
        description: 'A multi-purpose security bot for North American Competitive Krunker. It handles regular moderation and staff/cheater management, and integrates a powerful data tool for analyzing server statistics, tracking peak player activity, and providing key insights for league operations.',
        shortDesc: 'Data & Security Bot',
        images: createImagePaths('NACK', 4),
    },
    {
        id: 'kcs',
        title: 'KCS Bot',
        logo: 'https://cdn.discordapp.com/emojis/1353825332918222878.webp?size=160',
        description: 'Created a clan scrim management system for Krunker Clan Scrims. The bot facilitates clan participation, tracks wins, and automatically generates and updates a dynamic leaderboard image in a dedicated Discord channel, fostering a competitive community.',
        shortDesc: 'Clan Scrim Automation',
        images: createImagePaths('KCS', 8),
    },
];

export const TOURNAMENTS: Tournament[] = [
    { url: 'https://challonge.com/1002v2Krunker', name: '$100 Tournament 1 (NA)', date: '07-07-24', sponsors: ['nicksteak'] },
    { url: 'https://challonge.com/d11gwzbb', name: '$500 Tournament 1 (NA)', date: '07-28-24', sponsors: ['jyxc', 'nicksteak', 'tkyogore', 'gr2n', 'Asokra', 'Tam'] },
    { url: 'https://challonge.com/qy9cevz4', name: '$500 Tournament 2 (NA)', date: '08-31-24', sponsors: ['Voller', 'jyxc', 'Tam'] },
    { url: 'https://challonge.com/5d90oh5h', name: '$500 Tournament 3 (NA)', date: '09-28-24', sponsors: ['bfgsjseh', 'Memo', 'Voller'] },
    { url: 'https://challonge.com/swc6trx2', name: '$500 Tournament 4 (NA)', date: '10-19-24', sponsors: ['Voller', 'Memo', 'Tam', 'bfgsjseh'] },
    { url: 'https://challonge.com/zwrxme8r', name: '$500 Tournament 1 (EU)', date: '10-26-24', sponsors: ['Perky', 'glenfs'] },
    { url: 'https://challonge.com/7cojku92', name: '$300 Tournament 1 (NA)', date: '11-09-24', sponsors: ['Tam', 'Perky'] },
    { url: 'https://challonge.com/e6fbdxte', name: '$1000 Tournament 1 (EU)', date: '12-22-24', sponsors: ['glenfs', 'flipbait', 'Tam', 'bfgsjseh'] },
    { url: 'https://challonge.com/i1aaik4h', name: '$1000 Tournament 1 (NA)', date: '01-04-25', sponsors: ['bfgsjseh', 'Tam'] },
    { url: 'https://challonge.com/rd2mauo5', name: '$200 Tournament 1 (NA)', date: '01-25-25', sponsors: ['tkyogore'] },
    { url: 'https://challonge.com/27cy8guk', name: '$100 Tournament 1 (NA/EU)', date: '03-01-25', sponsors: ['glenfs'] },
    { url: 'https://challonge.com/3ivorvz0', name: '$500 Tournament 2 (EU)', date: '03-29-25', sponsors: ['glenfs', 'Axl'] },
    { url: 'https://challonge.com/qihdc18v', name: '170K KR 4v4 TIER 2 TOURNAMENT', date: '05-03-25', sponsors: ['Infwi'] },
    { url: 'https://challonge.com/GLDN2v2400K', name: 'GLDN 2v2 400k KR Tournament', date: '06-14-25', sponsors: ['GLDN Organization'] },
    { url: 'https://challonge.com/3ivorvz0', name: '$500 Tournament 5 (NA)', date: '06-21-25', sponsors: ['glenfs', 'Voller', 'Tam', 'Anonymous 1'] },
    { url: 'https://challonge.com/1v1500KTournament', name: 'Private 1v1 500k KR Tournament', date: '07-10-25' },
    { url: 'https://challonge.com/100_academy_flash', name: '$100 Tournament 1 (ACAD)', date: '08-02-25', sponsors: ['Anonymous 1', 'Beefguy', 'RT3126'] },
    { url: 'https://challonge.com/kcs700', name: '$700 Tournament 1 (KCS)', date: '08-16-25', sponsors: ['Anonymous 1', 'Lvpez', 'Isilac'] },
    { url: '#', name: '$500 Tournament 3 (EU)', date: '09-20-25', sponsors: ['NelVerse', 'glenfs', 'RT3126'] },
];

const OLDER_TOURNAMENTS: Tournament[] = [
    { url: 'https://challonge.com/KrunkerEsportsFeb4v4', name: 'Krunker Esports $500 February 4v4', date: '02-04-23', sponsors: ['FRVR'] },
    { url: 'https://challonge.com/nack2v2', name: 'NACK 2v2 March Tournament ($200)', date: '03-11-23', sponsors: ['FRVR'] },
    { url: 'https://challonge.com/1jrvwwbj', name: 'Krunker Esports $250 January Tournament', date: '01-07-23', sponsors: ['FRVR'] },
    { url: 'https://challonge.com/8541d21y', name: 'Krunker Esports Season 3 $1000 APAC Major', date: '04-08-23', sponsors: ['FRVR'] },
    { url: 'https://challonge.com/900April', name: 'Krunker Esports $900 April Major', date: '04-15-23', sponsors: ['FRVR'] },
    { url: 'https://challonge.com/EU_850_4V4', name: 'Krunker EU $850 4V4', date: '04-29-23', sponsors: ['FRVR'] },
    { url: 'https://challonge.com/u1agsf99', name: 'NACK $400 4v4 Tournament', date: '12-02-23', sponsors: ['FRVR'] },
];

const allTournamentsData = [...TOURNAMENTS, ...OLDER_TOURNAMENTS];

// oldest tournies first
allTournamentsData.sort((a, b) => {
    try {
        const partsA = a.date.split('-');
        const dateA = new Date(parseInt(`20${partsA[2]}`), parseInt(partsA[0]) - 1, parseInt(partsA[1]));
        const partsB = b.date.split('-');
        const dateB = new Date(parseInt(`20${partsB[2]}`), parseInt(partsB[0]) - 1, parseInt(partsB[1]));
        return dateA.getTime() - dateB.getTime();
    } catch (e) {
        return 0;
    }
});

export const ALL_TOURNAMENTS: Tournament[] = allTournamentsData;