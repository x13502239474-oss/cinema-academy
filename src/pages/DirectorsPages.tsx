import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Award, Compass, Heart, Sparkles } from 'lucide-react';
import {
  COUNTRIES,
  DIRECTORS,
  DIRECTOR_MAP,
  MOVEMENT_MAP,
  WORK_MAP,
  worksByDirector,
} from '../data';
import { useAcademy } from '../context/AcademyContext';
import { ArchivalPoster } from '../components/ArchivalPoster';
import { EntityNotesSection, StudyActionBar } from '../components/StudyControls';
import { ReferenceList } from '../components/ReferenceList';

const DECADES = ['all', '1890s', '1910s', '1920s', '1930s', '1940s', '1950s', '1960s', '1970s', '1980s', '1990s', '2000s', '2010s', '2020s'];

export const DirectorsListPage: React.FC = () => {
  const { isFavorite } = useAcademy();
  const [query, setQuery] = useState('');
  const [country, setCountry] = useState('all');
  const [decade, setDecade] = useState('all');
  const [styleFilter, setStyleFilter] = useState('all');
  const [onlyFav, setOnlyFav] = useState(false);

  const topStyles = useMemo(() => {
    const counts = new Map<string, number>();
    DIRECTORS.forEach((d) => {
      d.creativeTraits.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1));
    });
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 18)
      .map(([k]) => k);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DIRECTORS.filter((d) => {
      if (country !== 'all' && d.countryId !== country) return false;
      if (decade !== 'all' && !d.activeDecades.includes(decade)) return false;
      if (styleFilter !== 'all' && !d.creativeTraits.includes(styleFilter)) return false;
      if (onlyFav && !isFavorite('director', d.id)) return false;
      if (q) {
        const hay = `${d.nameZh} ${d.nameOriginal} ${d.nameEn} ${d.regionLabel} ${d.bio} ${d.creativeTraits.join(' ')} ${d.aliases.join(' ')}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [query, country, decade, styleFilter, onlyFav, isFavorite]);

  return (
    <div>
      <section className="editorial-hero">
        <span className="kicker">WORLD AUTEUR ARCHIVE · {DIRECTORS.length} DIRECTORS</span>
        <h1 className="display-title">世界导演档案馆</h1>
        <p className="lead-copy">
          系统收录 {DIRECTORS.length} 位世界电影史与当代影坛关键导演，覆盖欧美、东亚、南亚、中东与拉美。支持按国家/地区、创作年代、艺术风格与收藏状态多维筛选。
        </p>
      </section>

      <div className="filter-bar">
        <input
          type="search"
          className="input"
          placeholder="搜索导演中文名、原文名、英文名或风格…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ minWidth: 220, flex: 1 }}
        />
        <select className="select" aria-label="按国家筛选" value={country} onChange={(e) => setCountry(e.target.value)}>
          <option value="all">全部国家/地区</option>
          {COUNTRIES.map((c) => (
            <option key={c.id} value={c.id}>{c.nameZh}</option>
          ))}
          <option value="other">其他地区</option>
        </select>
        <select className="select" aria-label="按年代筛选" value={decade} onChange={(e) => setDecade(e.target.value)}>
          {DECADES.map((dec) => (
            <option key={dec} value={dec}>{dec === 'all' ? '全部创作年代' : dec}</option>
          ))}
        </select>
        <select className="select" aria-label="按风格筛选" value={styleFilter} onChange={(e) => setStyleFilter(e.target.value)}>
          <option value="all">全部风格标签</option>
          {topStyles.map((st) => (
            <option key={st} value={st}>{st}</option>
          ))}
        </select>
        <button
          type="button"
          className={`btn ${onlyFav ? 'btn-active' : 'btn-subtle'}`}
          onClick={() => setOnlyFav((v) => !v)}
        >
          <Heart size={14} fill={onlyFav ? 'currentColor' : 'none'} /> 仅看收藏
        </button>
      </div>

      <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 14 }}>
        当前显示 <strong style={{ color: 'var(--gold-bright)' }}>{filtered.length}</strong> / {DIRECTORS.length} 位导演
      </div>

      {filtered.length === 0 ? (
        <div className="panel">
          未找到符合条件的导演。
          <button
            type="button"
            className="btn"
            style={{ marginLeft: 12 }}
            onClick={() => {
              setQuery('');
              setCountry('all');
              setDecade('all');
              setStyleFilter('all');
              setOnlyFav(false);
            }}
          >
            重置筛选条件
          </button>
        </div>
      ) : (
        <div className="archive-grid-3">
          {filtered.map((d) => {
            const fav = isFavorite('director', d.id);
            return (
              <Link key={d.id} to={`/directors/${d.id}`} className="card-link">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                  <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 17 }}>{d.nameZh}</strong>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--gold)' }}>
                    {d.birthYear}–{d.deathYear ?? ''}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink-muted)', margin: '2px 0 8px', display: 'flex', justifyContent: 'space-between' }}>
                  <span>{d.nameOriginal} · {d.regionLabel}</span>
                  {fav && <Heart size={13} color="var(--gold)" fill="var(--gold)" />}
                </div>
                <p style={{ margin: '0 0 10px', fontSize: 13.3, color: 'var(--ink-secondary)', flex: 1 }}>
                  {d.bio}
                </p>
                <div className="tag-row">
                  {d.creativeTraits.slice(0, 3).map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};

export const DirectorDetailPage: React.FC = () => {
  const { directorId } = useParams();
  const dir = directorId ? DIRECTOR_MAP.get(directorId) : undefined;

  if (!dir) {
    return (
      <div className="panel">
        <h2>未找到该导演档案</h2>
        <Link to="/directors" className="btn">返回世界导演档案馆</Link>
      </div>
    );
  }

  const allWorks = worksByDirector(dir.id);
  const repWorks = dir.representativeWorkIds
    .map((id) => WORK_MAP.get(id))
    .filter(Boolean);

  return (
    <article>
      <section className="editorial-hero">
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 210px', gap: 22, alignItems: 'start' }}>
          <div>
            <span className="kicker">
              AUTEUR DOSSIER · {dir.regionLabel} · {dir.birthYear}–{dir.deathYear ?? '至今'}
            </span>
            <h1 className="display-title">{dir.nameZh}</h1>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13.5, color: 'var(--ink-muted)', marginBottom: 12 }}>
              {dir.nameOriginal}{dir.nameEn !== dir.nameOriginal ? ` · ${dir.nameEn}` : ''}
            </div>
            <p className="lead-copy">{dir.bio}</p>
            <div className="tag-row" style={{ marginTop: 14 }}>
              {dir.activeDecades.map((dec) => (
                <span key={dec} className="tag tag-gold">{dec}</span>
              ))}
              {dir.creativeTraits.map((tr) => (
                <span key={tr} className="tag">{tr}</span>
              ))}
            </div>
            <StudyActionBar
              entityType="director"
              entityId={dir.id}
              title={dir.nameZh}
              route={`/directors/${dir.id}`}
            />
          </div>
          <div style={{ maxWidth: 210 }}>
            <ArchivalPoster
              id={dir.id}
              title={dir.nameZh}
              subtitle={dir.nameOriginal}
              year={`${dir.birthYear}–${dir.deathYear ?? ''}`}
              region={dir.regionLabel}
              variant="director"
            />
          </div>
        </div>
      </section>

      <div className="article-body">
        <div className="archive-grid-2">
          <div className="panel">
            <h3 style={{ marginTop: 0, color: 'var(--gold-bright)' }}>生平经历</h3>
            <p style={{ marginBottom: 0 }}>{dir.lifeStory}</p>
          </div>
          <div className="panel">
            <h3 style={{ marginTop: 0, color: 'var(--gold-bright)' }}>导演生涯</h3>
            <p style={{ marginBottom: 0 }}>{dir.career}</p>
          </div>
        </div>

        <h2>艺术风格与电影史地位</h2>
        <p><strong>艺术风格：</strong>{dir.artisticStyle}</p>
        <p><strong>电影史地位：</strong>{dir.historicalStatus}</p>

        {dir.awards.length > 0 && (
          <div className="panel-gold" style={{ marginTop: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--gold-bright)', fontWeight: 600, marginBottom: 6 }}>
              <Award size={16} /> 重要奖项与影展荣誉（公开历史纪录）
            </div>
            <ul style={{ margin: 0 }}>
              {dir.awards.map((a, i) => <li key={i}>{a}</li>)}
            </ul>
          </div>
        )}

        {dir.movementIds.length > 0 && (
          <>
            <h2>关联电影流派</h2>
            <div className="tag-row">
              {dir.movementIds.map((mid) => {
                const m = MOVEMENT_MAP.get(mid);
                return m ? <Link key={mid} to={`/movements/${m.id}`} className="btn btn-active">{m.nameZh}（{m.era}）</Link> : null;
              })}
            </div>
          </>
        )}

        <h2>推荐学习路线（代表作品顺序）</h2>
        <div className="archive-grid-3">
          {dir.studyRoute.map((wid, idx) => {
            const w = WORK_MAP.get(wid);
            return w ? (
              <Link key={wid} to={`/works/${w.id}`} className="card-link">
                <span className="kicker" style={{ marginBottom: 4 }}>
                  <Compass size={12} /> STEP 0{idx + 1} · {w.year}
                </span>
                <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 16 }}>《{w.titleZh}》</strong>
                <span style={{ fontSize: 12, color: 'var(--ink-muted)', margin: '2px 0 6px' }}>{w.titleOriginal}</span>
                <span style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>{w.whyWatch}</span>
              </Link>
            ) : null;
          })}
        </div>

        {(dir.influencedByNames.length > 0 || dir.influencedDirectorIds.length > 0) && (
          <>
            <h2>艺术传承脉络</h2>
            <div className="archive-grid-2">
              {dir.influencedByNames.length > 0 && (
                <div className="panel">
                  <h3 style={{ marginTop: 0 }}>主要师承与影响来源</h3>
                  <div className="tag-row">
                    {dir.influencedByNames.map((n) => <span key={n} className="tag">{n}</span>)}
                  </div>
                </div>
              )}
              {dir.influencedDirectorIds.length > 0 && (
                <div className="panel">
                  <h3 style={{ marginTop: 0 }}>影响过的后世导演</h3>
                  <div className="tag-row">
                    {dir.influencedDirectorIds.map((id) => {
                      const target = DIRECTOR_MAP.get(id);
                      return target ? (
                        <Link key={id} to={`/directors/${target.id}`} className="tag tag-gold">
                          <Sparkles size={11} /> {target.nameZh}
                        </Link>
                      ) : null;
                    })}
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {allWorks.length > repWorks.length && (
          <>
            <h2>本馆收录全部关联作品（{allWorks.length} 部）</h2>
            <div className="tag-row">
              {allWorks.map((w) => (
                <Link key={w.id} to={`/works/${w.id}`} className="tag">
                  《{w.titleZh}》({w.year})
                </Link>
              ))}
            </div>
          </>
        )}
      </div>

      <ReferenceList items={dir.references} />
      <EntityNotesSection entityType="director" entityId={dir.id} entityTitle={dir.nameZh} route={`/directors/${dir.id}`} />
    </article>
  );
};
