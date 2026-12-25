import {
  COUNTRIES,
  CURRICULUM,
  DIRECTORS,
  GENRES,
  HISTORY_CHAPTERS,
  INDUSTRY_LESSONS,
  LANGUAGE_LESSONS,
  MOVEMENTS,
  WORKS,
} from '../data';

export type SearchCategory =
  | 'film'
  | 'tv'
  | 'director'
  | 'movement'
  | 'genre'
  | 'country'
  | 'language'
  | 'chapter'
  | 'course'
  | 'industry';

export interface SearchHit {
  id: string;
  category: SearchCategory;
  categoryLabel: string;
  title: string;
  subtitle: string;
  meta: string;
  route: string;
  score: number;
}

export interface GroupedSearchResults {
  category: SearchCategory;
  label: string;
  hits: SearchHit[];
}

interface IndexDoc {
  id: string;
  category: SearchCategory;
  categoryLabel: string;
  title: string;
  subtitle: string;
  meta: string;
  route: string;
  primaryText: string;
  secondaryText: string;
}

const CATEGORY_ORDER: { key: SearchCategory; label: string }[] = [
  { key: 'film', label: '电影作品' },
  { key: 'tv', label: '电视剧作品' },
  { key: 'director', label: '导演档案' },
  { key: 'course', label: '系统课程' },
  { key: 'chapter', label: '电影史章节' },
  { key: 'language', label: '电影术语与语言' },
  { key: 'movement', label: '电影运动与流派' },
  { key: 'genre', label: '电影类型' },
  { key: 'country', label: '国别电影史' },
  { key: 'industry', label: '当代影视工业' },
];

let cachedDocs: IndexDoc[] | null = null;

