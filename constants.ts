import { SearchCategory } from './types';

export const CATEGORIES: SearchCategory[] = [
  {
    id: 'useless',
    label: 'The Useless Web',
    prompt: 'Search for a "useless web" style website. Find a specific single-serving site that serves no practical purpose but is interactive, funny, or weird (like pointerpointer or heyyeyaaeyaaaeyaeyaa).'
  },
  {
    id: 'net-art',
    label: 'Net Art & Brutalism',
    prompt: 'Search for "Net Art" projects or brutalist websites. Find a specific abstract, avant-garde, or visually experimental website that functions as digital art.'
  },
  {
    id: 'personal',
    label: 'Personal Corners',
    prompt: 'Search for personal hobby websites or digital gardens. Find a specific personal site about a niche obsession (e.g., a collection of old toasters, model trains, elevator photography, or bad postcards).'
  },
  {
    id: 'educational',
    label: 'Obscure Knowledge',
    prompt: 'Search for hyper-specific educational databases or museums. Find a website dedicated to a very narrow topic (e.g., cloud classification, identification of knots, brick collecting, or typewriters).'
  },
  {
    id: 'paranormal',
    label: 'High Strangeness',
    prompt: 'Search for websites about safe-for-work paranormal mysteries or cryptozoology. Find a specific site dedicated to unexplained phenomena, number stations, or unsolved codes.'
  },
  {
    id: 'tools',
    label: 'Odd Tools',
    prompt: 'Search for "weird online tools" or "useless generators". Find a specific utility website that does something strange (e.g., a text glitcher, a silence generator, or a confusing calculator).'
  }
];

export const LOADING_MESSAGES = [
  "Scanning low-frequency bandwidths...",
  "Ping-ing forgotten servers...",
  "Decrypting virtual archeology...",
  "Navigating the static...",
  "Filtering out the mainstream...",
  "Indexing the abyss...",
  "Consulting the digital oracles...",
  "Bypassing algorithmic filters...",
  "Establishing handshake with the unknown..."
];