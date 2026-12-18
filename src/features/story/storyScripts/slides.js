// src/features/story/storyScripts/slides.js
// 3 Sections (A, B, C) aligned directly with Simulation Stations A, B, and C.
import storyA from '../../../assets/story/2.png';
import storyB from '../../../assets/story/3.png';
import storyC from '../../../assets/story/story_c.jpg';

export const STORY_SECTIONS = [
  {
    panel: 1,
    section: 'A',
    title: 'Section A: Place Value Vault (45,236)',
    text: "Maya's class is raising coins for a new school playground and has collected 45,236 coins so far! Every digit lives in its own special place — Ten Thousands (40,000), Thousands (5,000), Hundreds (200), Tens (30), and Ones (6). Moving a digit to another place changes what it is worth!",
    highlight: '🏠 Value = Digit × Place! (Lab A: Build totals in the Coin Vault)',
    character: 'Maya',
    characterEmoji: '👧',
    image: storyA,
    imageAlt: 'Maya pointing to the five place value towers for 45,236',
    imageEmoji: '🏠',
    bubble: 'The 4 is in Ten Thousands (40,000), while the 5 is in Thousands (5,000)!',
    narrationIdx: 0,
  },
  {
    panel: 2,
    section: 'B',
    title: 'Section B: The Weekly Pattern Secret',
    text: 'Every Friday, the class counts their savings along the milestone road: 45,236 → 47,236 → 49,236 → 51,236. Zara spots the secret rule: each week grows by +2,000! Knowing the Common Difference (First Term + Common Difference = Next Term) lets us predict future weeks without counting one by one.',
    highlight: '🔁 Find the jump between two terms to discover the rule! (Lab B: Route Tracker)',
    character: 'Zara',
    characterEmoji: '🧑‍🦱',
    image: storyB,
    imageAlt: 'Maya and Zara following the +2,000 number pattern from 45,236 to 51,236',
    imageEmoji: '🔁',
    bubble: '45,236 + 2,000 = 47,236! Every jump uses the exact same rule!',
    narrationIdx: 1,
  },
  {
    panel: 3,
    section: 'C',
    title: 'Section C: Carnival Countdown to 1,00,000',
    text: 'At the Grand School Carnival, Maya, Zara, and Chirpy compare ticket counts across the Popcorn Stand, Ring Toss, and Book Fair (always comparing from the highest place value on the left!), round big totals to the nearest 1,000 to order prizes, and count by 1,000s all the way to 1,00,000 (One Lakh)!',
    highlight: '🎡 Compare, Round & Reach 1,00,000! (Lab C: Carnival Ticket Planner)',
    character: 'Chirpy',
    characterEmoji: '🐣',
    image: storyC,
    imageAlt: 'Maya, Zara, and Chirpy celebrating 1,00,000 at the School Carnival',
    imageEmoji: '🎡',
    bubble: 'Compare from the left, round to estimate, and race all the way to 1,00,000!',
    narrationIdx: 2,
  },
];
