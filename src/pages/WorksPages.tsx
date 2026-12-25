import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, Eye, EyeOff, Film, Grid, List, Scale, Tv } from 'lucide-react';
import {
  COUNTRIES,
  DIRECTOR_MAP,
  FILMS,
  GENRES,
  GENRE_MAP,
  MOVEMENT_MAP,
  TV_SERIES,
  WORKS,
  WORK_MAP,
} from '../data';
import { useAcademy } from '../context/AcademyContext';
import { ArchivalPoster } from '../components/ArchivalPoster';
import { EntityNotesSection, WorkTrackerPanel } from '../components/StudyControls';
import { ReferenceList } from '../components/ReferenceList';

const DECADE_FILTERS = ['all', '1890s', '1900s', '1910s', '1920s', '1930s', '1940s', '1950s', '1960s', '1970s', '1980s', '1990s', '2000s', '2010s', '2020s'];

export const WorksListPage: React.FC = () => {
  const { watchRecords, isFavorite } = useAcademy();
  const [mediaTab, setMediaTab] = useState<'film' | 'tv'>('film');
  const [viewMode, setViewMode] = useState<'poster' | 'list'>('poster');
  const [query, setQuery] = useState('');
  const [country, setCountry] = useState('all');
  const [decade, setDecade] = useState('all');
  const [genre, setGenre] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const sourceList = mediaTab === 'film' ? FILMS : TV_SERIES;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sourceList
      .filter((w) => {
        if (country !== 'all' && w.countryId !== country) return false;
        if (decade !== 'all') {
          const dec = `${Math.floor(w.year / 10) * 10}s`;
          if (dec !== decade) return false;
        }
        if (genre !== 'all' && !w.genreIds.includes(genre)) return false;
        if (statusFilter === 'fav' && !isFavorite('work', w.id)) return false;
        if (statusFilter === 'watched' && watchRecords[w.id]?.status !== 'watched') return false;
        if (statusFilter === 'watchlist' && watchRecords[w.id]?.status !== 'watchlist') return false;
        if (statusFilter === 'watching' && watchRecords[w.id]?.status !== 'watching') return false;
        if (q) {
          const hay = `${w.titleZh} ${w.titleOriginal} ${w.titleEn} ${w.aliases.join(' ')} ${w.directorNames.join(' ')} ${w.writers.join(' ')} ${w.year} ${w.countryLabel}`.toLowerCase();
          return hay.includes(q);
        }
        return true;
      })
      .sort((a, b) => a.year - b.year);
  }, [sourceList, query, country, decade, genre, statusFilter, watchRecords, isFavorite]);

  return (
    <div>
      <section className="editorial-hero">
        <span className="kicker">CINEMA ARCHIVE DATABASE · {WORKS.length} WORKS</span>
        <h1 className="display-title">经典影视作品数据库</h1>
        <p className="lead-copy">
          严格按电影（{FILMS.length} 部）与电视剧（{TV_SERIES.length} 部）分馆管理。默认不展示结局与重大反转，不编造评分、票房或非法观看链接，专注于电影史地位、艺术特色与视听语言学习价值。
        </p>
      </section>

      {/* Film vs TV Separate Management + View Switcher */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
        <div className="pill-tabs" style={{ marginBottom: 0 }}>
          <button
            type="button"
            className={`pill-tab ${mediaTab === 'film' ? 'active' : ''}`}
            onClick={() => setMediaTab('film')}
          >
            <Film size={13} style={{ marginRight: 5, verticalAlign: '-2px' }} />
            电影片库（{FILMS.length}）
          </button>
          <button
            type="button"
            className={`pill-tab ${mediaTab === 'tv' ? 'active' : ''}`}
            onClick={() => setMediaTab('tv')}
          >
            <Tv size={13} style={{ marginRight: 5, verticalAlign: '-2px' }} />
            电视剧与限定剧（{TV_SERIES.length}）
          </button>
        </div>

        <div style={{ display: 'flex', gap: 6 }}>
          <button
            type="button"
            className={`btn ${viewMode === 'poster' ? 'btn-active' : 'btn-subtle'}`}
            onClick={() => setViewMode('poster')}
            aria-label="海报墙视图"
          >
            <Grid size={14} /> 海报墙
          </button>
          <button
            type="button"
            className={`btn ${viewMode === 'list' ? 'btn-active' : 'btn-subtle'}`}
            onClick={() => setViewMode('list')}
            aria-label="列表视图"
          >
            <List size={14} /> 编年列表
          </button>
        </div>
      </div>

      <div className="filter-bar">
        <input
          type="search"
          className="input"
          placeholder="搜片名、原文名、导演、编剧、年份…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ minWidth: 210, flex: 1 }}
        />
        <select className="select" aria-label="按国家筛选" value={country} onChange={(e) => setCountry(e.target.value)}>
          <option value="all">全部国家/地区</option>
          {COUNTRIES.map((c) => <option key={c.id} value={c.id}>{c.nameZh}</option>)}
          <option value="other">其他地区</option>
        </select>
        <select className="select" aria-label="按年代筛选" value={decade} onChange={(e) => setDecade(e.target.value)}>
          {DECADE_FILTERS.map((d) => <option key={d} value={d}>{d === 'all' ? '全部年代' : d}</option>)}
        </select>
        <select className="select" aria-label="按类型筛选" value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option value="all">全部类型</option>
          {GENRES.map((g) => <option key={g.id} value={g.id}>{g.nameZh}</option>)}
        </select>
        <select className="select" aria-label="按观影状态筛选" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="all">全部状态</option>
          <option value="watched">已看</option>
          <option value="watchlist">想看</option>
          <option value="watching">正在学习</option>
          <option value="fav">已收藏</option>
        </select>
      </div>

      <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 14 }}>
        当前共检索到 <strong style={{ color: 'var(--gold-bright)' }}>{filtered.length}</strong> 部{mediaTab === 'film' ? '电影' : '剧集'}（按年份升序排列）
      </div>

      {filtered.length === 0 ? (
        <div className="panel">
          未找到符合条件的作品。
          <button
            type="button"
            className="btn"
            style={{ marginLeft: 12 }}
            onClick={() => {
              setQuery('');
              setCountry('all');
              setDecade('all');
              setGenre('all');
              setStatusFilter('all');
            }}
          >
            重置筛选
          </button>
        </div>
      ) : viewMode === 'poster' ? (
        <div className="poster-grid">
          {filtered.map((w) => {
            const st = watchRecords[w.id]?.status;
            return (
              <Link key={w.id} to={`/works/${w.id}`} className="poster-card">
                <ArchivalPoster
                  id={w.id}
                  title={w.titleZh}
                  subtitle={w.titleOriginal}
                  year={w.year}
                  region={w.countryLabel}
                  variant={w.mediaType}
                />
                <div className="poster-card-body">
                  <div className="poster-card-title">{w.titleZh}</div>
                  <div className="poster-card-meta">
                    {w.year} · {w.countryLabel} · {w.directorNames[0]}
                  </div>
                  {st && (
                    <span className="tag tag-green" style={{ width: 'fit-content', marginTop: 4, fontSize: 10.5 }}>
                      {st === 'watched' ? '已看' : st === 'watchlist' ? '想看' : '正在学习'}
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.map((w) => {
            const st = watchRecords[w.id]?.status;
            return (
              <Link key={w.id} to={`/works/${w.id}`} className="card-link" style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                <div style={{ minWidth: 240, flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--gold)', fontWeight: 700 }}>{w.year}</span>
                    <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 16.5 }}>{w.titleZh}</strong>
                    <span style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>{w.titleOriginal}</span>
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--ink-secondary)', marginTop: 4 }}>{w.synopsis}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span className="tag">{w.countryLabel}</span>
                  <span className="tag">{w.directorNames[0]}</span>
                  {st && <span className="tag tag-green">{st === 'watched' ? '已看' : st === 'watchlist' ? '想看' : '正在学习'}</span>}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};

export const WorkDetailPage: React.FC = () => {
  const { workId } = useParams();
  const work = workId ? WORK_MAP.get(workId) : undefined;
  const [spoilerOpen, setSpoilerOpen] = useState(false);

  if (!work) {
    return (
      <div className="panel">
        <h2>未找到对应影视作品档案</h2>
        <Link to="/works" className="btn">返回影视作品数据库</Link>
      </div>
    );
  }

  return (
    <article>
      <section className="editorial-hero">
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 210px', gap: 22, alignItems: 'start' }}>
          <div>
            <span className="kicker">
              {work.mediaType === 'film' ? 'FILM ARCHIVE · 电影档案' : 'SERIES ARCHIVE · 剧集档案'} · {work.year}
              {work.yearEnd && work.yearEnd !== work.year ? `–${work.yearEnd}` : ''}
            </span>
            <h1 className="display-title">{work.titleZh}</h1>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13.5, color: 'var(--ink-muted)', marginBottom: 10 }}>
              {work.titleOriginal}
              {work.titleEn !== work.titleOriginal ? ` · ${work.titleEn}` : ''}
            </div>
            <div style={{ fontSize: 14, color: 'var(--ink-secondary)', marginBottom: 12 }}>
              <span>国家/地区：<strong style={{ color: 'var(--ink-primary)' }}>{work.countryLabel}</strong></span>
              {' · '}
              <span>导演：<strong style={{ color: 'var(--ink-primary)' }}>{work.directorNames.join(' / ')}</strong></span>
              {' · '}
              <span>编剧：{work.writers.join(' / ')}</span>
            </div>
            <div className="tag-row">
              {work.genreIds.map((gid) => {
                const g = GENRE_MAP.get(gid);
                return g ? <Link key={gid} to={`/genres/${g.id}`} className="tag tag-gold">{g.nameZh}</Link> : null;
              })}
              {work.movementIds.map((mid) => {
                const m = MOVEMENT_MAP.get(mid);
                return m ? <Link key={mid} to={`/movements/${m.id}`} className="tag">{m.nameZh}</Link> : null;
              })}
            </div>
          </div>
          <div style={{ maxWidth: 210 }}>
            <ArchivalPoster
              id={work.id}
              title={work.titleZh}
              subtitle={work.titleOriginal}
              year={work.year}
              region={work.countryLabel}
              variant={work.mediaType}
            />
          </div>
        </div>
      </section>

      <div className="article-body">
        <h2>无剧透作品简介</h2>
        <p>{work.synopsis}</p>

        <div className="archive-grid-2">
          <div className="panel">
            <h3 style={{ marginTop: 0, color: 'var(--gold-bright)' }}>电影史地位</h3>
            <p style={{ marginBottom: 0 }}>{work.historicalStatus}</p>
          </div>
          <div className="panel">
            <h3 style={{ marginTop: 0, color: 'var(--gold-bright)' }}>推荐观看理由</h3>
            <p style={{ marginBottom: 0 }}>{work.whyWatch}</p>
          </div>
        </div>

        <h2>艺术特色与电影语言分析</h2>
        <p><strong>艺术特色：</strong>{work.artisticFeatures}</p>
        <p><strong>电影语言分析：</strong>{work.filmLanguageAnalysis}</p>

        {work.directorIds.length > 0 && (
          <>
            <h2>关联导演档案</h2>
            <div className="tag-row">
              {work.directorIds.map((did) => {
                const d = DIRECTOR_MAP.get(did);
                return d ? <Link key={did} to={`/directors/${d.id}`} className="btn">{d.nameZh}（{d.nameOriginal}）</Link> : null;
              })}
            </div>
          </>
        )}

        {work.hasSpoilerSection && work.spoilerAnalysis && (
          <div className="spoiler-box">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#f3a6a6', fontWeight: 600 }}>
                <AlertTriangle size={16} />
                <span>剧透警示：本区包含结局或关键反转解析（默认隐藏）</span>
              </div>
              <button type="button" className="btn btn-danger" onClick={() => setSpoilerOpen((v) => !v)}>
                {spoilerOpen ? <EyeOff size={14} /> : <Eye size={14} />}
                {spoilerOpen ? '收起剧透内容' : '我已看过，展开解析'}
              </button>
            </div>
            {spoilerOpen && <p style={{ margin: '12px 0 0' }}>{work.spoilerAnalysis}</p>}
          </div>
        )}

        <div className="panel" style={{ marginTop: 18, display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <Scale size={16} color="var(--gold)" style={{ flexShrink: 0, marginTop: 3 }} />
          <div style={{ fontSize: 13, color: 'var(--ink-muted)' }}>
            <strong style={{ color: 'var(--ink-secondary)' }}>合法观看渠道说明：</strong>
            {work.legalViewingNote}
          </div>
        </div>
      </div>

      <WorkTrackerPanel workId={work.id} title={work.titleZh} />
      <EntityNotesSection entityType="work" entityId={work.id} entityTitle={`《${work.titleZh}》`} route={`/works/${work.id}`} />
      <ReferenceList items={work.references} />
    </article>
  );
};
