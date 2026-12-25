export type MediaType = 'film' | 'tv';

export type GenreCategory =
  | 'narrative'
  | 'aesthetic_mode'
  | 'production_context'
  | 'medium_form';

export type CourseTier = 'foundation' | 'beginner' | 'intermediate' | 'advanced';

export type FilmLanguageCategory =
  | 'cinematography'
  | 'editing'
  | 'visual'
  | 'sound'
  | 'narrative';

export type EntityType =
  | 'work'
  | 'director'
  | 'chapter'
  | 'movement'
  | 'genre'
  | 'country'
  | 'language'
  | 'industry'
  | 'course';

export type WatchStatus = 'watched' | 'watchlist' | 'watching';

export interface ReferenceItem {
  title: string;
  authorOrOrg: string;
  note?: string;
}

export interface HistoryChapter {
  id: string;
  order: number;
  era: string;
  yearStart: number;
  yearEnd: number;
  title: string;
  englishTitle: string;
  summary: string;
  historicalBackground: string;
  keyEvents: { year: string; title: string; detail: string }[];
  techInnovations: string[];
  artisticFeatures: string[];
  directorIds: string[];
  workIds: string[];
  historicalImpact: string;
  beginnerGuide: string;
  furtherReading: string[];
  references: ReferenceItem[];
}

export interface GenreEntry {
  id: string;
  nameZh: string;
  nameEn: string;
  aliases: string[];
  category: GenreCategory;
  categoryNote: string;
  definition: string;
  origin: string;
  formationProcess: string;
  historicalStages: { stage: string; detail: string }[];
  narrativeFeatures: string[];
  commonCharacters: string[];
  cinematicLanguage: string[];
  directorIds: string[];
  pioneeringWorkIds: string[];
  classicWorkIds: string[];
  contemporaryEvolution: string;
  distinctions: string;
  subgenres: string[];
  viewingOrder: { workId: string; reason: string }[];
  references: ReferenceItem[];
}

export interface MovementRelation {
  targetId: string;
  type: 'influenced_by' | 'influenced' | 'parallel';
  note: string;
}

export interface MovementEntry {
  id: string;
  nameZh: string;
  nameOriginal: string;
  nameEn: string;
  era: string;
  yearStart: number;
  yearEnd: number;
  countryIds: string[];
  regionLabel: string;
  socialBackground: string;
  corePhilosophy: string;
  directorIds: string[];
  artisticTechniques: string[];
  workIds: string[];
  historicalImpact: string;
  relations: MovementRelation[];
  graphPos: { x: number; y: number };
  references: ReferenceItem[];
}

export interface DirectorEntry {
  id: string;
  nameZh: string;
  nameOriginal: string;
  nameEn: string;
  aliases: string[];
  countryId: string;
  regionLabel: string;
  birthYear: number;
  deathYear?: number;
  activeDecades: string[];
  bio: string;
  lifeStory: string;
  career: string;
  artisticStyle: string;
  styleTags: string[];
  creativeTraits: string[];
  representativeWorkIds: string[];
  awards: string[];
  historicalStatus: string;
  influencedDirectorIds: string[];
  influencedByNames: string[];
  studyRoute: string[];
  movementIds: string[];
  references: ReferenceItem[];
}

export interface CountryHistoryEntry {
  id: string;
  nameZh: string;
  nameEn: string;
  regionGroup: 'americas' | 'europe' | 'east_asia' | 'south_west_asia';
  mapPos: { x: number; y: number };
  arrivalAndBirth: string;
  developmentOverview: string;
  keyPeriods: { period: string; title: string; detail: string }[];
  industrySystem: string;
  cultureAndSociety: string;
  movementIds: string[];
  directorIds: string[];
  workIds: string[];
  internationalImpact: string;
  contemporaryScene: string;
  references: ReferenceItem[];
}

