import type {
  CountryHistoryEntry,
  CurriculumLesson,
  DirectorEntry,
  FilmLanguageLesson,
  GenreEntry,
  HistoryChapter,
  IndustryLesson,
  MovementEntry,
  WorkEntry,
} from '../types/cinema';
import { HISTORY_CHAPTERS } from './historyChapters';
import { MOVEMENTS } from './movements';
import { COUNTRIES } from './countries';
import { GENRES, GENRE_CATEGORY_META } from './genres';
import { DIRECTORS_AMERICAS } from './directorsAmericas';
import { DIRECTORS_EUROPE } from './directorsEurope';
import { DIRECTORS_ASIA_WORLD } from './directorsAsiaWorld';
import { WORKS_SILENT_EARLY } from './worksSilentEarly';
import { WORKS_GOLDEN_AGE } from './worksGoldenAge';
import { WORKS_MODERNIST } from './worksModernist';
import { WORKS_CONTEMPORARY } from './worksContemporary';
import { WORKS_ASIAN } from './worksAsian';
import { WORKS_ASIAN_B } from './worksAsianB';
import { WORKS_EXTRA } from './worksExtra';
import { LANGUAGE_LESSONS, LANGUAGE_CATEGORY_LABEL } from './languageLessons';
import { INDUSTRY_LESSONS, INDUSTRY_COMPILED_DATE } from './industryLessons';
import { CURRICULUM, CURRICULUM_MAP, TIER_META } from './curriculum';
import {
  KOREAN_FILM_HISTORY,
  KDRAMA_HISTORY,
  KOREAN_CREATORS,
  KOREAN_SHOWCASES,
} from './koreaFeature';
import { DAILY_CINEMA_FACTS, getTodayCinemaFact } from './dailyFacts';

export const DIRECTORS: DirectorEntry[] = [
  ...DIRECTORS_AMERICAS,
  ...DIRECTORS_EUROPE,
  ...DIRECTORS_ASIA_WORLD,
];

function dedupe(list: WorkEntry[]): WorkEntry[] {
  const map = new Map<string, WorkEntry>();
  list.forEach((w) => {
    if (!map.has(w.id)) map.set(w.id, w);
  });
  return Array.from(map.values());
}

export const WORKS: WorkEntry[] = dedupe([
  ...WORKS_SILENT_EARLY,
  ...WORKS_GOLDEN_AGE,
  ...WORKS_MODERNIST,
  ...WORKS_CONTEMPORARY,
  ...WORKS_ASIAN,
  ...WORKS_ASIAN_B,
  ...WORKS_EXTRA,
]);

export const FILMS = WORKS.filter((w) => w.mediaType === 'film');
export const TV_SERIES = WORKS.filter((w) => w.mediaType === 'tv');

export {
  HISTORY_CHAPTERS,
  MOVEMENTS,
  COUNTRIES,
  GENRES,
  GENRE_CATEGORY_META,
  LANGUAGE_LESSONS,
  LANGUAGE_CATEGORY_LABEL,
  INDUSTRY_LESSONS,
  INDUSTRY_COMPILED_DATE,
  CURRICULUM,
  CURRICULUM_MAP,
  TIER_META,
  KOREAN_FILM_HISTORY,
  KDRAMA_HISTORY,
  KOREAN_CREATORS,
  KOREAN_SHOWCASES,
  DAILY_CINEMA_FACTS,
  getTodayCinemaFact,
};

const byId = <T extends { id: string }>(list: T[]) => new Map(list.map((x) => [x.id, x]));

export const WORK_MAP = byId(WORKS);
export const DIRECTOR_MAP = byId(DIRECTORS);
export const MOVEMENT_MAP = byId(MOVEMENTS);
export const COUNTRY_MAP = byId(COUNTRIES);
export const GENRE_MAP = byId(GENRES);
export const CHAPTER_MAP: Map<string, HistoryChapter> = byId(HISTORY_CHAPTERS);
export const LANGUAGE_MAP: Map<string, FilmLanguageLesson> = byId(LANGUAGE_LESSONS);
export const INDUSTRY_MAP: Map<string, IndustryLesson> = byId(INDUSTRY_LESSONS);

export function worksByDirector(directorId: string): WorkEntry[] {
  return WORKS.filter((w) => w.directorIds.includes(directorId));
}

export function directorsByCountry(countryId: string): DirectorEntry[] {
  return DIRECTORS.filter((d) => d.countryId === countryId);
}

export function worksByCountry(countryId: string): WorkEntry[] {
  return WORKS.filter((w) => w.countryId === countryId);
}

export function worksByGenre(genreId: string): WorkEntry[] {
  return WORKS.filter((w) => w.genreIds.includes(genreId));
}

export function worksByMovement(movementId: string): WorkEntry[] {
  return WORKS.filter((w) => w.movementIds.includes(movementId));
}

export type {
  CountryHistoryEntry,
  CurriculumLesson,
  DirectorEntry,
  FilmLanguageLesson,
  GenreEntry,
  HistoryChapter,
  IndustryLesson,
  MovementEntry,
  WorkEntry,
};
