import type { Series, Episode } from '../types';

const ZRX_CDN = 'https://zr.ncs.sixtostart.com/press/_public/_asset';

export const series: Series[] = [
  {
    id: 'hulk',
    title: 'The Incredible Hulk',
    subtitle: 'Hulkville',
    description:
      'Caught in the heart of a gamma bomb explosion, Dr. Bruce Banner now finds himself transformed into a powerful, dark, and distorted reflection of himself.',
    author: 'Matt Wieteska',
    imageUrl: `${ZRX_CDN}/c97a9ea767442cd71715a63d4e1faec29aae5b93-w_428_2x.png`,
    accentColor: '#4CAF50',
  },
];

export const episodes: Episode[] = [
  {
    id: 'hulk-01',
    number: '1',
    title: 'You and Me',
    description:
      "A relaxing run becomes a race for your life. A monster is on the loose, and the safety of the town is in your hands!",
    seriesId: 'hulk',
    youtubeVideoId: 'qj3a8a6vT5o',
    imageUrl: `${ZRX_CDN}/c97a9ea767442cd71715a63d4e1faec29aae5b93-w_428_2x.png`,
    durationSeconds: 886,
    collectible: {
      name: "Bruce's Dictaphone and Tape",
      description:
        "Bruce's personal recording device, filled with notes about his condition and research.",
      imageUrl: `${ZRX_CDN}/b44496a9b73590f836de0d64ca3588b87ded62a6-w2000.jpg`,
    },
  },
  {
    id: 'hulk-02',
    number: '2',
    title: 'Paloma',
    description:
      "A clinic visit should be straightforward, but you aren't first to arrive, and town is already under scrutiny.",
    seriesId: 'hulk',
    youtubeVideoId: 'Cx8NgiHX98Q',
    imageUrl: `${ZRX_CDN}/fd4314b0f4f8ed98bba3d2a265ec5f36cd6ea412-w_428_2x.png`,
    durationSeconds: 991,
  },
  {
    id: 'hulk-03',
    number: '3',
    title: 'Roots and Wells',
    description:
      'With radiation poisoning cases nearby, you and Bruce investigate around the Witch tree. But are you really alone?',
    seriesId: 'hulk',
    youtubeVideoId: 'zj42xAVWImM',
    imageUrl: `${ZRX_CDN}/5d44030d1f0169bc65e5e2e1f74abed9030b865d-w_428_2x.png`,
    durationSeconds: 960,
  },
  {
    id: 'hulk-04',
    number: '4',
    title: 'Red Sector',
    description:
      "You need data from one place with resources required. A shame it's under heavy military guard.",
    seriesId: 'hulk',
    youtubeVideoId: 'fWmhXQU-lwE',
    imageUrl: `${ZRX_CDN}/c4a64f3f8a3590b2442b8ebb45e67c9e58ff6eca-w_428_2x.png`,
    durationSeconds: 760,
    collectible: {
      name: 'Base lab test results',
      description:
        "The readings that Bruce got at the lab are highly technical, but even then, it's not difficult to tell that the results are bad news.",
      imageUrl: `${ZRX_CDN}/c7cdb241a8ebde0ad3e4ba8d084a0a49e6228c7b-w2000.jpg`,
    },
  },
  {
    id: 'hulk-05',
    number: '5',
    title: 'Do The Work',
    description:
      'A medication delivery to Paloma exposes strange behavior. Could there be more going on?',
    seriesId: 'hulk',
    youtubeVideoId: 'lrfUHBUHXYk',
    imageUrl: `${ZRX_CDN}/ec6249de8d311c00530cf94d4ebccfe5c6d70b2b-w_428_2x.png`,
    durationSeconds: 526,
  },
  {
    id: 'hulk-06',
    number: '6',
    title: 'Decision Time',
    description:
      "With General Ross inbound, you're short on time to get Emil to safety before covers blow!",
    seriesId: 'hulk',
    youtubeVideoId: 'gBsGD0Nd7lE',
    imageUrl: `${ZRX_CDN}/4b189d345787ddc12ab224c4005ad37b3628acb1-w_428_2x.png`,
    durationSeconds: 840,
    collectible: {
      name: 'Gamma tracking device',
      description:
        "Created by Bruce to track down Gamma radiation, it might have worked a little too well when it led General Ross to Emil. Now the military has it, so you'll need to be even more careful!",
      imageUrl: `${ZRX_CDN}/2f9d55700d1746c68f568cadf617871bf0b93e6c-w2000.jpg`,
    },
  },
  {
    id: 'hulk-07',
    number: '7',
    title: 'Acceleration',
    description:
      'With more eyes on you than ever, you need to conduct your own research. It could mean life or death.',
    seriesId: 'hulk',
    youtubeVideoId: '17SywECWx7U',
    imageUrl: `${ZRX_CDN}/1cee7d37d34a23ec6a139fef8ed44f50bf31fb30-w_428_2x.png`,
    durationSeconds: 800,
    collectible: {
      name: 'Smashed alarm',
      description:
        "You generally expect a personal alarm to help keep you safe, but apparently that doesn't apply when Hulk is around!",
      imageUrl: `${ZRX_CDN}/ea4638d6c68eb0fbe4f3c94d35bd97cf5c1382f0-w2000.jpg`,
    },
  },
  {
    id: 'hulk-08',
    number: '8',
    title: 'PMR',
    description:
      "With Gamma poisoning progressing, you're short on time, especially if your story goes public.",
    seriesId: 'hulk',
    youtubeVideoId: 'Dhy5ugYLZ1k',
    imageUrl: `${ZRX_CDN}/38bf407710a709ce637a90372576b8cb4fc7f710-w_428_2x.png`,
    durationSeconds: 620,
    collectible: {
      name: 'Radio station keys',
      description:
        'So many keys. So little time. Someone should really label these better.',
      imageUrl: `${ZRX_CDN}/f4c2b0f17eaed48129f42c567ef195136c56e5d7-w2000.jpg`,
    },
  },
  {
    id: 'hulk-09',
    number: '9',
    title: 'Into The Streets',
    description:
      "Rick's broadcast hasn't gone unnoticed and you have much more to deal with than poisoning.",
    seriesId: 'hulk',
    youtubeVideoId: 'L0GpV_JV6H4',
    imageUrl: `${ZRX_CDN}/eab9df9a939c5b166ac150aa2055e7c747f783db-w_428_2x.png`,
    durationSeconds: 400,
    collectible: {
      name: 'Protest sign',
      description: 'POISONED WATER / THE TOXIC TRUTH OF LOS DIABLOS',
      imageUrl: `${ZRX_CDN}/bc23830e2309f1c42a00aa0ed6ea7b75d6b59e3e-w2000.jpg`,
    },
  },
  {
    id: 'hulk-10a',
    number: '10A',
    title: 'Out of Time Part 1',
    description:
      'With Bruce missing and military moving in, time is running out. Can you head danger off?',
    seriesId: 'hulk',
    youtubeVideoId: 'ybztwxiWEVc',
    imageUrl: `${ZRX_CDN}/8b6505441d2fc3a526ca4ef9eaed8b0042fae339-w_428_2x.png`,
    durationSeconds: 608,
    collectible: {
      name: 'Radio',
      description:
        "You've got a long run ahead of you, and keeping in touch with Betty and Doctor Fisher is going to be vital. Keep hold of this. It might save your life.",
      imageUrl: `${ZRX_CDN}/b3f0e295440cc52de12af0960e68a66594e470ee-w2000.jpg`,
    },
  },
  {
    id: 'hulk-10b',
    number: '10B',
    title: 'Out of Time Part 2',
    description:
      "With Hulk on loose and Betty in danger, your work isn't over! Can you head off coming storm?",
    seriesId: 'hulk',
    youtubeVideoId: 'DaaIJ_Yh4TE',
    imageUrl: `${ZRX_CDN}/8b6505441d2fc3a526ca4ef9eaed8b0042fae339-w_428_2x.png`,
    durationSeconds: 697,
  },
  {
    id: 'hulk-radio',
    number: 'R',
    title: 'Hulkville Radio',
    description: 'Bonus radio broadcast from Hulkville.',
    seriesId: 'hulk',
    youtubeVideoId: 'D9Fe75b2-XE',
    imageUrl: `${ZRX_CDN}/c97a9ea767442cd71715a63d4e1faec29aae5b93-w_428_2x.png`,
    durationSeconds: 1651,
  },
  {
    id: 'hulk-5k',
    number: '5K',
    title: 'Out of Time Race 5K',
    description:
      'Virtual race format with distance milestones woven into the plot and a global leaderboard.',
    seriesId: 'hulk',
    youtubeVideoId: 'KU51ogZR04A',
    imageUrl: `${ZRX_CDN}/8b6505441d2fc3a526ca4ef9eaed8b0042fae339-w_428_2x.png`,
    durationSeconds: 1336,
  },
  {
    id: 'hulk-10k',
    number: '10K',
    title: 'Out of Time Race 10K',
    description:
      'Virtual race format with distance milestones woven into the plot and a global leaderboard.',
    seriesId: 'hulk',
    youtubeVideoId: 'ISrs5Ahf7Nk',
    imageUrl: `${ZRX_CDN}/8b6505441d2fc3a526ca4ef9eaed8b0042fae339-w_428_2x.png`,
    durationSeconds: 1340,
  },
];

export function getSeriesById(id: string): Series | undefined {
  return series.find((s) => s.id === id);
}

export function getEpisodesBySeriesId(seriesId: string): Episode[] {
  return episodes.filter((e) => e.seriesId === seriesId);
}

export function getEpisodeById(id: string): Episode | undefined {
  return episodes.find((e) => e.id === id);
}
