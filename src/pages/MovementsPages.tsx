import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, GitBranch } from 'lucide-react';
import {
  COUNTRY_MAP,
  DIRECTOR_MAP,
  MOVEMENTS,
  MOVEMENT_MAP,
  WORK_MAP,
} from '../data';
import { EntityNotesSection, StudyActionBar } from '../components/StudyControls';
import { ReferenceList } from '../components/ReferenceList';

export const MovementsListPage: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('french-new-wave');
  const selected = MOVEMENT_MAP.get(selectedId) ?? MOVEMENTS[0];

  const connectedIds = new Set<string>([selected.id]);
  selected.relations.forEach((r) => connectedIds.add(r.targetId));
  MOVEMENTS.forEach((m) => {
    if (m.relations.some((r) => r.targetId === selected.id)) {
      connectedIds.add(m.id);
    }
  });

  // Deduplicate undirected/directed visual edges
  const edges: { from: string; to: string; type: string; key: string }[] = [];
  const seen = new Set<string>();
  MOVEMENTS.forEach((m) => {
    m.relations.forEach((rel) => {
      const target = MOVEMENT_MAP.get(rel.targetId);
      if (!target) return;
      const key = [m.id, target.id].sort().join('--');
      if (seen.has(key)) return;
      seen.add(key);
      edges.push({ from: m.id, to: target.id, type: rel.type, key });
    });
  });

  return (
    <div>
      <section className="editorial-hero">
        <span className="kicker">FILM MOVEMENTS · 18 ARTISTIC WAVES</span>
        <h1 className="display-title">世界电影运动与流派关系图谱</h1>
        <p className="lead-copy">
          电影运动处于“时间 × 地域 × 美学”的交汇点。点击下方图谱中的任意流派节点，即可高亮它与前后时代其他流派之间的承袭、反叛与平行关系。
        </p>
      </section>

      {/* Interactive SVG Relationship Graph */}
      <div className="panel" style={{ marginBottom: 24, overflowX: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, color: 'var(--gold-bright)' }}>
            <GitBranch size={16} />
            <span>流派影响关系交互图谱（左→右按历史演进排列）</span>
          </div>
          <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
            点击节点查看关联说明 · 双击或点右侧按钮进入流派详情
          </div>
        </div>

        <svg viewBox="0 0 1110 565" style={{ width: '100%', minWidth: 740, height: 'auto', display: 'block', background: '#060A14', borderRadius: 6 }}>
          {/* Era Column Guides */}
          {[
            { x: 110, label: '1920s 默片先锋' },
            { x: 295, label: '1940–50s 战后写实' },
            { x: 470, label: '1960s 全球新浪潮' },
            { x: 645, label: '1967–84 新浪潮扩散' },
            { x: 820, label: '1980s 亚洲与伊朗' },
            { x: 990, label: '1990s– 世纪之交' },
          ].map((col) => (
            <g key={col.label}>
              <line x1={col.x} y1={34} x2={col.x} y2={548} stroke="rgba(148,163,184,0.12)" strokeDasharray="4 4" />
              <text x={col.x} y={24} textAnchor="middle" fill="#8494AC" fontSize="11.5" fontFamily="monospace">
                {col.label}
              </text>
            </g>
          ))}

          {/* Edges */}
          {edges.map((e) => {
            const a = MOVEMENT_MAP.get(e.from);
            const b = MOVEMENT_MAP.get(e.to);
            if (!a || !b) return null;
            const highlighted = e.from === selected.id || e.to === selected.id;
            return (
              <line
                key={e.key}
                x1={a.graphPos.x}
                y1={a.graphPos.y}
                x2={b.graphPos.x}
                y2={b.graphPos.y}
                stroke={highlighted ? '#E8CA82' : 'rgba(148,163,184,0.22)'}
                strokeWidth={highlighted ? 2.4 : 1.1}
                strokeDasharray={e.type === 'parallel' ? '5 4' : undefined}
              />
            );
          })}

          {/* Nodes */}
          {MOVEMENTS.map((m) => {
            const isSelected = m.id === selected.id;
            const isConnected = connectedIds.has(m.id);
            return (
              <g
                key={m.id}
                onClick={() => setSelectedId(m.id)}
                style={{ cursor: 'pointer' }}
                role="button"
                tabIndex={0}
                aria-label={`选择流派 ${m.nameZh}`}
              >
                <rect
                  x={m.graphPos.x - 74}
                  y={m.graphPos.y - 24}
                  width={148}
                  height={48}
                  rx={6}
                  fill={isSelected ? '#D4AF5F' : isConnected ? '#172540' : '#0B1221'}
                  stroke={isSelected ? '#FFF4D2' : isConnected ? '#D4AF5F' : 'rgba(148,163,184,0.28)'}
                  strokeWidth={isSelected ? 2 : 1.2}
                  opacity={isConnected ? 1 : 0.45}
                />
                <text
                  x={m.graphPos.x}
                  y={m.graphPos.y - 3}
                  textAnchor="middle"
                  fill={isSelected ? '#060A14' : '#F1F5FA'}
                  fontSize="12.5"
                  fontWeight="700"
                >
                  {m.nameZh}
                </text>
                <text
                  x={m.graphPos.x}
                  y={m.graphPos.y + 14}
                  textAnchor="middle"
                  fill={isSelected ? '#1E293B' : '#94A3B8'}
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {m.yearStart}–{m.yearEnd}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Selected Node Quick Inspector */}
        <div className="panel-gold" style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
          <div style={{ maxWidth: 760 }}>
            <div className="kicker">{selected.era} · {selected.regionLabel}</div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 19, margin: '4px 0 6px' }}>
              {selected.nameZh}（{selected.nameEn}）
            </h3>
            <p style={{ margin: '0 0 8px', fontSize: 13.8, color: 'var(--ink-secondary)' }}>
              {selected.corePhilosophy}
            </p>
            <div className="tag-row">
              {selected.relations.map((rel) => {
                const target = MOVEMENT_MAP.get(rel.targetId);
                return target ? (
                  <span key={rel.targetId} className="tag tag-gold">
                    {rel.type === 'influenced_by' ? '受启发于' : rel.type === 'influenced' ? '影响了' : '同期呼应'}：{target.nameZh}
                  </span>
                ) : null;
              })}
            </div>
          </div>
          <Link to={`/movements/${selected.id}`} className="btn btn-primary">
            进入完整流派档案 <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      {/* All 18 Movement Cards */}
      <div className="archive-grid-3">
        {MOVEMENTS.map((m) => (
          <Link key={m.id} to={`/movements/${m.id}`} className="card-link">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: 'var(--gold)', fontFamily: 'var(--font-mono)', marginBottom: 4 }}>
              <span>{m.era}</span>
              <span>{m.regionLabel}</span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 18, margin: '2px 0 3px' }}>{m.nameZh}</h2>
            <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 8 }}>{m.nameOriginal}</div>
            <p style={{ margin: '0 0 10px', fontSize: 13.4, color: 'var(--ink-secondary)', flex: 1 }}>
              {m.corePhilosophy}
            </p>
            <div className="tag-row">
              {m.workIds.slice(0, 2).map((wid) => {
                const w = WORK_MAP.get(wid);
                return w ? <span key={wid} className="tag">《{w.titleZh}》</span> : null;
              })}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export const MovementDetailPage: React.FC = () => {
  const { movementId } = useParams();
  const mov = movementId ? MOVEMENT_MAP.get(movementId) : undefined;

  if (!mov) {
    return (
      <div className="panel">
        <h2>未找到该电影流派</h2>
        <Link to="/movements" className="btn">返回电影流派图谱</Link>
      </div>
    );
  }

  return (
    <article>
      <section className="editorial-hero">
        <span className="kicker">FILM MOVEMENT · {mov.era} · {mov.regionLabel}</span>
        <h1 className="display-title">{mov.nameZh}</h1>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--ink-muted)', marginBottom: 12 }}>
          {mov.nameOriginal} · {mov.nameEn}
        </div>
        <p className="lead-copy">{mov.corePhilosophy}</p>
        <div className="tag-row" style={{ marginTop: 12 }}>
          {mov.countryIds.map((cid) => {
            const c = COUNTRY_MAP.get(cid);
            return c ? <Link key={cid} to={`/countries/${c.id}`} className="tag tag-gold">关联国别：{c.nameZh}</Link> : null;
          })}
        </div>
        <StudyActionBar entityType="movement" entityId={mov.id} title={mov.nameZh} route={`/movements/${mov.id}`} />
      </section>

      <div className="article-body">
        <h2>社会历史背景</h2>
        <p>{mov.socialBackground}</p>

        <h2>核心艺术手法</h2>
        <ul>
          {mov.artisticTechniques.map((t, i) => <li key={i}>{t}</li>)}
        </ul>

        <h2>代表人物</h2>
        <div className="tag-row" style={{ marginBottom: 16 }}>
          {mov.directorIds.map((did) => {
            const d = DIRECTOR_MAP.get(did);
            return d ? <Link key={did} to={`/directors/${d.id}`} className="btn">{d.nameZh}</Link> : null;
          })}
        </div>

        <h2>代表作品</h2>
        <div className="archive-grid-3" style={{ marginBottom: 16 }}>
          {mov.workIds.map((wid) => {
            const w = WORK_MAP.get(wid);
            return w ? (
              <Link key={wid} to={`/works/${w.id}`} className="card-link">
                <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 15.5 }}>{w.titleZh}</strong>
                <span style={{ fontSize: 12, color: 'var(--ink-muted)', margin: '3px 0 6px' }}>
                  {w.year} · {w.directorNames[0]}
                </span>
                <span style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>{w.synopsis}</span>
              </Link>
            ) : null;
          })}
        </div>

        <h2>历史影响</h2>
        <p>{mov.historicalImpact}</p>

        <h2>与其他电影流派的关系</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {mov.relations.map((rel) => {
            const target = MOVEMENT_MAP.get(rel.targetId);
            if (!target) return null;
            return (
              <Link key={rel.targetId} to={`/movements/${target.id}`} className="card-link">
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 4 }}>
                  <span className="tag tag-gold">
                    {rel.type === 'influenced_by' ? '源头与启发' : rel.type === 'influenced' ? '深远影响' : '同期平行'}
                  </span>
                  <strong>{target.nameZh}（{target.era}）</strong>
                </div>
                <span style={{ fontSize: 13.5, color: 'var(--ink-secondary)' }}>{rel.note}</span>
              </Link>
            );
          })}
        </div>
      </div>

      <ReferenceList items={mov.references} />
      <EntityNotesSection entityType="movement" entityId={mov.id} entityTitle={mov.nameZh} route={`/movements/${mov.id}`} />
    </article>
  );
};
