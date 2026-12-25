import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { searchAcademy } from '../search/searchEngine';

const SAMPLE_QUERIES = [
  '黑泽明',
  '寄生虫',
  '法国新浪潮',
  '蒙太奇',
  '请回答1988',
  '黑色电影',
  '1950s',
  'Kurosawa',
  '公民凯恩',
  '流媒体',
];

export const SearchPage: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const initialQ = params.get('q') ?? '';
  const [query, setQuery] = useState(initialQ);

  const groups = useMemo(() => searchAcademy(query), [query]);
  const totalHits = groups.reduce((acc, g) => acc + g.hits.length, 0);

  const handleChange = (value: string) => {
    setQuery(value);
    if (value.trim()) setParams({ q: value }, { replace: true });
    else setParams({}, { replace: true });
  };

  return (
    <div>
      <section className="editorial-hero">
        <span className="kicker">GLOBAL ARCHIVE SEARCH · 全站检索</span>
        <h1 className="display-title">检索全站电影知识库</h1>
        <p className="lead-copy">
          支持按中文名、英文名、原文名、常见别名、导演、编剧、国家、年代、流派、类型、电影术语与课程关键词一站式搜索，结果按类别自动分组。
        </p>

        <div style={{ display: 'flex', gap: 10, marginTop: 18, maxWidth: 680 }}>
          <div className="input" style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8, padding: '4px 12px' }}>
            <Search size={16} color="var(--gold)" />
            <input
              type="search"
              value={query}
              onChange={(e) => handleChange(e.target.value)}
              placeholder="输入关键词，例如：希区柯克、Rashomon、跳切、1994、伊朗…"
              style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', padding: '6px 0' }}
              autoFocus
            />
          </div>
          {query && (
            <button type="button" className="btn" onClick={() => handleChange('')}>
              清空
            </button>
          )}
        </div>

        <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
          <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>热门示例：</span>
          {SAMPLE_QUERIES.map((sq) => (
            <button key={sq} type="button" className="tag" style={{ cursor: 'pointer' }} onClick={() => handleChange(sq)}>
              {sq}
            </button>
          ))}
        </div>
      </section>

      {!query.trim() ? (
        <div className="panel">
          在上方输入任意电影、剧集、导演、流派、国家、年代或术语即可开始即时检索。
        </div>
      ) : totalHits === 0 ? (
        <div className="panel">
          没有找到与「<strong>{query}</strong>」匹配的条目。可以尝试减少关键词或切换中文/英文名。
        </div>
      ) : (
        <div>
          <div style={{ fontSize: 13.5, color: 'var(--ink-muted)', marginBottom: 16 }}>
            共找到 <strong style={{ color: 'var(--gold-bright)' }}>{totalHits}</strong> 条匹配结果，分布于 {groups.length} 个类别：
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {groups.map((group) => (
              <section key={group.category}>
                <div className="section-header" style={{ marginTop: 0 }}>
                  <h2 className="section-title">
                    {group.label}
                    <span className="tag tag-gold">{group.hits.length}</span>
                  </h2>
                </div>
                <div className="archive-grid-3">
                  {group.hits.slice(0, 24).map((hit) => (
                    <Link key={`${hit.category}:${hit.id}`} to={hit.route} className="card-link">
                      <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 16 }}>{hit.title}</strong>
                      <span style={{ fontSize: 12, color: 'var(--ink-muted)', margin: '2px 0 6px' }}>{hit.subtitle}</span>
                      <span style={{ fontSize: 12.5, color: 'var(--gold)' }}>{hit.meta}</span>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
