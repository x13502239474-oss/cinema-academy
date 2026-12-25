import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Compass,
  Download,
  Heart,
  NotebookPen,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  CURRICULUM,
  DIRECTOR_MAP,
  HISTORY_CHAPTERS,
  INDUSTRY_LESSONS,
  LANGUAGE_LESSONS,
  WORK_MAP,
} from '../data';
import { useAcademy } from '../context/AcademyContext';

type LibTab = 'overview' | 'watched' | 'watchlist' | 'watching' | 'favorites' | 'notes' | 'backup';

export const LibraryPage: React.FC = () => {
  const {
    watchRecords,
    favorites,
    notes,
    progress,
    deleteNote,
    exportBundle,
    importBundle,
    resetAllData,
  } = useAcademy();

  const [tab, setTab] = useState<LibTab>('overview');
  const [importMode, setImportMode] = useState<'merge' | 'replace'>('merge');
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const allWatch = Object.values(watchRecords).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const watchedList = allWatch.filter((r) => r.status === 'watched');
  const watchlist = allWatch.filter((r) => r.status === 'watchlist');
  const watchingList = allWatch.filter((r) => r.status === 'watching');

  const favList = Object.values(favorites).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const favDirectors = favList.filter((f) => f.entityType === 'director');
  const favWorks = favList.filter((f) => f.entityType === 'work');
  const favOther = favList.filter((f) => f.entityType !== 'director' && f.entityType !== 'work');

  const completedCourses = CURRICULUM.filter((c) => progress[`course:${c.id}`]?.completed);
  const completedChapters = HISTORY_CHAPTERS.filter((c) => progress[`chapter:${c.id}`]?.completed);
  const completedLang = LANGUAGE_LESSONS.filter((l) => progress[`language:${l.id}`]?.completed);
  const completedInd = INDUSTRY_LESSONS.filter((i) => progress[`industry:${i.id}`]?.completed);

  const handleExport = () => {
    const bundle = exportBundle();
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cinema-academy-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setFeedback({ type: 'ok', text: '已导出个人学习与观影备份 JSON 文件。' });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      await importBundle(text, importMode);
      setFeedback({
        type: 'ok',
        text: importMode === 'merge' ? '备份已成功合并至本机数据库。' : '本机数据已完整恢复为所选备份。',
      });
    } catch (err) {
      setFeedback({ type: 'err', text: err instanceof Error ? err.message : '导入失败，请检查 JSON 文件格式。' });
    } finally {
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const handleReset = async () => {
    if (!window.confirm('确定清空本机全部观影记录、收藏、课程进度与学习笔记吗？建议先导出备份！')) return;
    await resetAllData();
    setFeedback({ type: 'ok', text: '本机数据已清空重置。' });
  };

  const renderWatchCards = (items: typeof allWatch, emptyMsg: string) =>
    items.length === 0 ? (
      <div className="panel">
        {emptyMsg} <Link to="/works" className="section-more" style={{ marginLeft: 10 }}>去片库探索 →</Link>
      </div>
    ) : (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {items.map((rec) => {
          const w = WORK_MAP.get(rec.workId);
          if (!w) return null;
          return (
            <div key={rec.workId} className="panel">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <Link to={`/works/${w.id}`} style={{ fontFamily: 'var(--font-serif)', fontSize: 17.5, fontWeight: 700, color: 'var(--gold-bright)' }}>
                  《{w.titleZh}》（{w.year}）
                </Link>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 12.5, color: 'var(--ink-muted)' }}>
                  {rec.rating && (
                    <span style={{ color: 'var(--gold)', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                      <Star size={13} fill="currentColor" /> {rec.rating} / 5
                    </span>
                  )}
                  {rec.watchedDate && <span>日期：{rec.watchedDate}</span>}
                </div>
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginTop: 3 }}>
                {w.countryLabel} · {w.directorNames.join(' / ')}
              </div>
              {rec.review && (
                <p style={{ margin: '8px 0 0', fontSize: 14, color: 'var(--ink-secondary)', whiteSpace: 'pre-wrap' }}>
                  {rec.review}
                </p>
              )}
            </div>
          );
        })}
      </div>
    );

  return (
    <div>
      <section className="editorial-hero">
        <span className="kicker">PERSONAL STUDY ARCHIVE · 个人观影与学习中心</span>
        <h1 className="display-title">我的电影学院档案</h1>
        <p className="lead-copy">
          所有观影状态、个人评分、影评、收藏、课程进度与学习笔记均保存在你的浏览器本地 IndexedDB 中，无需账号登录，并随时支持 JSON 导出备份与跨设备迁移恢复。
        </p>
      </section>

      {/* Summary Stats */}
      <div className="archive-grid-4" style={{ marginBottom: 22 }}>
        <div className="panel">
          <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>已看作品</div>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 700, color: 'var(--gold-bright)' }}>{watchedList.length}</div>
          <div style={{ fontSize: 12, color: 'var(--ink-dim)' }}>想看 {watchlist.length} · 在学 {watchingList.length}</div>
        </div>
        <div className="panel">
          <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>已完成体系课</div>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 700, color: 'var(--gold-bright)' }}>
            {completedCourses.length} / {CURRICULUM.length}
          </div>
          <div style={{ fontSize: 12, color: 'var(--ink-dim)' }}>电影史 {completedChapters.length}/{HISTORY_CHAPTERS.length} 章</div>
        </div>
        <div className="panel">
          <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>收藏导演与作品</div>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 700, color: 'var(--gold-bright)' }}>
            {favList.length}
          </div>
          <div style={{ fontSize: 12, color: 'var(--ink-dim)' }}>导演 {favDirectors.length} · 作品 {favWorks.length}</div>
        </div>
        <div className="panel">
          <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>个人学习笔记</div>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 700, color: 'var(--gold-bright)' }}>
            {notes.length}
          </div>
          <div style={{ fontSize: 12, color: 'var(--ink-dim)' }}>语言课 {completedLang.length}/{LANGUAGE_LESSONS.length} · 工业 {completedInd.length}/{INDUSTRY_LESSONS.length}</div>
        </div>
      </div>

      <div className="pill-tabs">
        {[
          { key: 'overview', label: '进度与知识地图' },
          { key: 'watched', label: `已看 (${watchedList.length})` },
          { key: 'watchlist', label: `想看 (${watchlist.length})` },
          { key: 'watching', label: `正在学习 (${watchingList.length})` },
          { key: 'favorites', label: `收藏 (${favList.length})` },
          { key: 'notes', label: `笔记 (${notes.length})` },
          { key: 'backup', label: '数据导出与导入' },
        ].map((t) => (
          <button
            key={t.key}
            type="button"
            className={`pill-tab ${tab === t.key ? 'active' : ''}`}
            onClick={() => setTab(t.key as LibTab)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="panel">
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 18, marginTop: 0 }}>四大学习模块进度</h2>
            {[
              { label: '系统自学课程（4阶）', done: completedCourses.length, total: CURRICULUM.length, to: '/courses' },
              { label: '世界电影史编年章节', done: completedChapters.length, total: HISTORY_CHAPTERS.length, to: '/history' },
              { label: '电影艺术语言课', done: completedLang.length, total: LANGUAGE_LESSONS.length, to: '/language' },
              { label: '当代影视工业课', done: completedInd.length, total: INDUSTRY_LESSONS.length, to: '/industry' },
            ].map((row) => {
              const pct = Math.round((row.done / row.total) * 100);
              return (
                <div key={row.label} style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, marginBottom: 5 }}>
                    <Link to={row.to} style={{ color: 'var(--ink-primary)' }}>{row.label}</Link>
                    <span style={{ color: 'var(--gold)', fontFamily: 'var(--font-mono)' }}>{row.done} / {row.total} ({pct}%)</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
            <Link to="/atlas" className="btn btn-primary" style={{ marginTop: 6 }}>
              <Compass size={15} /> 打开完整「个人电影史三维知识地图」
            </Link>
          </div>

          {completedCourses.length > 0 && (
            <div className="panel">
              <h3 style={{ marginTop: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
                <CheckCircle2 size={16} color="var(--emerald)" /> 已完成的体系课程
              </h3>
              <div className="tag-row">
                {completedCourses.map((c) => (
                  <Link key={c.id} to={`/courses/${c.id}`} className="tag tag-green">
                    {c.tierLabel} · {c.title}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'watched' && renderWatchCards(watchedList, '你还没有标记“已看”的作品。')}
      {tab === 'watchlist' && renderWatchCards(watchlist, '想看片单还是空的。')}
      {tab === 'watching' && renderWatchCards(watchingList, '暂无标记为“正在学习”的作品。')}

      {tab === 'favorites' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="panel">
            <h3 style={{ marginTop: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Heart size={15} color="var(--gold)" /> 收藏的导演（{favDirectors.length}）
            </h3>
            {favDirectors.length === 0 ? (
              <div style={{ fontSize: 13.5, color: 'var(--ink-muted)' }}>暂未收藏导演。</div>
            ) : (
              <div className="tag-row">
                {favDirectors.map((f) => {
                  const d = DIRECTOR_MAP.get(f.entityId);
                  return (
                    <Link key={f.key} to={f.route} className="btn">
                      {d ? `${d.nameZh}（${d.regionLabel}）` : f.title}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <div className="panel">
            <h3 style={{ marginTop: 0 }}>收藏的电影与剧集（{favWorks.length}）</h3>
            {favWorks.length === 0 ? (
              <div style={{ fontSize: 13.5, color: 'var(--ink-muted)' }}>暂未收藏影视作品。</div>
            ) : (
              <div className="tag-row">
                {favWorks.map((f) => (
                  <Link key={f.key} to={f.route} className="tag tag-gold">《{f.title}》</Link>
                ))}
              </div>
            )}
          </div>

          {favOther.length > 0 && (
            <div className="panel">
              <h3 style={{ marginTop: 0 }}>收藏的课程、章节与专题（{favOther.length}）</h3>
              <div className="tag-row">
                {favOther.map((f) => (
                  <Link key={f.key} to={f.route} className="tag">{f.title}</Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'notes' && (
        notes.length === 0 ? (
          <div className="panel">还没有写过学习笔记。你可以在任意课程、电影史章节、导演或作品页面底部记录笔记。</div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {notes.map((n) => (
              <div key={n.id} className="panel">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <Link to={n.route} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 700, color: 'var(--gold-bright)' }}>
                    <NotebookPen size={14} /> {n.entityTitle}
                  </Link>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 11.5, color: 'var(--ink-dim)', fontFamily: 'var(--font-mono)' }}>
                      {n.updatedAt.slice(0, 16).replace('T', ' ')}
                    </span>
                    <button
                      type="button"
                      aria-label="删除笔记"
                      onClick={() => deleteNote(n.id)}
                      style={{ background: 'transparent', border: 'none', color: 'var(--ink-muted)', cursor: 'pointer' }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <p style={{ margin: 0, whiteSpace: 'pre-wrap', fontSize: 14, color: 'var(--ink-secondary)' }}>{n.content}</p>
              </div>
            ))}
          </div>
        )
      )}

      {tab === 'backup' && (
        <div className="panel">
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 19, marginTop: 0 }}>本地数据备份与恢复（JSON）</h2>
          <p style={{ fontSize: 14, color: 'var(--ink-secondary)' }}>
            本应用完全无服务端账号，你的全部个人学习记录保存在当前浏览器的 IndexedDB 中。更换手机、重装系统或清理浏览器缓存前，请导出 JSON 备份文件妥善保存。
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 16 }}>
            <button type="button" className="btn btn-primary" onClick={handleExport}>
              <Download size={15} /> 导出完整 JSON 备份
            </button>

            <label className="btn" style={{ cursor: 'pointer' }}>
              <Upload size={15} /> 选择 JSON 备份并导入
              <input
                ref={fileRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportFile}
                style={{ display: 'none' }}
              />
            </label>

            <select
              className="select"
              aria-label="导入模式"
              value={importMode}
              onChange={(e) => setImportMode(e.target.value as 'merge' | 'replace')}
            >
              <option value="merge">导入模式：与现有数据合并（推荐）</option>
              <option value="replace">导入模式：完全覆盖现有数据</option>
            </select>
          </div>

          {feedback && (
            <div
              style={{
                marginTop: 14,
                padding: '10px 12px',
                borderRadius: 6,
                background: feedback.type === 'ok' ? 'rgba(78, 174, 133, 0.14)' : 'rgba(201, 91, 91, 0.14)',
                color: feedback.type === 'ok' ? '#7ee0b6' : '#f3a6a6',
                fontSize: 13.5,
              }}
            >
              {feedback.text}
            </div>
          )}

          <div style={{ marginTop: 26, paddingTop: 16, borderTop: '1px solid var(--line-subtle)' }}>
            <button type="button" className="btn btn-danger" onClick={handleReset}>
              <Trash2 size={14} /> 清空本机全部学习与观影数据
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
