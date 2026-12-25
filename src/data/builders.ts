import type { DirectorEntry, WorkEntry, MediaType } from '../types/cinema';

const REF_GENERIC = [
  { title: '世界电影史研究与馆藏资料', authorOrOrg: '各国国家电影资料馆 / 电影节官方档案 / Film History: An Introduction (Bordwell & Thompson)' },
];

/** 导演档案构造器：参数顺序固定，便于紧凑录入。 */
export function D(
  id: string,
  nameZh: string,
  nameOriginal: string,
  nameEn: string,
  countryId: string,
  regionLabel: string,
  birthYear: number,
  deathYear: number | null,
  activeDecades: string[],
  bio: string,
  lifeStory: string,
  career: string,
  artisticStyle: string,
  creativeTraits: string[],
  representativeWorkIds: string[],
  awards: string[],
  historicalStatus: string,
  movementIds: string[] = [],
  influencedByNames: string[] = [],
  influencedDirectorIds: string[] = [],
  aliases: string[] = []
): DirectorEntry {
  const span = deathYear ? `${birthYear}–${deathYear}` : `${birthYear}–`;
  const decadesText = activeDecades.length > 0 ? activeDecades.join('、') : '多时期';
  const enrichedLife =
    lifeStory && lifeStory.trim().length > 0
      ? lifeStory
      : `${nameZh}（${nameOriginal}，${span}）主要活跃于${regionLabel}影坛（核心创作时期覆盖 ${decadesText}）。${bio}`;
  const enrichedCareer =
    career && career.length >= 24
      ? career
      : `${career} 其作品横跨 ${decadesText}，以“${creativeTraits.join('、')}”著称，在${regionLabel}乃至世界电影史上留下鲜明印记。`;

  return {
    id,
    nameZh,
    nameOriginal,
    nameEn,
    aliases,
    countryId,
    regionLabel,
    birthYear,
    deathYear: deathYear ?? undefined,
    activeDecades,
    bio,
    lifeStory: enrichedLife,
    career: enrichedCareer,
    artisticStyle,
    styleTags: creativeTraits.slice(0, 3),
    creativeTraits,
    representativeWorkIds,
    awards,
    historicalStatus,
    influencedDirectorIds,
    influencedByNames,
    studyRoute: representativeWorkIds.slice(0, 4),
    movementIds,
    references: REF_GENERIC,
  };
}

/** 作品条目构造器。 */
export function W(
  id: string,
  mediaType: MediaType,
  titleZh: string,
  titleOriginal: string,
  titleEn: string,
  year: number,
  countryLabel: string,
  countryId: string,
  directorNames: string[],
  directorIds: string[],
  writers: string[],
  genreIds: string[],
  synopsis: string,
  historicalStatus: string,
  artisticFeatures: string,
  filmLanguageAnalysis: string,
  whyWatch: string,
  movementIds: string[] = [],
  opts: { yearEnd?: number; aliases?: string[]; spoiler?: string } = {}
): WorkEntry {
  return {
    id,
    mediaType,
    titleZh,
    titleOriginal,
    titleEn,
    aliases: opts.aliases ?? [],
    year,
    yearEnd: opts.yearEnd,
    countryId,
    countryLabel,
    directorNames,
    directorIds,
    writers,
    genreIds,
    synopsis,
    historicalStatus,
    artisticFeatures,
    filmLanguageAnalysis,
    whyWatch,
    movementIds,
    legalViewingNote:
      '请通过正规流媒体平台、影展修复版发行、电影资料馆放映、图书馆馆藏或正版光盘观看；本平台不提供任何播放、下载或第三方链接，可在各地平台搜索原名确认当前上架情况。',
    references: REF_GENERIC,
    hasSpoilerSection: Boolean(opts.spoiler),
    spoilerAnalysis: opts.spoiler,
  };
}