function norm(s: string): string {
  return s.toLowerCase().replace(/[\s·\-_:：,，.。'"’“”《》()（）/]+/g, '');
}

function buildIndex(): IndexDoc[] {
  if (cachedDocs) return cachedDocs;
  const docs: IndexDoc[] = [];

  WORKS.forEach((w) => {
    const isTv = w.mediaType === 'tv';
    const decade = `${Math.floor(w.year / 10) * 10}s`;
    const primary = [w.titleZh, w.titleOriginal, w.titleEn, ...w.aliases].join(' ');
    const secondary = [
      String(w.year),
      decade,
      w.countryLabel,
      ...w.directorNames,
      ...w.writers,
      w.synopsis,
      w.historicalStatus,
    ].join(' ');
    docs.push({
      id: w.id,
      category: isTv ? 'tv' : 'film',
      categoryLabel: isTv ? '电视剧作品' : '电影作品',
      title: w.titleZh,
      subtitle: `${w.titleOriginal}${w.titleEn !== w.titleOriginal ? ` · ${w.titleEn}` : ''}`,
      meta: `${w.year} · ${w.countryLabel} · ${w.directorNames.join(' / ')}`,
      route: `/works/${w.id}`,
      primaryText: `${primary.toLowerCase()} ${norm(primary)}`,
      secondaryText: `${secondary.toLowerCase()} ${norm(secondary)}`,
    });
  });

  DIRECTORS.forEach((d) => {
    const primary = [d.nameZh, d.nameOriginal, d.nameEn, ...d.aliases].join(' ');
    const secondary = [
      d.regionLabel,
      ...d.activeDecades,
      ...d.creativeTraits,
      d.bio,
      d.artisticStyle,
    ].join(' ');
    docs.push({
      id: d.id,
      category: 'director',
      categoryLabel: '导演档案',
      title: d.nameZh,
      subtitle: `${d.nameOriginal}${d.nameEn !== d.nameOriginal ? ` · ${d.nameEn}` : ''}`,
      meta: `${d.regionLabel} · ${d.birthYear}${d.deathYear ? `–${d.deathYear}` : '–'}`,
      route: `/directors/${d.id}`,
      primaryText: `${primary.toLowerCase()} ${norm(primary)}`,
      secondaryText: `${secondary.toLowerCase()} ${norm(secondary)}`,
    });
  });

  HISTORY_CHAPTERS.forEach((c) => {
    const primary = `${c.title} ${c.englishTitle} ${c.era}`;
    const secondary = [c.summary, c.historicalBackground, ...c.techInnovations, ...c.artisticFeatures].join(' ');
    docs.push({
      id: c.id,
      category: 'chapter',
      categoryLabel: '电影史章节',
      title: `第 ${String(c.order).padStart(2, '0')} 章 · ${c.title}`,
      subtitle: c.englishTitle,
      meta: c.era,
      route: `/history/${c.id}`,
      primaryText: `${primary.toLowerCase()} ${norm(primary)}`,
      secondaryText: `${secondary.toLowerCase()} ${norm(secondary)}`,
    });
  });

  MOVEMENTS.forEach((m) => {
    const primary = `${m.nameZh} ${m.nameOriginal} ${m.nameEn}`;
    const secondary = [m.era, m.regionLabel, m.corePhilosophy, m.socialBackground, ...m.artisticTechniques].join(' ');
    docs.push({
      id: m.id,
      category: 'movement',
      categoryLabel: '电影运动与流派',
      title: m.nameZh,
      subtitle: `${m.nameOriginal} · ${m.nameEn}`,
      meta: `${m.era} · ${m.regionLabel}`,
      route: `/movements/${m.id}`,
      primaryText: `${primary.toLowerCase()} ${norm(primary)}`,
      secondaryText: `${secondary.toLowerCase()} ${norm(secondary)}`,
    });
  });

  GENRES.forEach((g) => {
    const primary = [g.nameZh, g.nameEn, ...g.aliases, ...g.subgenres].join(' ');
    const secondary = [g.definition, g.origin, g.distinctions].join(' ');
    docs.push({
      id: g.id,
      category: 'genre',
      categoryLabel: '电影类型',
      title: g.nameZh,
      subtitle: g.nameEn,
      meta: g.subgenres.slice(0, 3).join(' · '),
      route: `/genres/${g.id}`,
      primaryText: `${primary.toLowerCase()} ${norm(primary)}`,
      secondaryText: `${secondary.toLowerCase()} ${norm(secondary)}`,
    });
  });

  COUNTRIES.forEach((c) => {
    const primary = `${c.nameZh} ${c.nameEn}`;
    const secondary = [c.arrivalAndBirth, c.developmentOverview, c.industrySystem].join(' ');
    docs.push({
      id: c.id,
      category: 'country',
      categoryLabel: '国别电影史',
      title: `${c.nameZh}电影史`,
      subtitle: c.nameEn,
      meta: `${c.keyPeriods.length} 个核心历史时期`,
      route: `/countries/${c.id}`,
      primaryText: `${primary.toLowerCase()} ${norm(primary)}`,
      secondaryText: `${secondary.toLowerCase()} ${norm(secondary)}`,
    });
  });

  LANGUAGE_LESSONS.forEach((l) => {
    const primary = `${l.titleZh} ${l.termEn} ${l.categoryLabel}`;
    const secondary = [l.plainExplanation, ...l.keyPoints, l.summary].join(' ');
    docs.push({
      id: l.id,
      category: 'language',
      categoryLabel: '电影术语与语言',
      title: l.titleZh,
      subtitle: l.termEn,
      meta: l.categoryLabel,
      route: `/language/${l.id}`,
      primaryText: `${primary.toLowerCase()} ${norm(primary)}`,
      secondaryText: `${secondary.toLowerCase()} ${norm(secondary)}`,
    });
  });

  CURRICULUM.forEach((c) => {
    const primary = `${c.title} ${c.subtitle} ${c.tierLabel} ${c.coreConcepts.map((k) => `${k.term} ${k.termEn}`).join(' ')}`;
    const secondary = [c.summary, ...c.objectives, ...c.plainExplanation].join(' ');
    docs.push({
      id: c.id,
      category: 'course',
      categoryLabel: '系统课程',
      title: c.title,
      subtitle: c.subtitle,
      meta: `${c.tierLabel} · 约 ${c.durationMinutes} 分钟`,
      route: `/courses/${c.id}`,
      primaryText: `${primary.toLowerCase()} ${norm(primary)}`,
      secondaryText: `${secondary.toLowerCase()} ${norm(secondary)}`,
    });
  });

  INDUSTRY_LESSONS.forEach((i) => {
    const primary = `${i.titleZh} ${i.titleEn} ${i.groupLabel}`;
    const secondary = [i.summary, ...i.coreMechanisms, i.contemporaryTrends].join(' ');
    docs.push({
      id: i.id,
      category: 'industry',
      categoryLabel: '当代影视工业',
      title: i.titleZh,
      subtitle: i.titleEn,
      meta: `${i.groupLabel} · 整理于 ${i.compiledDate}`,
      route: `/industry/${i.id}`,
      primaryText: `${primary.toLowerCase()} ${norm(primary)}`,
      secondaryText: `${secondary.toLowerCase()} ${norm(secondary)}`,
    });
  });

  cachedDocs = docs;
  return docs;
}

export function searchAcademy(query: string): GroupedSearchResults[] {
  const raw = query.trim().toLowerCase();
  if (!raw) return [];
  const tokens = raw.split(/\s+/).filter(Boolean);
  const normRaw = norm(raw);
  const docs = buildIndex();

  const hitMap = new Map<SearchCategory, SearchHit[]>();

  for (const doc of docs) {
    let score = 0;
    let allMatched = true;
    for (const tk of tokens) {
      const ntk = norm(tk);
      const inPrimary = doc.primaryText.includes(tk) || (ntk.length > 0 && doc.primaryText.includes(ntk));
      const inSecondary = doc.secondaryText.includes(tk) || (ntk.length > 0 && doc.secondaryText.includes(ntk));
      if (!inPrimary && !inSecondary) {
        allMatched = false;
        break;
      }
      if (inPrimary) score += 10;
      else if (inSecondary) score += 3;
    }
    if (!allMatched) continue;
    if (norm(doc.title) === normRaw) score += 25;
    else if (norm(doc.title).startsWith(normRaw)) score += 12;

    const list = hitMap.get(doc.category) ?? [];
    list.push({
      id: doc.id,
      category: doc.category,
      categoryLabel: doc.categoryLabel,
      title: doc.title,
      subtitle: doc.subtitle,
      meta: doc.meta,
      route: doc.route,
      score,
    });
    hitMap.set(doc.category, list);
  }

  return CATEGORY_ORDER.map(({ key, label }) => {
    const hits = (hitMap.get(key) ?? []).sort((a, b) => b.score - a.score);
    return { category: key, label, hits };
  }).filter((g) => g.hits.length > 0);
}
