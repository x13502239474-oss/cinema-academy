import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { COUNTRIES, HISTORY_CHAPTERS, MOVEMENTS, WORKS } from '../data';
import { useAcademy } from '../context/AcademyContext';

const ERA_COLUMNS = [
  { key: 'early', label: '1895–1929', sub: '默片与先锋', min: 1895, max: 1929 },
  { key: 'classic', label: '1930–1959', sub: '有声与黄金时代', min: 1930, max: 1959 },
  { key: 'modern', label: '1960–1989', sub: '新浪潮与亚洲崛起', min: 1960, max: 1989 },
  { key: 'global', label: '1990–2026', sub: '独立、数字与全球化', min: 1990, max: 2030 },
];

const REGION_ROWS = [
  { key: 'usa', label: '美国与北美', ids: ['usa', 'mexico', 'brazil'] },
  { key: 'europe', label: '欧洲与北欧', ids: ['france', 'uk', 'italy', 'germany', 'ussr-russia', 'spain', 'nordic'] },
  { key: 'chinese', label: '华语电影三地', ids: ['china-mainland', 'hong-kong', 'taiwan'] },
  { key: 'asia', label: '日韩、印度与伊朗', ids: ['japan', 'south-korea', 'india', 'iran'] },
];

export const AtlasPage: React.FC = () => {
  const { watchRecords, progress } = useAcademy();
  const [selectedCell, setSelectedCell] = useState<{ era: string; region: string }>({
    era: 'modern',
    region: 'europe',
  });

  const cellData = useMemo(() => {
    const map = new Map<string, { works: typeof WORKS; watched: number; movements: typeof MOVEMENTS }>();
    REGION_ROWS.forEach((row) => {
      ERA_COLUMNS.forEach((col) => {
        const works = WORKS.filter(
          (w) => row.ids.includes(w.countryId) && w.year >= col.min && w.year <= col.max
        );
        const watched = works.filter((w) => watchRecords[w.id]?.status === 'watched').length;
        const movements = MOVEMENTS.filter(
          (m) =>
            m.countryIds.some((cid) => row.ids.includes(cid)) &&
            m.yearEnd >= col.min &&
            m.yearStart <= col.max
        );
        map.set(`${row.key}:${col.key}`, { works, watched, movements });
      });
    });
    return map;
  }, [watchRecords]);

  const activeData = cellData.get(`${selectedCell.region}:${selectedCell.era}`);
  const activeEra = ERA_COLUMNS.find((c) => c.key === selectedCell.era)!;
  const activeRegion = REGION_ROWS.find((r) => r.key === selectedCell.region)!;

  const watchedTotal = Object.values(watchRecords).filter((r) => r.status === 'watched').length;
  const chaptersDone = HISTORY_CHAPTERS.filter((c) => progress[`chapter:${c.id}`]?.completed).length;

  return (
    <div>
      <section className="editorial-hero">
        <span className="kicker">
          <Compass size={14} /> THREE-DIMENSIONAL KNOWLEDGE ATLAS · 三维知识地图
        </span>
        <h1 className="display-title">历史（何时）× 地域（何地）× 艺术（如何表达）</h1>
        <p className="lead-copy">
          这是 Cinema Academy 最核心的学习罗盘：横轴是百年电影时间演进，纵轴是全球主要电影文化板块，每个交汇格里凝聚着那个时空诞生的电影运动与代表作品，并实时点亮你的个人观影与学习足迹。
        </p>
        <div className="tag-row" style={{ marginTop: 12 }}>
          <span className="tag tag-gold">电影史章节已学：{chaptersDone} / {HISTORY_CHAPTERS.length}</span>
          <span className="tag tag-green">已观影点亮坐标：{watchedTotal} / {WORKS.length} 部</span>
          <span className="tag">覆盖国别：{COUNTRIES.length} 个国家与地区</span>
        </div>
      </section>

      {/* Interactive Matrix */}
      <div className="panel" style={{ overflowX: 'auto', marginBottom: 24 }}>
        <table style={{ width: '100%', minWidth: 660, borderCollapse: 'separate', borderSpacing: 8 }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', padding: '8px 10px', color: 'var(--ink-muted)', fontSize: 12.5 }}>
                地域 \ 历史时期
              </th>
              {ERA_COLUMNS.map((col) => (
                <th key={col.key} style={{ textAlign: 'left', padding: '8px 10px' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--gold)' }}>{col.label}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-secondary)', fontWeight: 500 }}>{col.sub}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {REGION_ROWS.map((row) => (
              <tr key={row.key}>
                <td style={{ padding: '10px', fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: 14.5, verticalAlign: 'top', width: 150 }}>
                  {row.label}
                </td>
                {ERA_COLUMNS.map((col) => {
                  const data = cellData.get(`${row.key}:${col.key}`)!;
                  const isSelected = selectedCell.region === row.key && selectedCell.era === col.key;
                  const pct = data.works.length > 0 ? Math.round((data.watched / data.works.length) * 100) : 0;
                  return (
                    <td key={col.key} style={{ verticalAlign: 'top' }}>
                      <button
                        type="button"
                        onClick={() => setSelectedCell({ region: row.key, era: col.key })}
                        style={{
                          width: '100%',
                          textAlign: 'left',
                          cursor: 'pointer',
                          padding: 12,
                          borderRadius: 6,
                          border: `1px solid ${isSelected ? 'var(--gold)' : 'var(--line-subtle)'}`,
                          background: isSelected
                            ? 'rgba(212, 175, 95, 0.16)'
                            : data.watched > 0
                              ? 'rgba(78, 174, 133, 0.10)'
                              : 'var(--bg-navy)',
                          minHeight: 92,
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                          <strong style={{ color: 'var(--ink-primary)' }}>{data.works.length} 部作品</strong>
                          <span style={{ color: data.watched > 0 ? '#7ee0b6' : 'var(--ink-dim)', fontFamily: 'var(--font-mono)' }}>
                            已看 {data.watched}
                          </span>
                        </div>
                        <div className="progress-track" style={{ height: 4, marginBottom: 8 }}>
                          <div className="progress-fill" style={{ width: `${pct}%` }} />
                        </div>
                        <div style={{ fontSize: 11.5, color: 'var(--gold-bright)', lineHeight: 1.4 }}>
                          {data.movements.length > 0
                            ? data.movements.map((m) => m.nameZh).join(' · ')
                            : '类型片与作者个人脉络'}
                        </div>
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Selected Cell Inspector */}
      {activeData && (
        <div className="panel-gold">
          <div className="kicker">
            SELECTED INTERSECTION · {activeRegion.label} × {activeEra.label}（{activeEra.sub}）
          </div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 21, margin: '8px 0 12px' }}>
            该时空坐标下的流派与代表片目（共 {activeData.works.length} 部，已看 {activeData.watched} 部）
          </h2>

          {activeData.movements.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 13, color: 'var(--ink-muted)', marginBottom: 6 }}>艺术流派与电影运动：</div>
              <div className="tag-row">
                {activeData.movements.map((m) => (
                  <Link key={m.id} to={`/movements/${m.id}`} className="btn btn-active">
                    {m.nameZh}（{m.era}）
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="archive-grid-3">
            {activeData.works.slice(0, 18).map((w) => {
              const watched = watchRecords[w.id]?.status === 'watched';
              return (
                <Link key={w.id} to={`/works/${w.id}`} className="card-link">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--gold)' }}>{w.year}</span>
                    {watched && <span className="tag tag-green" style={{ fontSize: 10 }}>已看</span>}
                  </div>
                  <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 15.5, margin: '3px 0' }}>《{w.titleZh}》</strong>
                  <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                    {w.countryLabel} · {w.directorNames[0]}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
