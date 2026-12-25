import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Eye, EyeOff, Film, Sparkles, Tv, Users } from 'lucide-react';
import {
  KDRAMA_HISTORY,
  KOREAN_CREATORS,
  KOREAN_FILM_HISTORY,
  KOREAN_SHOWCASES,
  WORK_MAP,
} from '../data';
import { ReferenceList } from '../components/ReferenceList';

type KoreaTab = 'film-history' | 'kdrama-history' | 'creators' | 'films' | 'dramas';

export const KoreaPage: React.FC = () => {
  const [tab, setTab] = useState<KoreaTab>('film-history');
  const [openSpoilers, setOpenSpoilers] = useState<Record<string, boolean>>({});

  const toggleSpoiler = (workId: string) => {
    setOpenSpoilers((prev) => ({ ...prev, [workId]: !prev[workId] }));
  };

  const filmShowcases = KOREAN_SHOWCASES.filter((s) => s.mediaType === 'film');
  const tvShowcases = KOREAN_SHOWCASES.filter((s) => s.mediaType === 'tv');

  const renderShowcaseCards = (items: typeof KOREAN_SHOWCASES) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {items.map((item) => {
        const w = WORK_MAP.get(item.workId);
        const revealed = Boolean(openSpoilers[item.workId]);
        return (
          <div key={item.workId} className="panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 10 }}>
              <div>
                <span className="tag tag-gold" style={{ marginRight: 8 }}>
                  {item.mediaType === 'film' ? '韩国电影经典' : '韩剧里程碑'}
                </span>
                {w && (
                  <Link
                    to={`/works/${w.id}`}
                    style={{ fontFamily: 'var(--font-serif)', fontSize: 21, fontWeight: 700, color: 'var(--ink-primary)' }}
                  >
                    《{w.titleZh}》（{w.year}{w.yearEnd && w.yearEnd !== w.year ? `–${w.yearEnd}` : ''}）
                  </Link>
                )}
              </div>
              {w && (
                <Link to={`/works/${w.id}`} className="section-more">
                  打开片库档案与观影记录 →
                </Link>
              )}
            </div>

            {w && (
              <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginTop: 4, marginBottom: 12 }}>
                {w.titleOriginal} · {w.titleEn} · 导演：{w.directorNames.join(' / ')} · 编剧：{w.writers.join(' / ')}
              </div>
            )}

            {w && (
              <p style={{ margin: '0 0 12px', color: 'var(--ink-primary)' }}>
                <strong>无剧透简介：</strong>{w.synopsis}
              </p>
            )}

            <div className="archive-grid-2" style={{ gap: 12, fontSize: 13.8, color: 'var(--ink-secondary)' }}>
              <div><strong style={{ color: 'var(--gold-bright)' }}>创作背景：</strong>{item.creationBackground}</div>
              <div><strong style={{ color: 'var(--gold-bright)' }}>艺术特点：</strong>{item.artisticTraits}</div>
              <div><strong style={{ color: 'var(--gold-bright)' }}>叙事结构：</strong>{item.narrativeStructure}</div>
              <div><strong style={{ color: 'var(--gold-bright)' }}>人物塑造：</strong>{item.characterStudy}</div>
              <div><strong style={{ color: 'var(--gold-bright)' }}>文化背景：</strong>{item.culturalContext}</div>
              <div><strong style={{ color: 'var(--gold-bright)' }}>历史影响：</strong>{item.historicalImpact}</div>
            </div>

            {/* Mandatory Spoiler Shield */}
            <div className="spoiler-box">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#f3a6a6', fontWeight: 600, fontSize: 13.5 }}>
                  <AlertTriangle size={15} />
                  <span>深度剧情分析（含关键情节与结局剧透，默认折叠）</span>
                </div>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => toggleSpoiler(item.workId)}
                  style={{ padding: '5px 11px', fontSize: 12.5 }}
                >
                  {revealed ? <EyeOff size={14} /> : <Eye size={14} />}
                  {revealed ? '收起剧透分析' : '我已看过，展开深度分析'}
                </button>
              </div>
              {revealed && (
                <p style={{ margin: '12px 0 0', fontSize: 14, color: 'var(--ink-secondary)' }}>
                  {item.spoilerDeepDive}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div>
      <section className="editorial-hero">
        <span className="kicker">
          <Sparkles size={14} /> SPECIAL MONOGRAPH · 韩国影视深度专题
        </span>
        <h1 className="display-title">韩国电影与韩剧专题</h1>
        <p className="lead-copy">
          从 1919 年半岛电影起步、1960 年代黄金时代、1996 年废除事前审查后的韩国新电影井喷，到三大无线台、有线台精品革命与流媒体全球化时代——全方位读懂当代亚洲最具爆发力的双翼影视工业。
        </p>
      </section>

      <div className="pill-tabs" role="tablist">
        <button type="button" className={`pill-tab ${tab === 'film-history' ? 'active' : ''}`} onClick={() => setTab('film-history')}>
          <Film size={13} style={{ marginRight: 4, verticalAlign: '-2px' }} /> 韩国电影史
        </button>
        <button type="button" className={`pill-tab ${tab === 'kdrama-history' ? 'active' : ''}`} onClick={() => setTab('kdrama-history')}>
          <Tv size={13} style={{ marginRight: 4, verticalAlign: '-2px' }} /> 韩剧发展史
        </button>
        <button type="button" className={`pill-tab ${tab === 'creators' ? 'active' : ''}`} onClick={() => setTab('creators')}>
          <Users size={13} style={{ marginRight: 4, verticalAlign: '-2px' }} /> 代表导演与编剧（{KOREAN_CREATORS.length}）
        </button>
        <button type="button" className={`pill-tab ${tab === 'films' ? 'active' : ''}`} onClick={() => setTab('films')}>
          代表电影精读（{filmShowcases.length}）
        </button>
        <button type="button" className={`pill-tab ${tab === 'dramas' ? 'active' : ''}`} onClick={() => setTab('dramas')}>
          代表韩剧精读（{tvShowcases.length}）
        </button>
      </div>

      {tab === 'film-history' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {KOREAN_FILM_HISTORY.map((era) => (
            <div key={era.id} className="panel">
              <div className="kicker">{era.period}</div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 20, margin: '6px 0 8px' }}>{era.title}</h2>
              <p style={{ margin: '0 0 10px', color: 'var(--ink-secondary)' }}>{era.summary}</p>
              <ul style={{ margin: 0, paddingLeft: 20, color: 'var(--ink-secondary)' }}>
                {era.keyPoints.map((kp, i) => <li key={i} style={{ marginBottom: 4 }}>{kp}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}

      {tab === 'kdrama-history' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {KDRAMA_HISTORY.map((era) => (
            <div key={era.id} className="panel">
              <div className="kicker">{era.period}</div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 20, margin: '6px 0 8px' }}>{era.title}</h2>
              <p style={{ margin: '0 0 10px', color: 'var(--ink-secondary)' }}>{era.summary}</p>
              <ul style={{ margin: 0, paddingLeft: 20, color: 'var(--ink-secondary)' }}>
                {era.keyPoints.map((kp, i) => <li key={i} style={{ marginBottom: 4 }}>{kp}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}

      {tab === 'creators' && (
        <div className="archive-grid-2">
          {KOREAN_CREATORS.map((c) => (
            <div key={c.id} className="panel" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="tag tag-gold">{c.roleLabel}</span>
                {c.directorId && (
                  <Link to={`/directors/${c.directorId}`} className="section-more">
                    导演档案 →
                  </Link>
                )}
              </div>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 19, margin: '8px 0 2px' }}>
                {c.nameZh} <span style={{ fontSize: 13, color: 'var(--ink-muted)', fontWeight: 400 }}>{c.nameOriginal}</span>
              </h3>
              <div style={{ fontSize: 12, color: 'var(--ink-dim)', fontFamily: 'var(--font-mono)', marginBottom: 8 }}>{c.nameEn}</div>
              <p style={{ margin: '0 0 10px', fontSize: 13.8, color: 'var(--ink-secondary)', flex: 1 }}>{c.bio}</p>
              <div className="tag-row" style={{ marginBottom: 8 }}>
                {c.signatureTraits.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
                代表作品：{c.notableWorks.map((n) => `《${n}》`).join(' ')}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'films' && renderShowcaseCards(filmShowcases)}
      {tab === 'dramas' && renderShowcaseCards(tvShowcases)}

      <ReferenceList
        items={[
          { title: 'New Korean Cinema: Breaking the Waves', authorOrOrg: 'Darcy Paquet' },
          { title: 'Korean Film Archive (KOFA) & KOFIC Annual Reports', authorOrOrg: '韩国映像资料院 / 韩国电影振兴委员会' },
          { title: 'Baeksang Arts Awards Official Archives', authorOrOrg: '百想艺术大赏公开获奖档案' },
        ]}
      />
    </div>
  );
};
