import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  LANGUAGE_CATEGORY_LABEL,
  LANGUAGE_LESSONS,
  LANGUAGE_MAP,
  WORK_MAP,
} from '../data';
import type { FilmLanguageCategory } from '../types/cinema';
import { useAcademy } from '../context/AcademyContext';
import { LanguageDiagram } from '../components/LanguageDiagram';
import { EntityNotesSection, StudyActionBar } from '../components/StudyControls';
import { ReferenceList } from '../components/ReferenceList';

const CATS: ('all' | FilmLanguageCategory)[] = [
  'all',
  'cinematography',
  'editing',
  'visual',
  'sound',
  'narrative',
];

export const LanguageListPage: React.FC = () => {
  const { progress } = useAcademy();
  const [cat, setCat] = useState<'all' | FilmLanguageCategory>('all');
  const list = cat === 'all' ? LANGUAGE_LESSONS : LANGUAGE_LESSONS.filter((l) => l.category === cat);
  const doneCount = LANGUAGE_LESSONS.filter((l) => progress[`language:${l.id}`]?.completed).length;

  return (
    <div>
      <section className="editorial-hero">
        <span className="kicker">ARTISTIC DIMENSION · 电影艺术语言课程</span>
        <h1 className="display-title">零基础电影语言课（{LANGUAGE_LESSONS.length} 讲）</h1>
        <p className="lead-copy">
          涵盖摄影与镜头、剪辑、视觉艺术、声音与叙事五大模块。每个知识点均配通俗讲解、原创原理示意图、经典电影案例与观影拉片方法。
        </p>
        <div style={{ marginTop: 14, maxWidth: 420 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, color: 'var(--ink-secondary)', marginBottom: 6 }}>
            <span>电影语言已掌握：{doneCount} / {LANGUAGE_LESSONS.length} 讲</span>
            <span>{Math.round((doneCount / LANGUAGE_LESSONS.length) * 100)}%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${(doneCount / LANGUAGE_LESSONS.length) * 100}%` }} />
          </div>
        </div>
      </section>

      <div className="pill-tabs">
        {CATS.map((c) => (
          <button
            key={c}
            type="button"
            className={`pill-tab ${cat === c ? 'active' : ''}`}
            onClick={() => setCat(c)}
          >
            {c === 'all' ? `全部（${LANGUAGE_LESSONS.length}）` : LANGUAGE_CATEGORY_LABEL[c]}
          </button>
        ))}
      </div>

      <div className="archive-grid-3">
        {list.map((l) => {
          const done = Boolean(progress[`language:${l.id}`]?.completed);
          return (
            <Link key={l.id} to={`/language/${l.id}`} className="card-link">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span className="tag tag-gold">{l.categoryLabel}</span>
                {done && (
                  <span className="tag tag-green">
                    <CheckCircle2 size={11} /> 已学
                  </span>
                )}
              </div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 18.5, margin: '4px 0 2px' }}>{l.titleZh}</h2>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--ink-muted)', marginBottom: 8 }}>{l.termEn}</div>
              <p style={{ margin: '0 0 10px', fontSize: 13.5, color: 'var(--ink-secondary)', flex: 1 }}>
                {l.plainExplanation}
              </p>
              <div style={{ fontSize: 12.5, color: 'var(--gold)' }}>查看原理图解与案例 →</div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export const LanguageDetailPage: React.FC = () => {
  const { lessonId } = useParams();
  const lesson = lessonId ? LANGUAGE_MAP.get(lessonId) : undefined;
  const { recordStudyVisit } = useAcademy();

  useEffect(() => {
    if (!lesson) return;
    recordStudyVisit({
      route: `/language/${lesson.id}`,
      title: `电影语言 · ${lesson.titleZh}（${lesson.termEn}）`,
      subtitle: lesson.categoryLabel,
      entityType: 'language',
      entityId: lesson.id,
    });
  }, [lesson, recordStudyVisit]);

  if (!lesson) {
    return (
      <div className="panel">
        <h2>未找到该电影语言课程</h2>
        <Link to="/language" className="btn">返回电影语言列表</Link>
      </div>
    );
  }

  const idx = LANGUAGE_LESSONS.findIndex((l) => l.id === lesson.id);
  const prev = idx > 0 ? LANGUAGE_LESSONS[idx - 1] : undefined;
  const next = idx < LANGUAGE_LESSONS.length - 1 ? LANGUAGE_LESSONS[idx + 1] : undefined;

  return (
    <article>
      <section className="editorial-hero">
        <span className="kicker">FILM LANGUAGE · {lesson.categoryLabel}</span>
        <h1 className="display-title">
          {lesson.titleZh} <span style={{ fontSize: '0.6em', color: 'var(--ink-muted)', fontWeight: 400 }}>{lesson.termEn}</span>
        </h1>
        <p className="lead-copy">{lesson.plainExplanation}</p>
        <StudyActionBar
          entityType="language"
          entityId={lesson.id}
          title={`${lesson.titleZh}（${lesson.termEn}）`}
          route={`/language/${lesson.id}`}
          completableType="language"
        />
      </section>

      <LanguageDiagram type={lesson.diagramType} title={`${lesson.titleZh} (${lesson.termEn})`} />

      <div className="article-body">
        <h2>核心要点</h2>
        <ul>
          {lesson.keyPoints.map((kp, i) => <li key={i}>{kp}</li>)}
        </ul>

        <h2>经典电影案例</h2>
        <div className="archive-grid-2">
          {lesson.examples.map((ex, i) => {
            const w = WORK_MAP.get(ex.workId);
            return (
              <div key={i} className="panel">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 16 }}>《{ex.workTitle}》</strong>
                  {w && <Link to={`/works/${w.id}`} className="section-more">作品档案 →</Link>}
                </div>
                <p style={{ margin: 0, fontSize: 14 }}>{ex.analysis}</p>
              </div>
            );
          })}
        </div>

        <div className="panel-gold" style={{ marginTop: 20 }}>
          <h3 style={{ marginTop: 0, color: 'var(--gold-bright)' }}>观影欣赏练习方法</h3>
          <p style={{ margin: '0 0 8px' }}>{lesson.howToAppreciate}</p>
          <p style={{ margin: 0, color: 'var(--ink-primary)' }}><strong>本节总结：</strong>{lesson.summary}</p>
        </div>
      </div>

      <ReferenceList items={lesson.references} />
      <EntityNotesSection entityType="language" entityId={lesson.id} entityTitle={lesson.titleZh} route={`/language/${lesson.id}`} />

      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginTop: 24 }}>
        {prev ? <Link to={`/language/${prev.id}`} className="btn"><ArrowLeft size={14} /> 上一讲：{prev.titleZh}</Link> : <span />}
        {next ? <Link to={`/language/${next.id}`} className="btn btn-primary">下一讲：{next.titleZh} <ArrowRight size={14} /></Link> : null}
      </div>
    </article>
  );
};
