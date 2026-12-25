import type { WorkEntry, MediaType } from '../types/cinema';
import { W } from './builders';

const COUNTRY_LABEL: Record<string, string> = {
  usa: '美国', france: '法国', uk: '英国', italy: '意大利', germany: '德国', 'ussr-russia': '苏联/俄罗斯',
  'china-mainland': '中国大陆', 'hong-kong': '中国香港', taiwan: '中国台湾', japan: '日本', 'south-korea': '韩国',
  india: '印度', iran: '伊朗', spain: '西班牙', mexico: '墨西哥', brazil: '巴西', nordic: '北欧', other: '其他地区',
};

/**
 * 紧凑作品构造器。
 * feat = 艺术特色；lang = 电影语言分析；两者均为原创讲解，不含评分、票房等易错数据。
 */
export function F(
  id: string, zh: string, orig: string, en: string, year: number, cid: string,
  dirIds: string[], dirNames: string[], writers: string[], genres: string[],
  syn: string, status: string, feat: string, lang: string, why: string,
  mov: string[] = [], countryLabel?: string, opts: { aliases?: string[]; spoiler?: string; mediaType?: MediaType; yearEnd?: number } = {}
): WorkEntry {
  return W(id, opts.mediaType ?? 'film', zh, orig, en, year, COUNTRY_LABEL[countryLabel ?? cid] ?? countryLabel ?? '其他地区', cid,
    dirNames, dirIds, writers, genres, syn, status, feat, lang, why, mov,
    { aliases: opts.aliases, spoiler: opts.spoiler, yearEnd: opts.yearEnd });
}

export function T(
  id: string, zh: string, orig: string, en: string, year: number, yearEnd: number, cid: string,
  dirIds: string[], dirNames: string[], writers: string[], genres: string[],
  syn: string, status: string, feat: string, lang: string, why: string,
  opts: { aliases?: string[]; spoiler?: string; countryLabel?: string } = {}
): WorkEntry {
  return F(id, zh, orig, en, year, cid, dirIds, dirNames, writers, genres, syn, status, feat, lang, why, [], opts.countryLabel,
    { aliases: opts.aliases, spoiler: opts.spoiler, mediaType: 'tv', yearEnd });
}
