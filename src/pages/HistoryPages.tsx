import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { CHAPTER_MAP, DIRECTOR_MAP, HISTORY_CHAPTERS, WORK_MAP } from '../data';
import { useAcademy } from '../context/AcademyContext';
import { EntityNotesSection, StudyActionBar } from '../components/StudyControls';
import { ReferenceList } from '../components/ReferenceList';

const DECADE_JUMPS = [
  { label: '全部时期', min: 0, max: 9999 },
  { label: '起源与默片（–1929）', min: 1600, max: 1929 },
  { label: '有声与黄金时代（1927–1959）', min: 1927, max: 1959 },
  { label: '新浪潮与现代革命（1958–1989）', min: 1958, max: 1989 },
  { label: '独立、数字与未来（1990–）', min: 1990, max: 3000 },
];

export const HistoryListPage: React.FC = () => {
  const { progress } = useAcademy();
  const [rangeIdx, setRangeIdx] = useState(0);
  const activeRange = DECADE_JUMPS[rangeIdx];

  const filtered = HISTORY_CHAPTERS.filter(
    (ch) => ch.yearEnd >= activeRange.min && ch.yearStart <= activeRange.max
  );

  const completedCount = HISTORY_CHAPTERS.filter((c) => progress[`chapter:${c.id}`]?.completed).length;

  return (
    <div>
      <section className="editorial-hero">
        <span className="kicker">HISTORY DIMENSION · 历史维度</span>
        <h1 className="display-title">世界电影史 · 二十章编年时间轴</h1>
        <p className="lead-copy">
          从 17 世纪暗箱与幻灯机出发，穿越默片巅峰、有声革命、战后新浪潮、亚洲电影崛起，直抵数字流媒体与未来。每章均配备历史背景、技术革新、艺术特点、小白理解与权威参考来源。
        </p>
        <div style={{ marginTop: 16, maxWidth: 420 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, color: 'var(--ink-secondary)', marginBottom: 6 }}>
            <span>电影史学习进度：{completedCount} / {HISTORY_CHAPTERS.length} 章</span>
            <span>{Math.round((completedCount / HISTORY_CHAPTERS.length) * 100)}%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${(completedCount / HISTORY_CHAPTERS.length) * 100}%` }} />
          </div>
        </div>
      </section>

      {/* Interactive Era / Decade Jump */}
      <div className="pill-tabs" role="tablist" aria-label="按年代筛选电影史章节">
        {DECADE_JUMPS.map((d, idx) => (
          <button
            key={d.label}
            type="button"
            className={`pill-tab ${rangeIdx === idx ? 'active' : ''}`}
            onClick={() => setRangeIdx(idx)}
          >
            {d.label}
          </button>
        ))}
      </div>

      {/* Quick Chapter Jump Strip */}
      <div className="panel" style={{ marginBottom: 22, padding: '12px 14px' }}>
        <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 8 }}>按章节快速跳转：</div>
        <div className="tag-row">
          {HISTORY_CHAPTERS.map((ch) => (
            <Link
              key={ch.id}
              to={`/history/${ch.id}`}
              className={`tag ${progress[`chapter:${ch.id}`]?.completed ? 'tag-green' : ''}`}
            >
              {String(ch.order).padStart(2, '0')} · {ch.era}
            </Link>
          ))}
        </div>
      </div>

      {/* Vertical Archival Timeline */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {filtered.map((ch) => {
          const done = Boolean(progress[`chapter:${ch.id}`]?.completed);
          return (
            <Link key={ch.id} to={`/history/${ch.id}`} className="card-link" style={{ padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <span className="kicker">
                  <Clock size={13} /> CHAPTER {String(ch.order).padStart(2, '0')} · {ch.era}
                </span>
                {done && (
                  <span className="tag tag-green">
                    <CheckCircle2 size={12} /> 已完成
                  </span>
                )}
              </div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 21, margin: '8px 0 4px' }}>
                {ch.title}
              </h2>
              <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', fontFamily: 'var(--font-mono)', marginBottom: 10 }}>
                {ch.englishTitle}
              </div>
              <p style={{ margin: '0 0 12px', color: 'var(--ink-secondary)', fontSize: 14 }}>
                {ch.summary}
              </p>
              <div className="tag-row">
                {ch.workIds.slice(0, 4).map((wid) => {
                  const w = WORK_MAP.get(wid);
                  return w ? <span key={wid} className="tag">《{w.titleZh}》</span> : null;
                })}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export const HistoryDetailPage: React.FC = () => {
  const { chapterId } = useParams();
  const chapter = chapterId ? CHAPTER_MAP.get(chapterId) : undefined;
  const { recordStudyVisit } = useAcademy();

  useEffect(() => {
    if (!chapter) return;
    recordStudyVisit({
      route: `/history/${chapter.id}`,
      title: `第 ${String(chapter.order).padStart(2, '0')} 章 · ${chapter.title}`,
      subtitle: `世界电影史 · ${chapter.era}`,
      entityType: 'chapter',
      entityId: chapter.id,
    });
  }, [chapter, recordStudyVisit]);

  if (!chapter) {
    return (
      <div className="panel">
        <h2>未找到对应电影史章节</h2>
        <Link to="/history" className="btn">返回世界电影史时间轴</Link>
      </div>
    );
  }

  const prev = HISTORY_CHAPTERS.find((c) => c.order === chapter.order - 1);
  const next = HISTORY_CHAPTERS.find((c) => c.order === chapter.order + 1);

  return (
    <article>
      <section className="editorial-hero">
        <span className="kicker">
          WORLD FILM HISTORY · CHAPTER {String(chapter.order).padStart(2, '0')} · {chapter.era}
        </span>
        <h1 className="display-title">{chapter.title}</h1>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--ink-muted)', marginBottom: 12 }}>
          {chapter.englishTitle}
        </div>
        <p className="lead-copy">{chapter.summary}</p>
        <StudyActionBar
          entityType="chapter"
          entityId={chapter.id}
          title={`第${chapter.order}章 ${chapter.title}`}
          route={`/history/${chapter.id}`}
          completableType="chapter"
        />
      </section>

      {/* 小白理解置顶呼应 */}
      <div className="panel-gold" style={{ marginBottom: 24 }}>
        <div className="kicker" style={{ marginBottom: 6 }}>
          <Sparkles size={14} /> BEGINNER&apos;S TAKEAWAY · 小白一分钟理解
        </div>
        <p style={{ margin: 0, color: 'var(--ink-primary)', fontSize: 15 }}>
          {chapter.beginnerGuide}
        </p>
      </div>

      <div className="article-body">
        <h2>历史背景</h2>
        <p>{chapter.historicalBackground}</p>

        <h2>关键历史事件</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
          {chapter.keyEvents.map((ev, idx) => (
            <div key={idx} className="panel" style={{ padding: '12px 16px' }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'baseline', flexWrap: 'wrap' }}>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--gold)', fontWeight: 700, minWidth: 82 }}>
                  {ev.year}
                </span>
                <strong style={{ color: 'var(--ink-primary)' }}>{ev.title}</strong>
              </div>
              <p style={{ margin: '6px 0 0', fontSize: 14 }}>{ev.detail}</p>
            </div>
          ))}
        </div>

        <div className="archive-grid-2">
          <div className="panel">
            <h3 style={{ marginTop: 0, color: 'var(--gold-bright)' }}>技术革新</h3>
            <ul>
              {chapter.techInnovations.map((t, i) => <li key={i}>{t}</li>)}
            </ul>
          </div>
          <div className="panel">
            <h3 style={{ marginTop: 0, color: 'var(--gold-bright)' }}>艺术特点</h3>
            <ul>
              {chapter.artisticFeatures.map((a, i) => <li key={i}>{a}</li>)}
            </ul>
          </div>
        </div>

        <h2>代表导演</h2>
        <div className="tag-row" style={{ marginBottom: 16 }}>
          {chapter.directorIds.map((did) => {
            const d = DIRECTOR_MAP.get(did);
            return d ? (
              <Link key={did} to={`/directors/${d.id}`} className="btn" style={{ padding: '6px 12px' }}>
                {d.nameZh} <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>({d.regionLabel})</span>
              </Link>
            ) : null;
          })}
        </div>

        <h2>代表作品</h2>
        <div className="archive-grid-3" style={{ marginBottom: 16 }}>
          {chapter.workIds.map((wid) => {
            const w = WORK_MAP.get(wid);
            return w ? (
              <Link key={wid} to={`/works/${w.id}`} className="card-link">
                <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 15.5 }}>{w.titleZh}</strong>
                <span style={{ fontSize: 12, color: 'var(--ink-muted)', margin: '3px 0 6px' }}>
                  {w.year} · {w.countryLabel} · {w.directorNames[0]}
                </span>
                <span style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>{w.synopsis}</span>
              </Link>
            ) : null;
          })}
        </div>

        <h2>历史影响</h2>
        <p>{chapter.historicalImpact}</p>

        <h2>推荐延伸阅读</h2>
        <ul>
          {chapter.furtherReading.map((r, i) => <li key={i}>{r}</li>)}
        </ul>
      </div>

      <ReferenceList items={chapter.references} />

      <EntityNotesSection
        entityType="chapter"
        entityId={chapter.id}
        entityTitle={`第${chapter.order}章 ${chapter.title}`}
        route={`/history/${chapter.id}`}
      />

      {/* Prev / Next Chapter Navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginTop: 26 }}>
        {prev ? (
          <Link to={`/history/${prev.id}`} className="btn">
            <ArrowLeft size={15} /> 上一章：{prev.title}
          </Link>
        ) : <span />}
        {next ? (
          <Link to={`/history/${next.id}`} className="btn btn-primary">
            下一章：{next.title} <ArrowRight size={15} />
          </Link>
        ) : (
          <Link to="/atlas" className="btn btn-primary">
            完成全部 20 章 · 前往三维知识地图 <ArrowRight size={15} />
          </Link>
        )}
      </div>
    </article>
  );
};
