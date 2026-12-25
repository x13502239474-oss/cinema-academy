import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Target } from 'lucide-react';
import {
  CURRICULUM,
  CURRICULUM_MAP,
  DIRECTOR_MAP,
  TIER_META,
  WORK_MAP,
} from '../data';
import type { CourseTier } from '../types/cinema';
import { useAcademy } from '../context/AcademyContext';
import { EntityNotesSection, StudyActionBar } from '../components/StudyControls';
import { ReferenceList } from '../components/ReferenceList';

const TIERS: CourseTier[] = ['foundation', 'beginner', 'intermediate', 'advanced'];

export const CoursesListPage: React.FC = () => {
  const { progress } = useAcademy();
  const [tierFilter, setTierFilter] = useState<'all' | CourseTier>('all');
  const doneCount = CURRICULUM.filter((c) => progress[`course:${c.id}`]?.completed).length;

  const visibleTiers = tierFilter === 'all' ? TIERS : [tierFilter];

  return (
    <div>
      <section className="editorial-hero">
        <span className="kicker">STRUCTURED CURRICULUM · 四阶电影艺术学习路线</span>
        <h1 className="display-title">系统自学课程（{CURRICULUM.length} 节）</h1>
        <p className="lead-copy">
          拒绝题海刷题和机械考试，以循序渐进的讲解、历史语境、经典拉片案例与反思练习，带你从「零基础入门」稳步进阶至建立自己的个人电影史视角。
        </p>
        <div style={{ marginTop: 14, maxWidth: 440 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, color: 'var(--ink-secondary)', marginBottom: 6 }}>
            <span>体系课程完成进度：{doneCount} / {CURRICULUM.length} 节</span>
            <span>{Math.round((doneCount / CURRICULUM.length) * 100)}%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${(doneCount / CURRICULUM.length) * 100}%` }} />
          </div>
        </div>
      </section>

      <div className="pill-tabs">
        <button type="button" className={`pill-tab ${tierFilter === 'all' ? 'active' : ''}`} onClick={() => setTierFilter('all')}>
          全部四阶段
        </button>
        {TIERS.map((t) => (
          <button key={t} type="button" className={`pill-tab ${tierFilter === t ? 'active' : ''}`} onClick={() => setTierFilter(t)}>
            {TIER_META[t].label}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        {visibleTiers.map((tier) => {
          const items = CURRICULUM.filter((c) => c.tier === tier);
          const tierDone = items.filter((c) => progress[`course:${c.id}`]?.completed).length;
          return (
            <section key={tier}>
              <div className="section-header" style={{ marginTop: 6 }}>
                <div>
                  <h2 className="section-title">{TIER_META[tier].label}</h2>
                  <p style={{ margin: '4px 0 0', fontSize: 13.5, color: 'var(--ink-muted)' }}>{TIER_META[tier].desc}</p>
                </div>
                <span className="tag tag-gold">{tierDone} / {items.length} 完成</span>
              </div>
              <div className="archive-grid-3">
                {items.map((c) => {
                  const done = Boolean(progress[`course:${c.id}`]?.completed);
                  return (
                    <Link key={c.id} to={`/courses/${c.id}`} className="card-link">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <span className="kicker">LESSON 0{c.order}</span>
                        {done ? (
                          <span className="tag tag-green"><CheckCircle2 size={11} /> 已完成</span>
                        ) : (
                          <span style={{ fontSize: 11.5, color: 'var(--ink-dim)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <Clock size={11} /> {c.durationMinutes} 分钟
                          </span>
                        )}
                      </div>
                      <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 17, margin: '4px 0 4px' }}>{c.title}</h3>
                      <div style={{ fontSize: 12.5, color: 'var(--gold)', marginBottom: 8 }}>{c.subtitle}</div>
                      <p style={{ margin: 0, fontSize: 13.3, color: 'var(--ink-secondary)', flex: 1 }}>{c.summary}</p>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};

export const CourseDetailPage: React.FC = () => {
  const { courseId } = useParams();
  const course = courseId ? CURRICULUM_MAP.get(courseId) : undefined;
  const { recordStudyVisit } = useAcademy();

  useEffect(() => {
    if (!course) return;
    recordStudyVisit({
      route: `/courses/${course.id}`,
      title: `${course.tierLabel} · ${course.title}`,
      subtitle: course.subtitle,
      entityType: 'course',
      entityId: course.id,
    });
  }, [course, recordStudyVisit]);

  if (!course) {
    return (
      <div className="panel">
        <h2>未找到对应课程</h2>
        <Link to="/courses" className="btn">返回课程体系</Link>
      </div>
    );
  }

  const nextCourse = course.nextLessonId ? CURRICULUM_MAP.get(course.nextLessonId) : undefined;

  return (
    <article>
      <section className="editorial-hero">
        <span className="kicker">
          {course.tierLabel} · LESSON 0{course.order} · 约 {course.durationMinutes} 分钟
        </span>
        <h1 className="display-title">{course.title}</h1>
        <p className="lead-copy">{course.subtitle}</p>
        <StudyActionBar
          entityType="course"
          entityId={course.id}
          title={course.title}
          route={`/courses/${course.id}`}
          completableType="course"
        />
      </section>

      <div className="article-body">
        {/* 1. 课程目标 */}
        <div className="panel-gold">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--gold-bright)', fontWeight: 600, marginBottom: 8 }}>
            <Target size={16} /> 1. 本节课程目标
          </div>
          <ul style={{ margin: 0 }}>
            {course.objectives.map((o, i) => <li key={i}>{o}</li>)}
          </ul>
        </div>

        {/* 2. 核心概念 */}
        <h2>2. 核心概念（中英对照）</h2>
        <div className="archive-grid-3">
          {course.coreConcepts.map((cc, i) => (
            <div key={i} className="panel" style={{ padding: 14 }}>
              <strong style={{ fontSize: 15.5, color: 'var(--gold-bright)' }}>{cc.term}</strong>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--ink-muted)', marginBottom: 6 }}>
                {cc.termEn}
              </div>
              <p style={{ margin: 0, fontSize: 13.5 }}>{cc.brief}</p>
            </div>
          ))}
        </div>

        {/* 3. 通俗讲解 */}
        <h2>3. 通俗讲解</h2>
        {course.plainExplanation.map((para, i) => <p key={i}>{para}</p>)}

        {/* 4. 历史背景 */}
        <h2>4. 历史背景</h2>
        <p>{course.historicalContext}</p>

        {/* 5. 经典案例 */}
        <h2>5. 经典案例拆解</h2>
        <div className="archive-grid-2">
          {course.classicCases.map((cs) => (
            <Link key={cs.workId} to={`/works/${cs.workId}`} className="card-link">
              <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 16 }}>《{cs.title}》</strong>
              <span style={{ fontSize: 13.5, color: 'var(--ink-secondary)', marginTop: 4 }}>{cs.focus}</span>
            </Link>
          ))}
        </div>

        {/* 6. 相关导演与作品及延伸模块 */}
        <h2>6. 相关导演、作品与学院延伸入口</h2>
        <div className="tag-row" style={{ marginBottom: 12 }}>
          {course.relatedDirectorIds.map((did) => {
            const d = DIRECTOR_MAP.get(did);
            return d ? <Link key={did} to={`/directors/${d.id}`} className="btn">导演：{d.nameZh}</Link> : null;
          })}
          {course.relatedWorkIds.map((wid) => {
            const w = WORK_MAP.get(wid);
            return w ? <Link key={wid} to={`/works/${w.id}`} className="btn btn-subtle">作品：《{w.titleZh}》</Link> : null;
          })}
        </div>
        <div className="tag-row">
          {course.relatedLinks.map((lnk) => (
            <Link key={lnk.to} to={lnk.to} className="tag tag-gold">延伸专题：{lnk.label} →</Link>
          ))}
        </div>

        {/* 7. 本节总结 */}
        <div className="panel" style={{ marginTop: 22, borderLeft: '3px solid var(--gold)' }}>
          <h3 style={{ marginTop: 0, color: 'var(--gold-bright)' }}>7. 本节总结</h3>
          <p style={{ marginBottom: 0, color: 'var(--ink-primary)' }}>{course.summary}</p>
        </div>
      </div>

      <ReferenceList items={course.references} />
      <EntityNotesSection entityType="course" entityId={course.id} entityTitle={course.title} route={`/courses/${course.id}`} />

      {/* 8. 下一节课程 */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
        <Link to="/courses" className="btn btn-subtle">返回全部课程目录</Link>
        {nextCourse ? (
          <Link to={`/courses/${nextCourse.id}`} className="btn btn-primary">
            8. 下一节课程：{nextCourse.title} <ArrowRight size={15} />
          </Link>
        ) : (
          <Link to="/library" className="btn btn-primary">
            恭喜完成全部 24 节体系课 · 查看个人成就 <ArrowRight size={15} />
          </Link>
        )}
      </div>
    </article>
  );
};
