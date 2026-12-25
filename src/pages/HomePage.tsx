import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Clapperboard,
  Compass,
  Film,
  Globe2,
  GraduationCap,
  Layers,
  PlayCircle,
  Sparkles,
  Tv,
  Users,
  Video,
} from 'lucide-react';
import {
  COUNTRIES,
  CURRICULUM,
  DIRECTORS,
  FILMS,
  GENRES,
  HISTORY_CHAPTERS,
  INDUSTRY_LESSONS,
  LANGUAGE_LESSONS,
  MOVEMENTS,
  TV_SERIES,
  WORKS,
  getTodayCinemaFact,
} from '../data';
import { useAcademy } from '../context/AcademyContext';
import { ArchivalPoster } from '../components/ArchivalPoster';

const FEATURED_DIRECTOR_IDS = [
  'dir-hitchcock',
  'dir-kurosawa',
  'dir-ozu',
  'dir-fellini',
  'dir-wongkarwai',
  'dir-bongjoonho',
];

const FEATURED_WORK_IDS = [
  'work-citizen-kane',
  'work-tokyo-story',
  'work-400-blows',
  'work-godfather',
  'work-in-the-mood-for-love',
  'work-parasite',
];

export const HomePage: React.FC = () => {
  const { lastSession, progress, watchRecords } = useAcademy();
  const todayFact = getTodayCinemaFact();

  const completedCourses = CURRICULUM.filter((c) => progress[`course:${c.id}`]?.completed).length;
  const completedChapters = HISTORY_CHAPTERS.filter((c) => progress[`chapter:${c.id}`]?.completed).length;
  const completedLanguages = LANGUAGE_LESSONS.filter((c) => progress[`language:${c.id}`]?.completed).length;
  const totalStudyItems = CURRICULUM.length + HISTORY_CHAPTERS.length + LANGUAGE_LESSONS.length + INDUSTRY_LESSONS.length;
  const completedTotal =
    completedCourses +
    completedChapters +
    completedLanguages +
    INDUSTRY_LESSONS.filter((i) => progress[`industry:${i.id}`]?.completed).length;
  const overallPct = Math.round((completedTotal / totalStudyItems) * 100);
  const watchedCount = Object.values(watchRecords).filter((r) => r.status === 'watched').length;

  const nextRecommendedCourse =
    CURRICULUM.find((c) => !progress[`course:${c.id}`]?.completed) ?? CURRICULUM[0];

  const featuredDirectors = FEATURED_DIRECTOR_IDS.map((id) => DIRECTORS.find((d) => d.id === id)).filter(Boolean);
  const featuredWorks = FEATURED_WORK_IDS.map((id) => WORKS.find((w) => w.id === id)).filter(Boolean);

  return (
    <div>
      {/* Editorial Hero */}
      <section className="editorial-hero">
        <span className="kicker">CINEMA ACADEMY · EST. 1895 · PERSONAL FILM ARCHIVE</span>
        <h1 className="display-title">
          从零建立完整的世界电影艺术认知
        </h1>
        <p className="lead-copy">
          将<strong>历史维度（什么时候）</strong>、<strong>地域维度（在哪里）</strong>与<strong>艺术维度（如何表达）</strong>融为一体。不靠碎片榜单，不靠空洞影评，从 1895 年巴黎地下室的第一束光出发，一步步读懂百年世界电影史。
        </p>

        <div className="archive-grid-2" style={{ marginTop: 22 }}>
          {/* 今日学习入口 */}
          <div className="panel-gold">
            <div className="kicker" style={{ marginBottom: 6 }}>
              <GraduationCap size={14} /> TODAY&apos;S LESSON · 今日学习入口
            </div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 19, fontWeight: 700, marginBottom: 6 }}>
              {nextRecommendedCourse.title}
            </div>
            <p style={{ margin: '0 0 14px', fontSize: 13.5, color: 'var(--ink-secondary)' }}>
              {nextRecommendedCourse.tierLabel} · {nextRecommendedCourse.subtitle}（约 {nextRecommendedCourse.durationMinutes} 分钟）
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <Link to={`/courses/${nextRecommendedCourse.id}`} className="btn btn-primary">
                <PlayCircle size={15} />
                开始今日学习
              </Link>
              <Link to="/courses" className="btn btn-subtle">
                浏览全部 {CURRICULUM.length} 节体系课
              </Link>
            </div>
          </div>

          {/* 继续上次课程 & 个人进度 */}
          <div className="panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span className="kicker">
                <Compass size={14} /> RESUME &amp; PROGRESS
              </span>
              <Link to="/library" style={{ fontSize: 12.5, color: 'var(--gold)' }}>
                个人学习中心 →
              </Link>
            </div>

            {lastSession ? (
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>上次停留在：</div>
                <Link
                  to={lastSession.route}
                  style={{ fontFamily: 'var(--font-serif)', fontSize: 17, fontWeight: 700, color: 'var(--gold-bright)', display: 'block', margin: '2px 0 6px' }}
                >
                  {lastSession.title} →
                </Link>
                <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>{lastSession.subtitle}</div>
              </div>
            ) : (
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 16.5, fontWeight: 700, marginBottom: 4 }}>
                  欢迎来到你的个人电影学院
                </div>
                <div style={{ fontSize: 13, color: 'var(--ink-muted)' }}>
                  尚未记录学习足迹。建议从零基础第 1 课或《世界电影史》第 1 章启程。
                </div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, color: 'var(--ink-secondary)', marginBottom: 6 }}>
              <span>学院总学习进度：{completedTotal} / {totalStudyItems} 节（{overallPct}%）</span>
              <span>已看作品：{watchedCount} 部</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${overallPct}%` }} />
            </div>
          </div>
        </div>
      </section>

      {/* 世界电影史时间轴入口 */}
      <section>
        <div className="section-header">
          <h2 className="section-title">
            <BookOpen size={19} color="var(--gold)" />
            世界电影史时间轴
            <span className="section-en">1895 — FUTURE · 20 CHAPTERS</span>
          </h2>
          <Link to="/history" className="section-more">
            进入完整 20 章时间轴 <ArrowRight size={14} />
          </Link>
        </div>
        <div className="timeline-rail" role="region" aria-label="世界电影史横向时间轴">
          {HISTORY_CHAPTERS.map((ch) => {
            const done = Boolean(progress[`chapter:${ch.id}`]?.completed);
            return (
              <Link key={ch.id} to={`/history/${ch.id}`} className="timeline-node">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--gold)' }}>
                    CH.{String(ch.order).padStart(2, '0')} · {ch.era}
                  </span>
                  {done && <span className="tag tag-green" style={{ fontSize: 10 }}>已学</span>}
                </div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 15, fontWeight: 700, marginBottom: 6 }}>
                  {ch.title}
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', lineHeight: 1.5 }}>
                  {ch.summary.slice(0, 44)}…
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 三维矩阵入口 + 今日电影知识 */}
      <section className="archive-grid-2" style={{ marginTop: 22 }}>
        <div className="panel">
          <div className="kicker" style={{ marginBottom: 8 }}>THREE DIMENSIONS · 三维知识架构</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 14 }}>
            <Link to="/history" className="card-link" style={{ padding: 12 }}>
              <span style={{ fontSize: 11, color: 'var(--gold)', fontFamily: 'var(--font-mono)' }}>WHEN</span>
              <strong style={{ margin: '4px 0 2px', fontSize: 14 }}>历史维度</strong>
              <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>20 章编年与 18 流派</span>
            </Link>
            <Link to="/countries" className="card-link" style={{ padding: 12 }}>
              <span style={{ fontSize: 11, color: 'var(--gold)', fontFamily: 'var(--font-mono)' }}>WHERE</span>
              <strong style={{ margin: '4px 0 2px', fontSize: 14 }}>地域维度</strong>
              <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>{COUNTRIES.length} 国/地区电影地图</span>
            </Link>
            <Link to="/language" className="card-link" style={{ padding: 12 }}>
              <span style={{ fontSize: 11, color: 'var(--gold)', fontFamily: 'var(--font-mono)' }}>HOW</span>
              <strong style={{ margin: '4px 0 2px', fontSize: 14 }}>艺术维度</strong>
              <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>{LANGUAGE_LESSONS.length} 课语言与 {GENRES.length} 类型</span>
            </Link>
          </div>
          <Link to="/atlas" className="btn" style={{ width: '100%' }}>
            <Compass size={15} />
            打开「三维知识地图」：时间 × 地域 × 艺术交汇视图
          </Link>
        </div>

        {/* 今日电影知识 */}
        <div className="panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span className="kicker">DAILY CINEMA NOTE · 今日电影知识</span>
              <span className="tag tag-gold">{todayFact.tag}</span>
            </div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 18, margin: '6px 0 8px' }}>
              {todayFact.title}
            </h3>
            <p style={{ margin: 0, fontSize: 13.8, color: 'var(--ink-secondary)' }}>
              {todayFact.body}
            </p>
          </div>
          <div style={{ marginTop: 14 }}>
            <Link to={todayFact.linkTo} className="section-more">
              {todayFact.linkLabel} <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 韩国电影与韩剧专题 Banner */}
      <section style={{ marginTop: 28 }}>
        <div className="panel-gold" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 18 }}>
          <div style={{ maxWidth: 680 }}>
            <span className="kicker">
              <Sparkles size={14} /> SPECIAL MONOGRAPH · 大型独立专题
            </span>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 22, margin: '8px 0 8px' }}>
              韩国电影与韩剧专题：从审查破冰到全球破圈
            </h2>
            <p style={{ margin: 0, fontSize: 14, color: 'var(--ink-secondary)' }}>
              系统梳理韩国百年电影史、三大台至有线台与流媒体韩剧演进、奉俊昊/朴赞郁/李沧东/申源浩/金银姬等核心影人，并深度剖析《寄生虫》《杀人回忆》《请回答1988》《我的大叔》《秘密森林》《鱿鱼游戏》等经典（深度解析独立设剧透屏蔽）。
            </p>
          </div>
          <Link to="/korea" className="btn btn-primary">
            进入韩国影视专题 <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* 经典电影作品海报墙 */}
      <section>
        <div className="section-header">
          <h2 className="section-title">
            <Film size={19} color="var(--gold)" />
            经典影视作品馆藏
            <span className="section-en">{FILMS.length} FILMS · {TV_SERIES.length} TV SERIES</span>
          </h2>
          <Link to="/works" className="section-more">
            浏览全部 {WORKS.length} 部作品 <ArrowRight size={14} />
          </Link>
        </div>
        <div className="poster-grid-featured">
          {featuredWorks.map((w) =>
            w ? (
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
                </div>
              </Link>
            ) : null
          )}
        </div>
      </section>

      {/* 世界电影大师 */}
      <section>
        <div className="section-header">
          <h2 className="section-title">
            <Users size={19} color="var(--gold)" />
            世界电影大师档案
            <span className="section-en">{DIRECTORS.length} AUTEURS WORLDWIDE</span>
          </h2>
          <Link to="/directors" className="section-more">
            进入 {DIRECTORS.length} 位导演档案馆 <ArrowRight size={14} />
          </Link>
        </div>
        <div className="archive-grid-3">
          {featuredDirectors.map((d) =>
            d ? (
              <Link key={d.id} to={`/directors/${d.id}`} className="card-link">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                  <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 16.5 }}>{d.nameZh}</strong>
                  <span style={{ fontSize: 11.5, color: 'var(--gold)', fontFamily: 'var(--font-mono)' }}>
                    {d.birthYear}–{d.deathYear ?? ''}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginBottom: 8 }}>
                  {d.nameOriginal} · {d.regionLabel}
                </div>
                <p style={{ margin: '0 0 10px', fontSize: 13.2, color: 'var(--ink-secondary)', flex: 1 }}>
                  {d.bio}
                </p>
                <div className="tag-row">
                  {d.styleTags.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </Link>
            ) : null
          )}
        </div>
      </section>

      {/* 电影类型、电影语言、流派与当代工业四板块入口 */}
      <section style={{ marginTop: 32 }}>
        <div className="archive-grid-2">
          <div className="panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Clapperboard size={17} color="var(--gold)" /> 电影类型探索
              </h3>
              <Link to="/genres" className="section-more">全部 {GENRES.length} 类 →</Link>
            </div>
            <p style={{ margin: '0 0 12px', fontSize: 13.5, color: 'var(--ink-muted)' }}>
              区分传统叙事类型与美学/产业/媒介范畴，掌握起源、语法与推荐观影顺序。
            </p>
            <div className="tag-row">
              {GENRES.slice(0, 12).map((g) => (
                <Link key={g.id} to={`/genres/${g.id}`} className="tag">
                  {g.nameZh}
                </Link>
              ))}
            </div>
          </div>

          <div className="panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Video size={17} color="var(--gold)" /> 电影语言学习
              </h3>
              <Link to="/language" className="section-more">全部 {LANGUAGE_LESSONS.length} 课 →</Link>
            </div>
            <p style={{ margin: '0 0 12px', fontSize: 13.5, color: 'var(--ink-muted)' }}>
              从景别、构图、剪辑蒙太奇到光影色彩、画内外音与叙事结构，配原创原理示意图。
            </p>
            <div className="tag-row">
              {['lang-shot-size', 'lang-camera-angle', 'lang-montage', 'lang-long-take', 'lang-lighting', 'lang-diegetic', 'lang-three-act', 'lang-nonlinear'].map((id) => {
                const l = LANGUAGE_LESSONS.find((x) => x.id === id);
                return l ? (
                  <Link key={l.id} to={`/language/${l.id}`} className="tag tag-gold">
                    {l.titleZh}
                  </Link>
                ) : null;
              })}
            </div>
          </div>

          <div className="panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Layers size={17} color="var(--gold)" /> 电影运动与国别史
              </h3>
              <Link to="/movements" className="section-more">{MOVEMENTS.length} 流派图谱 →</Link>
            </div>
            <p style={{ margin: '0 0 12px', fontSize: 13.5, color: 'var(--ink-muted)' }}>
              可交互流派关系图谱与世界电影地图，看懂电影思潮如何在欧亚美非之间传递与反叛。
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link to="/movements" className="btn">打开流派关系图谱</Link>
              <Link to="/countries" className="btn btn-subtle">
                <Globe2 size={14} /> 世界电影地图（{COUNTRIES.length} 国）
              </Link>
            </div>
          </div>

          <div className="panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', margin: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Tv size={17} color="var(--gold)" /> 当代影视工业
              </h3>
              <Link to="/industry" className="section-more">全部 {INDUSTRY_LESSONS.length} 讲 →</Link>
            </div>
            <p style={{ margin: '0 0 12px', fontSize: 13.5, color: 'var(--ink-muted)' }}>
              制片厂制度、融资发行分账、三大影展与奥斯卡、流媒体商业模式、短剧生态与 AI 虚拟拍摄。
            </p>
            <div className="tag-row">
              {INDUSTRY_LESSONS.slice(0, 6).map((item) => (
                <Link key={item.id} to={`/industry/${item.id}`} className="tag">
                  {item.titleZh}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