export interface WorkEntry {
  id: string;
  mediaType: MediaType;
  titleZh: string;
  titleOriginal: string;
  titleEn: string;
  aliases: string[];
  year: number;
  yearEnd?: number;
  countryId: string;
  countryLabel: string;
  directorNames: string[];
  directorIds: string[];
  writers: string[];
  genreIds: string[];
  synopsis: string;
  historicalStatus: string;
  artisticFeatures: string;
  filmLanguageAnalysis: string;
  whyWatch: string;
  movementIds: string[];
  legalViewingNote: string;
  references: ReferenceItem[];
  hasSpoilerSection: boolean;
  spoilerAnalysis?: string;
}

export interface FilmLanguageLesson {
  id: string;
  category: FilmLanguageCategory;
  categoryLabel: string;
  titleZh: string;
  termEn: string;
  diagramType: string;
  plainExplanation: string;
  keyPoints: string[];
  examples: { workId: string; workTitle: string; analysis: string }[];
  howToAppreciate: string;
  summary: string;
  references: ReferenceItem[];
}

export interface IndustryLesson {
  id: string;
  order: number;
  group: 'system' | 'market' | 'festivals' | 'digital_future';
  groupLabel: string;
  titleZh: string;
  titleEn: string;
  compiledDate: string;
  summary: string;
  coreMechanisms: string[];
  historicalContext: string;
  contemporaryTrends: string;
  caseNotes: string;
  beginnerTakeaway: string;
  references: ReferenceItem[];
}

export interface CurriculumLesson {
  id: string;
  tier: CourseTier;
  tierLabel: string;
  order: number;
  durationMinutes: number;
  title: string;
  subtitle: string;
  dimension: 'history' | 'region' | 'art' | 'synthesis';
  objectives: string[];
  coreConcepts: { term: string; termEn: string; brief: string }[];
  plainExplanation: string[];
  historicalContext: string;
  classicCases: { workId: string; title: string; focus: string }[];
  relatedDirectorIds: string[];
  relatedWorkIds: string[];
  relatedLinks: { label: string; to: string }[];
  summary: string;
  nextLessonId?: string;
  references: ReferenceItem[];
}

export interface KoreanCreatorProfile {
  id: string;
  nameZh: string;
  nameOriginal: string;
  nameEn: string;
  role: 'film_director' | 'tv_writer' | 'tv_director';
  roleLabel: string;
  directorId?: string;
  bio: string;
  signatureTraits: string[];
  notableWorks: string[];
}

export interface KoreanShowcaseAnalysis {
  workId: string;
  mediaType: MediaType;
  creationBackground: string;
  artisticTraits: string;
  narrativeStructure: string;
  characterStudy: string;
  culturalContext: string;
  historicalImpact: string;
  spoilerDeepDive: string;
}

export interface DailyCinemaFact {
  id: string;
  tag: string;
  title: string;
  body: string;
  linkTo: string;
  linkLabel: string;
}

// Local User Data Models (IndexedDB)
export interface WatchRecord {
  workId: string;
  status: WatchStatus;
  rating?: number;
  watchedDate?: string;
  review?: string;
  updatedAt: string;
}

export interface FavoriteRecord {
  key: string; // `${entityType}:${entityId}`
  entityType: EntityType;
  entityId: string;
  title: string;
  route: string;
  createdAt: string;
}

export interface StudyNote {
  id: string;
  entityType: EntityType;
  entityId: string;
  entityTitle: string;
  route: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProgressRecord {
  key: string; // `${entityType}:${entityId}`
  entityType: 'chapter' | 'course' | 'language' | 'industry';
  entityId: string;
  completed: boolean;
  completedAt?: string;
  lastOpenedAt: string;
}

export interface LastStudySession {
  route: string;
  title: string;
  subtitle: string;
  entityType: EntityType;
  entityId: string;
  updatedAt: string;
}

export interface AcademyExportBundle {
  schemaVersion: 1;
  appName: 'Cinema Academy｜世界电影史';
  exportedAt: string;
  watchRecords: WatchRecord[];
  favorites: FavoriteRecord[];
  notes: StudyNote[];
  progress: ProgressRecord[];
  lastSession: LastStudySession | null;
}
