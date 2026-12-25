import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Info } from 'lucide-react';
import {
  DIRECTOR_MAP,
  GENRES,
  GENRE_CATEGORY_META,
  GENRE_MAP,
  WORK_MAP,
  worksByGenre,
} from '../data';
import type { GenreCategory } from '../types/cinema';
import { EntityNotesSection, StudyActionBar } from '../components/StudyControls';
import { ReferenceList } from '../components/ReferenceList';

const CATEGORIES: { key: 'all' | GenreCategory; label: string }[] = [
  { key: 'all', label: `全部（${GENRES.length}）` },
  { key: 'narrative', label: '传统叙事类型' },
  { key: 'aesthetic_mode', label: '美学与创作范畴' },
  { key: 'production_context', label: '产业与制片形态' },
  { key: 'medium_form', label: '媒介与纪实形式' },
];

export const GenresListPage: React.FC = () => {
  const [cat, setCat] = useState<'all' | GenreCategory>('all');
  const [query, setQuery] = useState('');

  const list = GENRES.filter((g) => {
    if (cat !== 'all' && g.category !== cat) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      return (
        g.nameZh.toLowerCase().includes(q) ||
        g.nameEn.toLowerCase().includes(q) ||
        g.aliases.some((a) => a.toLowerCase().includes(q)) ||
        g.subgenres.some((s) => s.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div>
      <section className="editorial-hero">
        <span className="kicker">GENRE ENCYCLOPEDIA · 电影类型百科</span>
        <h1 className="display-title">二十九种电影类型与创作范畴</h1>
        <p className="lead-copy">
          系统梳理电影类型的起源、历史演变、叙事特点、常用电影语言与零基础推荐观影顺序。请特别注意：电影类型常常互相交叉，且“艺术电影”“独立电影”“动画”“纪录片”与传统故事类型属于不同维度。
        </p>
      </section>

      <div className="panel-gold" style={{ marginBottom: 20, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
        <Info size={18} color="var(--gold)" style={{ flexShrink: 0, marginTop: 3 }} />
        <div style={{ fontSize: 13.5, color: 'var(--ink-secondary)' }}>
          <strong style={{ color: 'var(--gold-bright)' }}>概念辨析提示：</strong>
          爱情、喜剧、科幻、西部等属于<strong>传统叙事类型</strong>；艺术电影、实验电影、黑色电影、讽刺电影属于<strong>美学与风格范畴</strong>；独立电影首先指<strong>产业与筹资形态</strong>；动画与纪录片则是<strong>媒介与纪实形式</strong>——它们可以自由叠加（例如《未麻的部屋》既是动画媒介，又是心理惊悚片）。
        </div>
      </div>

      <div className="filter-bar">
        <input
          type="search"
          className="input"
          placeholder="筛选类型、英文名或子类型…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ minWidth: 220, flex: 1 }}
        />
        <div className="pill-tabs" style={{ marginBottom: 0 }}>
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              type="button"
              className={`pill-tab ${cat === c.key ? 'active' : ''}`}
              onClick={() => setCat(c.key)}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="archive-grid-3">
        {list.map((g) => (
          <Link key={g.id} to={`/genres/${g.id}`} className="card-link">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, marginBottom: 6 }}>
              <span className={`tag ${g.category === 'narrative' ? '' : 'tag-gold'}`}>
                {GENRE_CATEGORY_META[g.category].label}
              </span>
              <span style={{ fontSize: 11.5, color: 'var(--ink-dim)', fontFamily: 'var(--font-mono)' }}>
                {worksByGenre(g.id).length} 部关联片目
              </span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 19, margin: '4px 0 2px' }}>
              {g.nameZh}
            </h2>
            <div style={{ fontSize: 12, color: 'var(--ink-muted)', fontFamily: 'var(--font-mono)', marginBottom: 8 }}>
              {g.nameEn}
            </div>
            <p style={{ margin: '0 0 10px', fontSize: 13.5, color: 'var(--ink-secondary)', flex: 1 }}>
              {g.definition}
            </p>
            <div className="tag-row">
              {g.subgenres.slice(0, 3).map((sg) => (
                <span key={sg} className="tag">{sg}</span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export const GenreDetailPage: React.FC = () => {
  const { genreId } = useParams();
  const genre = genreId ? GENRE_MAP.get(genreId) : undefined;

  if (!genre) {
    return (
      <div className="panel">
        <h2>未找到该电影类型</h2>
        <Link to="/genres" className="btn">返回类型百科</Link>
      </div>
    );
  }

  const relatedWorks = worksByGenre(genre.id);

  return (
    <article>
      <section className="editorial-hero">
        <span className="kicker">
          GENRE ARCHIVE · {GENRE_CATEGORY_META[genre.category].label}
        </span>
        <h1 className="display-title">
          {genre.nameZh} <span style={{ fontSize: '0.62em', color: 'var(--ink-muted)', fontWeight: 400 }}>{genre.nameEn}</span>
        </h1>
        <p className="lead-copy">{genre.definition}</p>
        <div style={{ marginTop: 10, fontSize: 13.5, color: 'var(--gold-bright)' }}>
          ※ 分类说明：{genre.categoryNote}
        </div>
        <StudyActionBar entityType="genre" entityId={genre.id} title={`${genre.nameZh}（${genre.nameEn}）`} route={`/genres/${genre.id}`} />
      </section>

      <div className="article-body">
        <div className="archive-grid-2">
          <div className="panel">
            <h3 style={{ marginTop: 0, color: 'var(--gold-bright)' }}>类型起源</h3>
            <p style={{ marginBottom: 0 }}>{genre.origin}</p>
          </div>
          <div className="panel">
            <h3 style={{ marginTop: 0, color: 'var(--gold-bright)' }}>形成过程</h3>
            <p style={{ marginBottom: 0 }}>{genre.formationProcess}</p>
          </div>
        </div>

        <h2>重要历史阶段</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {genre.historicalStages.map((st, i) => (
            <div key={i} className="panel" style={{ padding: '12px 16px' }}>
              <strong style={{ color: 'var(--gold)' }}>{st.stage}：</strong>
              <span style={{ color: 'var(--ink-secondary)' }}>{st.detail}</span>
            </div>
          ))}
        </div>

        <div className="archive-grid-3" style={{ marginTop: 22 }}>
          <div className="panel">
            <h3 style={{ marginTop: 0, color: 'var(--gold-bright)' }}>叙事特点</h3>
            <ul>{genre.narrativeFeatures.map((x, i) => <li key={i}>{x}</li>)}</ul>
          </div>
          <div className="panel">
            <h3 style={{ marginTop: 0, color: 'var(--gold-bright)' }}>常见人物设定</h3>
            <ul>{genre.commonCharacters.map((x, i) => <li key={i}>{x}</li>)}</ul>
          </div>
          <div className="panel">
            <h3 style={{ marginTop: 0, color: 'var(--gold-bright)' }}>常用电影语言</h3>
            <ul>{genre.cinematicLanguage.map((x, i) => <li key={i}>{x}</li>)}</ul>
          </div>
        </div>

        <h2>推荐观影顺序（零基础由浅入深）</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {genre.viewingOrder.map((step, idx) => {
            const w = WORK_MAP.get(step.workId);
            return (
              <div key={step.workId} className="panel-gold" style={{ padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <div>
                  <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--gold)', marginRight: 8 }}>
                    STEP 0{idx + 1}
                  </span>
                  <strong style={{ fontSize: 16 }}>
                    {w ? `《${w.titleZh}》（${w.year}）` : step.workId}
                  </strong>
                  <p style={{ margin: '6px 0 0', fontSize: 13.8 }}>{step.reason}</p>
                </div>
                {w && <Link to={`/works/${w.id}`} className="btn">查看作品档案 →</Link>}
              </div>
            );
          })}
        </div>

        <h2>开创性作品与经典作品</h2>
        <div className="archive-grid-2">
          <div className="panel">
            <h3 style={{ marginTop: 0 }}>开创性作品</h3>
            <div className="tag-row">
              {genre.pioneeringWorkIds.map((wid) => {
                const w = WORK_MAP.get(wid);
                return w ? <Link key={wid} to={`/works/${w.id}`} className="tag tag-gold">《{w.titleZh}》({w.year})</Link> : null;
              })}
            </div>
          </div>
          <div className="panel">
            <h3 style={{ marginTop: 0 }}>核心经典作品</h3>
            <div className="tag-row">
              {genre.classicWorkIds.map((wid) => {
                const w = WORK_MAP.get(wid);
                return w ? <Link key={wid} to={`/works/${w.id}`} className="tag">《{w.titleZh}》({w.year})</Link> : null;
              })}
            </div>
          </div>
        </div>

        <h2>代表导演</h2>
        <div className="tag-row">
          {genre.directorIds.map((did) => {
            const d = DIRECTOR_MAP.get(did);
            return d ? <Link key={did} to={`/directors/${d.id}`} className="btn">{d.nameZh}</Link> : null;
          })}
        </div>

        <h2>子类型、当代发展与类型辨析</h2>
        <div className="tag-row" style={{ marginBottom: 14 }}>
          {genre.subgenres.map((sg) => <span key={sg} className="tag tag-gold">{sg}</span>)}
        </div>
        <p><strong>当代发展：</strong>{genre.contemporaryEvolution}</p>
        <p><strong>与其他类型的区别：</strong>{genre.distinctions}</p>

        {relatedWorks.length > 0 && (
          <>
            <h2>片库中全部关联作品（{relatedWorks.length} 部）</h2>
            <div className="tag-row">
              {relatedWorks.slice(0, 36).map((w) => (
                <Link key={w.id} to={`/works/${w.id}`} className="tag">
                  《{w.titleZh}》· {w.year}
                </Link>
              ))}
            </div>
          </>
        )}
      </div>

      <ReferenceList items={genre.references} />
      <EntityNotesSection entityType="genre" entityId={genre.id} entityTitle={genre.nameZh} route={`/genres/${genre.id}`} />
    </article>
  );
};
