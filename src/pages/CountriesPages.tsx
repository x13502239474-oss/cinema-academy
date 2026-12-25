import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Globe2 } from 'lucide-react';
import {
  COUNTRIES,
  COUNTRY_MAP,
  DIRECTOR_MAP,
  MOVEMENT_MAP,
  WORK_MAP,
  directorsByCountry,
  worksByCountry,
} from '../data';
import { EntityNotesSection, StudyActionBar } from '../components/StudyControls';
import { ReferenceList } from '../components/ReferenceList';

const REGION_TABS = [
  { key: 'all', label: '全部 17 地区' },
  { key: 'east_asia', label: '东亚华语与日韩' },
  { key: 'europe', label: '欧洲与北欧' },
  { key: 'americas', label: '美洲' },
  { key: 'south_west_asia', label: '南亚与西亚' },
] as const;

export const CountriesListPage: React.FC = () => {
  const [region, setRegion] = useState<string>('all');
  const [activeId, setActiveId] = useState<string>('france');
  const activeCountry = COUNTRY_MAP.get(activeId) ?? COUNTRIES[0];

  const list = region === 'all' ? COUNTRIES : COUNTRIES.filter((c) => c.regionGroup === region);

  return (
    <div>
      <section className="editorial-hero">
        <span className="kicker">GEOGRAPHIC DIMENSION · 地域维度</span>
        <h1 className="display-title">世界电影国别史与交互电影地图</h1>
        <p className="lead-copy">
          覆盖欧美、东亚、南亚、中东与拉美 17 个核心国家与地区。点击地图坐标点即可预览该地区电影诞生的历史坐标，并进入完整国别电影史档案。
        </p>
      </section>

      {/* Interactive Stylized World Cinema Map */}
      <div className="panel" style={{ marginBottom: 24, overflowX: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, color: 'var(--gold-bright)', fontWeight: 600 }}>
          <Globe2 size={16} />
          <span>世界电影坐标地图（点击金色坐标点切换地区）</span>
        </div>

        <svg viewBox="0 0 960 440" style={{ width: '100%', minWidth: 680, height: 'auto', display: 'block', background: '#060A14', borderRadius: 6 }}>
          {/* Latitude / Longitude Subtle Grid */}
          {[88, 176, 264, 352].map((y) => (
            <line key={y} x1={20} y1={y} x2={940} y2={y} stroke="rgba(148,163,184,0.09)" />
          ))}
          {[160, 320, 480, 640, 800].map((x) => (
            <line key={x} x1={x} y1={20} x2={x} y2={420} stroke="rgba(148,163,184,0.09)" />
          ))}

          {/* Stylized Archival Continental Silhouettes */}
          <g fill="#101B30" stroke="rgba(212,175,95,0.22)" strokeWidth="1">
            {/* North America */}
            <path d="M 90 120 L 265 110 L 285 180 L 230 235 L 200 285 L 155 268 L 135 215 L 82 170 Z" />
            {/* South America */}
            <path d="M 235 295 L 330 325 L 325 405 L 270 428 L 245 375 Z" />
            {/* Europe */}
            <path d="M 430 102 L 560 95 L 575 185 L 515 210 L 442 214 L 428 160 Z" />
            {/* Russia & North Eurasia */}
            <path d="M 562 92 L 845 96 L 860 170 L 725 185 L 578 175 Z" />
            {/* Middle East & South Asia */}
            <path d="M 555 205 L 708 205 L 700 302 L 642 292 L 568 265 Z" />
            {/* East Asia */}
            <path d="M 708 182 L 858 185 L 852 278 L 720 278 Z" />
            {/* Africa */}
            <path d="M 455 232 L 565 245 L 555 375 L 492 390 L 446 300 Z" opacity="0.6" />
          </g>

          {/* Interactive Country Pins */}
          {COUNTRIES.map((c) => {
            const isActive = c.id === activeCountry.id;
            return (
              <g
                key={c.id}
                onClick={() => setActiveId(c.id)}
                style={{ cursor: 'pointer' }}
                role="button"
                tabIndex={0}
                aria-label={`选择 ${c.nameZh}`}
              >
                {isActive && (
                  <circle cx={c.mapPos.x} cy={c.mapPos.y} r={16} fill="rgba(212,175,95,0.22)" stroke="#E8CA82" strokeWidth="1" />
                )}
                <circle
                  cx={c.mapPos.x}
                  cy={c.mapPos.y}
                  r={isActive ? 7 : 5}
                  fill={isActive ? '#E8CA82' : '#D4AF5F'}
                  stroke="#050811"
                  strokeWidth="1.5"
                />
                <text
                  x={c.mapPos.x}
                  y={c.mapPos.y - 11}
                  textAnchor="middle"
                  fill={isActive ? '#FFF3D1' : '#CBD5E1'}
                  fontSize={isActive ? '12.5' : '11'}
                  fontWeight={isActive ? '700' : '500'}
                >
                  {c.nameZh}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Active Country Preview Card */}
        <div className="panel-gold" style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
          <div style={{ maxWidth: 760 }}>
            <div className="kicker">{activeCountry.nameEn}</div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 20, margin: '4px 0 6px' }}>
              {activeCountry.nameZh}电影史
            </h3>
            <p style={{ margin: '0 0 8px', fontSize: 13.8, color: 'var(--ink-secondary)' }}>
              {activeCountry.developmentOverview}
            </p>
            <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
              本馆收录：{directorsByCountry(activeCountry.id).length} 位导演 · {worksByCountry(activeCountry.id).length} 部作品
            </div>
          </div>
          <Link to={`/countries/${activeCountry.id}`} className="btn btn-primary">
            阅读完整国别史 <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      <div className="pill-tabs">
        {REGION_TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            className={`pill-tab ${region === t.key ? 'active' : ''}`}
            onClick={() => setRegion(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="archive-grid-3">
        {list.map((c) => (
          <Link key={c.id} to={`/countries/${c.id}`} className="card-link">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 19, margin: '0 0 3px' }}>{c.nameZh}</h2>
              <span style={{ fontSize: 11.5, color: 'var(--gold)', fontFamily: 'var(--font-mono)' }}>{c.nameEn}</span>
            </div>
            <p style={{ margin: '6px 0 12px', fontSize: 13.5, color: 'var(--ink-secondary)', flex: 1 }}>
              {c.developmentOverview.slice(0, 86)}…
            </p>
            <div className="tag-row">
              <span className="tag">{directorsByCountry(c.id).length} 位导演</span>
              <span className="tag">{worksByCountry(c.id).length} 部片目</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export const CountryDetailPage: React.FC = () => {
  const { countryId } = useParams();
  const country = countryId ? COUNTRY_MAP.get(countryId) : undefined;

  if (!country) {
    return (
      <div className="panel">
        <h2>未找到对应国家/地区电影史</h2>
        <Link to="/countries" className="btn">返回世界电影地图</Link>
      </div>
    );
  }

  return (
    <article>
      <section className="editorial-hero">
        <span className="kicker">NATIONAL CINEMA HISTORY · {country.nameEn}</span>
        <h1 className="display-title">{country.nameZh}电影史</h1>
        <p className="lead-copy">{country.developmentOverview}</p>
        <StudyActionBar entityType="country" entityId={country.id} title={`${country.nameZh}电影史`} route={`/countries/${country.id}`} />
      </section>

      <div className="article-body">
        <h2>电影传入与诞生</h2>
        <p>{country.arrivalAndBirth}</p>

        <h2>重要历史时期</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {country.keyPeriods.map((kp, i) => (
            <div key={i} className="panel" style={{ padding: '12px 16px' }}>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--gold)', marginRight: 10, fontWeight: 700 }}>
                {kp.period}
              </span>
              <strong>{kp.title}</strong>
              <p style={{ margin: '5px 0 0', fontSize: 14 }}>{kp.detail}</p>
            </div>
          ))}
        </div>

        <div className="archive-grid-2" style={{ marginTop: 20 }}>
          <div className="panel">
            <h3 style={{ marginTop: 0, color: 'var(--gold-bright)' }}>电影工业体系</h3>
            <p style={{ marginBottom: 0 }}>{country.industrySystem}</p>
          </div>
          <div className="panel">
            <h3 style={{ marginTop: 0, color: 'var(--gold-bright)' }}>文化与社会背景</h3>
            <p style={{ marginBottom: 0 }}>{country.cultureAndSociety}</p>
          </div>
        </div>

        {country.movementIds.length > 0 && (
          <>
            <h2>代表电影运动</h2>
            <div className="tag-row">
              {country.movementIds.map((mid) => {
                const m = MOVEMENT_MAP.get(mid);
                return m ? <Link key={mid} to={`/movements/${m.id}`} className="btn btn-active">{m.nameZh}（{m.era}）</Link> : null;
              })}
            </div>
          </>
        )}

        <h2>代表导演</h2>
        <div className="tag-row">
          {country.directorIds.map((did) => {
            const d = DIRECTOR_MAP.get(did);
            return d ? <Link key={did} to={`/directors/${d.id}`} className="btn">{d.nameZh}</Link> : null;
          })}
        </div>

        <h2>经典代表作品</h2>
        <div className="archive-grid-3">
          {country.workIds.map((wid) => {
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

        <h2>国际影响与当代发展</h2>
        <p><strong>国际影响：</strong>{country.internationalImpact}</p>
        <p><strong>当代发展：</strong>{country.contemporaryScene}</p>

        {country.id === 'south-korea' && (
          <div className="panel-gold" style={{ marginTop: 18 }}>
            <strong>延伸阅读：</strong> 想系统学习韩国电影与韩剧双线历史、编剧导演体系与代表作品深度剖析？
            <Link to="/korea" className="btn btn-primary" style={{ marginLeft: 12 }}>进入韩国电影与韩剧独立专题 →</Link>
          </div>
        )}
      </div>

      <ReferenceList items={country.references} />
      <EntityNotesSection entityType="country" entityId={country.id} entityTitle={`${country.nameZh}电影史`} route={`/countries/${country.id}`} />
    </article>
  );
};
