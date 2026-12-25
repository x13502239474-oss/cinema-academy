import { describe, expect, it } from 'vitest';
import {
  CHAPTER_MAP,
  COUNTRIES,
  COUNTRY_MAP,
  CURRICULUM,
  DIRECTORS,
  DIRECTOR_MAP,
  FILMS,
  GENRES,
  GENRE_MAP,
  HISTORY_CHAPTERS,
  INDUSTRY_LESSONS,
  KOREAN_SHOWCASES,
  LANGUAGE_LESSONS,
  MOVEMENTS,
  MOVEMENT_MAP,
  TV_SERIES,
  WORKS,
  WORK_MAP,
} from '../../src/data';
import { searchAcademy } from '../../src/search/searchEngine';
import { validateImportBundle } from '../../src/storage/db';

function dangling(label: string, ids: string[], map: Map<string, unknown>): string[] {
  return ids.filter((id) => !map.has(id)).map((id) => `${label}: ${id}`);
}

describe('Cinema Academy 数据与功能完整性', () => {
  it('ID 全局唯一', () => {
    const ids = WORKS.map((w) => w.id);
    expect(new Set(ids).size).toBe(ids.length);
    const dids = DIRECTORS.map((d) => d.id);
    expect(new Set(dids).size).toBe(dids.length);
  });

  it('各模块数量达标', () => {
    expect(HISTORY_CHAPTERS.length).toBe(20);
    expect(GENRES.length).toBeGreaterThanOrEqual(29);
    expect(MOVEMENTS.length).toBe(18);
    expect(COUNTRIES.length).toBeGreaterThanOrEqual(17);
    expect(DIRECTORS.length).toBeGreaterThanOrEqual(100);
    expect(WORKS.length).toBeGreaterThanOrEqual(300);
    expect(FILMS.length).toBeGreaterThan(250);
    expect(TV_SERIES.length).toBeGreaterThanOrEqual(10);
    expect(LANGUAGE_LESSONS.length).toBeGreaterThanOrEqual(30);
    expect(INDUSTRY_LESSONS.length).toBe(18);
    expect(CURRICULUM.length).toBe(24);
  });

  it('所有关联 ID 可解析', () => {
    const bad: string[] = [];
    HISTORY_CHAPTERS.forEach((c) => {
      bad.push(...dangling(`chapter ${c.id} dir`, c.directorIds, DIRECTOR_MAP));
      bad.push(...dangling(`chapter ${c.id} work`, c.workIds, WORK_MAP));
    });
    GENRES.forEach((g) => {
      bad.push(...dangling(`genre ${g.id} dir`, g.directorIds, DIRECTOR_MAP));
      bad.push(...dangling(`genre ${g.id} work`, [...g.pioneeringWorkIds, ...g.classicWorkIds, ...g.viewingOrder.map((v) => v.workId)], WORK_MAP));
    });
    MOVEMENTS.forEach((m) => {
      bad.push(...dangling(`movement ${m.id} dir`, m.directorIds, DIRECTOR_MAP));
      bad.push(...dangling(`movement ${m.id} work`, m.workIds, WORK_MAP));
      bad.push(...dangling(`movement ${m.id} rel`, m.relations.map((r) => r.targetId), MOVEMENT_MAP));
      bad.push(...dangling(`movement ${m.id} country`, m.countryIds, COUNTRY_MAP));
    });
    COUNTRIES.forEach((c) => {
      bad.push(...dangling(`country ${c.id} dir`, c.directorIds, DIRECTOR_MAP));
      bad.push(...dangling(`country ${c.id} work`, c.workIds, WORK_MAP));
      bad.push(...dangling(`country ${c.id} mov`, c.movementIds, MOVEMENT_MAP));
    });
    DIRECTORS.forEach((d) => {
      bad.push(...dangling(`director ${d.id} work`, d.representativeWorkIds, WORK_MAP));
      bad.push(...dangling(`director ${d.id} mov`, d.movementIds, MOVEMENT_MAP));
      bad.push(...dangling(`director ${d.id} infl`, d.influencedDirectorIds, DIRECTOR_MAP));
    });
    WORKS.forEach((w) => {
      bad.push(...dangling(`work ${w.id} dir`, w.directorIds, DIRECTOR_MAP));
      bad.push(...dangling(`work ${w.id} genre`, w.genreIds, GENRE_MAP));
      bad.push(...dangling(`work ${w.id} mov`, w.movementIds, MOVEMENT_MAP));
    });
    KOREAN_SHOWCASES.forEach((ks) => {
      bad.push(...dangling(`korea ${ks.workId}`, [ks.workId], WORK_MAP));
    });
    LANGUAGE_LESSONS.forEach((l) => {
      bad.push(...dangling(`language ${l.id}`, l.examples.map((e) => e.workId), WORK_MAP));
    });
    CURRICULUM.forEach((c) => {
      bad.push(...dangling(`course ${c.id} dir`, c.relatedDirectorIds, DIRECTOR_MAP));
      bad.push(...dangling(`course ${c.id} work`, [...c.relatedWorkIds, ...c.classicCases.map((x) => x.workId)], WORK_MAP));
    });
    void CHAPTER_MAP;
    expect(Array.from(new Set(bad))).toEqual([]);
  });

  it('作品与导演条目无空关键字段', () => {
    const emptyWorks = WORKS.filter((w) => !w.titleZh || !w.synopsis || !w.historicalStatus || !w.year).map((w) => w.id);
    expect(emptyWorks).toEqual([]);
    const emptyDirs = DIRECTORS.filter((d) => !d.nameZh || !d.bio || !d.lifeStory || !d.career).map((d) => d.id);
    expect(emptyDirs).toEqual([]);
  });

  it('全站搜索支持中英文、原文名与分组返回', () => {
    const res1 = searchAcademy('黑泽明');
    expect(res1.some((g) => g.category === 'director')).toBe(true);
    expect(res1.some((g) => g.category === 'film')).toBe(true);

    const res2 = searchAcademy('Rashomon');
    expect(res2.flatMap((g) => g.hits).some((h) => h.id === 'work-rashomon')).toBe(true);

    const res3 = searchAcademy('请回答1988');
    expect(res3.some((g) => g.category === 'tv')).toBe(true);

    const res4 = searchAcademy('蒙太奇');
    expect(res4.some((g) => g.category === 'language')).toBe(true);
  });

  it('备份导入校验能拦截非法数据并接受合法数据', () => {
    expect(() => validateImportBundle(null)).toThrow();
    expect(() => validateImportBundle({ schemaVersion: 99 })).toThrow();
    const ok = validateImportBundle({
      schemaVersion: 1,
      appName: 'Cinema Academy｜世界电影史',
      exportedAt: '2026-12-26T00:00:00Z',
      watchRecords: [],
      favorites: [],
      notes: [],
      progress: [],
      lastSession: null,
    });
    expect(ok.schemaVersion).toBe(1);
  });
});
