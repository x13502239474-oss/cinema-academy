import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CalendarClock, CheckCircle2 } from 'lucide-react';
import { INDUSTRY_COMPILED_DATE, INDUSTRY_LESSONS, INDUSTRY_MAP } from '../data';
import type { IndustryLesson } from '../types/cinema';
import { useAcademy } from '../context/AcademyContext';
import { EntityNotesSection, StudyActionBar } from '../components/StudyControls';
import { ReferenceList } from '../components/ReferenceList';

const GROUPS: { key: 'all' | IndustryLesson['group']; label: string }[] = [
  { key: 'all', label: `全部 ${INDUSTRY_LESSONS.length} 讲` },
  { key: 'system', label: '制度与流程' },
  { key: 'market', label: '市场、发行与短剧' },
  { key: 'festivals', label: '影展与奖项' },
  { key: 'digital_future', label: '流媒体、特效与 AI' },
];

export const IndustryListPage: React.FC = () => {
  const { progress } = useAcademy();
  const [group, setGroup] = useState<'all' | IndustryLesson['group']>('all');
  const list = group === 'all' ? INDUSTRY_LESSONS : INDUSTRY_LESSONS.filter((i) => i.group === group);

  return (
    <div>
      <section className="editorial-hero">
        <span className="kicker">CONTEMPORARY FILM INDUSTRY · 当代影视工业</span>
        <h1 className="display-title">当代影视工业与商业机制（18 讲）</h1>
        <p className="lead-copy">
          从好莱坞大制片厂、融资分账、国际三大影展，到 Netflix 流媒体模式、中国网络电影与微短剧、海外竖屏短剧、虚拟拍摄和 AI 辅助创作。所有当代发展条目均标明资料整理日期，不伪装为实时资讯。
        </p>
        <div className="tag-row" style={{ marginTop: 12 }}>
          <span className="tag tag-gold">
            <CalendarClock size={12} /> 资料整理日期：{INDUSTRY_COMPILED_DATE}（纯静态结构化数据，支持手动更新）
          </span>
        </div>
      </section>

      <div className="pill-tabs">
        {GROUPS.map((g) => (
          <button
            key={g.key}
            type="button"
            className={`pill-tab ${group === g.key ? 'active' : ''}`}
            onClick={() => setGroup(g.key)}
          >
            {g.label}
          </button>
        ))}
      </div>

      <div className="archive-grid-3">
        {list.map((item) => {
          const done = Boolean(progress[`industry:${item.id}`]?.completed);
          return (
            <Link key={item.id} to={`/industry/${item.id}`} className="card-link">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span className="tag">{String(item.order).padStart(2, '0')} · {item.groupLabel}</span>
                {done && <span className="tag tag-green"><CheckCircle2 size={11} /> 已学</span>}
              </div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 18, margin: '4px 0 2px' }}>{item.titleZh}</h2>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--ink-muted)', marginBottom: 8 }}>{item.titleEn}</div>
              <p style={{ margin: '0 0 10px', fontSize: 13.5, color: 'var(--ink-secondary)', flex: 1 }}>{item.summary}</p>
              <div style={{ fontSize: 11.5, color: 'var(--ink-dim)' }}>整理日期：{item.compiledDate}</div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export const IndustryDetailPage: React.FC = () => {
  const { industryId } = useParams();
  const item = industryId ? INDUSTRY_MAP.get(industryId) : undefined;
  const { recordStudyVisit } = useAcademy();

  useEffect(() => {
    if (!item) return;
    recordStudyVisit({
      route: `/industry/${item.id}`,
      title: `影视工业 · ${item.titleZh}`,
      subtitle: `${item.groupLabel} · 整理于 ${item.compiledDate}`,
      entityType: 'industry',
      entityId: item.id,
    });
  }, [item, recordStudyVisit]);

  if (!item) {
    return (
      <div className="panel">
        <h2>未找到对应工业专题</h2>
        <Link to="/industry" className="btn">返回当代影视工业</Link>
      </div>
    );
  }

  return (
    <article>
      <section className="editorial-hero">
        <span className="kicker">
          INDUSTRY MODULE {String(item.order).padStart(2, '0')} · {item.groupLabel} · 整理日期：{item.compiledDate}
        </span>
        <h1 className="display-title">{item.titleZh}</h1>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--ink-muted)', marginBottom: 12 }}>{item.titleEn}</div>
        <p className="lead-copy">{item.summary}</p>
        <StudyActionBar
          entityType="industry"
          entityId={item.id}
          title={item.titleZh}
          route={`/industry/${item.id}`}
          completableType="industry"
        />
      </section>

      <div className="article-body">
        <h2>核心机制与行业要点</h2>
        <ul>
          {item.coreMechanisms.map((m, i) => <li key={i}>{m}</li>)}
        </ul>

        <div className="archive-grid-2">
          <div className="panel">
            <h3 style={{ marginTop: 0, color: 'var(--gold-bright)' }}>历史演变</h3>
            <p style={{ marginBottom: 0 }}>{item.historicalContext}</p>
          </div>
          <div className="panel">
            <h3 style={{ marginTop: 0, color: 'var(--gold-bright)' }}>当代发展（截至 {item.compiledDate}）</h3>
            <p style={{ marginBottom: 0 }}>{item.contemporaryTrends}</p>
          </div>
        </div>

        <h2>观察与阅读提示</h2>
        <p>{item.caseNotes}</p>

        <div className="panel-gold">
          <strong>零基础要点：</strong>{item.beginnerTakeaway}
        </div>
      </div>

      <ReferenceList
        items={item.references}
        note={`本页数据静态整理于 ${item.compiledDate}，供建立行业框架参考，不代表实时市场快讯；如需更新请编辑 src/data/industryLessons.ts。`}
      />
      <EntityNotesSection entityType="industry" entityId={item.id} entityTitle={item.titleZh} route={`/industry/${item.id}`} />
    </article>
  );
};
