import React, { useState } from 'react';
import { Bookmark, CheckCircle2, Circle, Eye, Heart, NotebookPen, Star, Trash2 } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import type { EntityType, WatchStatus } from '../types/cinema';

interface StudyActionBarProps {
  entityType: EntityType;
  entityId: string;
  title: string;
  route: string;
  completableType?: 'chapter' | 'course' | 'language' | 'industry';
}

export const StudyActionBar: React.FC<StudyActionBarProps> = ({
  entityType,
  entityId,
  title,
  route,
  completableType,
}) => {
  const { isFavorite, toggleFavorite, isCompleted, toggleComplete } = useAcademy();
  const fav = isFavorite(entityType, entityId);
  const done = completableType ? isCompleted(completableType, entityId) : false;

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 16 }}>
      {completableType && (
        <button
          type="button"
          className={`btn ${done ? 'btn-active' : 'btn-primary'}`}
          onClick={() => toggleComplete(completableType, entityId)}
        >
          {done ? <CheckCircle2 size={16} /> : <Circle size={16} />}
          {done ? '已完成学习（点击取消）' : '标记本节已完成'}
        </button>
      )}
      <button
        type="button"
        className={`btn ${fav ? 'btn-active' : ''}`}
        onClick={() => toggleFavorite(entityType, entityId, title, route)}
      >
        <Heart size={15} fill={fav ? 'currentColor' : 'none'} />
        {fav ? '已收藏' : '加入收藏'}
      </button>
    </div>
  );
};

export const WorkTrackerPanel: React.FC<{ workId: string; title: string }> = ({ workId, title }) => {
  const { watchRecords, setWatchStatus, updateWatchDetails, isFavorite, toggleFavorite } = useAcademy();
  const rec = watchRecords[workId];
  const fav = isFavorite('work', workId);

  const [reviewDraft, setReviewDraft] = useState(rec?.review ?? '');
  const [dateDraft, setDateDraft] = useState(rec?.watchedDate ?? new Date().toISOString().slice(0, 10));
  const [savedNotice, setSavedNotice] = useState(false);

  const statuses: { key: WatchStatus; label: string }[] = [
    { key: 'watched', label: '已看' },
    { key: 'watchlist', label: '想看' },
    { key: 'watching', label: '正在学习' },
  ];

  const handleSaveDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateWatchDetails(workId, {
      status: rec?.status ?? 'watched',
      watchedDate: dateDraft,
      review: reviewDraft,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="panel" style={{ marginTop: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
          <Eye size={16} color="var(--gold)" />
          <span>个人观影与学习记录（本地存储）</span>
        </div>
        <button
          type="button"
          className={`btn ${fav ? 'btn-active' : 'btn-subtle'}`}
          onClick={() => toggleFavorite('work', workId, title, `/works/${workId}`)}
        >
          <Bookmark size={14} fill={fav ? 'currentColor' : 'none'} />
          {fav ? '已收藏作品' : '收藏作品'}
        </button>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
        {statuses.map((s) => (
          <button
            key={s.key}
            type="button"
            className={`btn ${rec?.status === s.key ? 'btn-primary' : ''}`}
            onClick={() => setWatchStatus(workId, rec?.status === s.key ? null : s.key)}
          >
            {s.label}
          </button>
        ))}
        {rec && (
          <button type="button" className="btn btn-subtle" onClick={() => setWatchStatus(workId, null)}>
            清除状态
          </button>
        )}
      </div>

      <div style={{ marginTop: 16, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 13, color: 'var(--ink-muted)' }}>个人评分：</span>
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              aria-label={`评分 ${star} 星`}
              onClick={() => updateWatchDetails(workId, { rating: star, status: rec?.status ?? 'watched' })}
              style={{
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                padding: 2,
                color: (rec?.rating ?? 0) >= star ? 'var(--gold)' : 'var(--ink-dim)',
              }}
            >
              <Star size={18} fill={(rec?.rating ?? 0) >= star ? 'currentColor' : 'none'} />
            </button>
          ))}
          {rec?.rating ? <span style={{ fontSize: 12.5, color: 'var(--gold)' }}>{rec.rating} / 5</span> : null}
        </div>

        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--ink-muted)' }}>
          观影日期：
          <input
            type="date"
            className="input"
            value={dateDraft}
            onChange={(e) => setDateDraft(e.target.value)}
            style={{ padding: '4px 8px' }}
          />
        </label>
      </div>

      <form onSubmit={handleSaveDetails} style={{ marginTop: 14 }}>
        <textarea
          className="textarea"
          placeholder="写下你的个人影评、印象最深的镜头或观影感受（仅保存在本机 IndexedDB）…"
          value={reviewDraft}
          onChange={(e) => setReviewDraft(e.target.value)}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8 }}>
          <button type="submit" className="btn btn-primary">
            保存观影日期与影评
          </button>
          {savedNotice && <span style={{ fontSize: 12.5, color: 'var(--emerald)' }}>已保存到本地数据库</span>}
        </div>
      </form>
    </div>
  );
};

export const EntityNotesSection: React.FC<{
  entityType: EntityType;
  entityId: string;
  entityTitle: string;
  route: string;
}> = ({ entityType, entityId, entityTitle, route }) => {
  const { notes, addOrUpdateNote, deleteNote } = useAcademy();
  const [content, setContent] = useState('');
  const entityNotes = notes.filter((n) => n.entityType === entityType && n.entityId === entityId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    await addOrUpdateNote({ entityType, entityId, entityTitle, route, content });
    setContent('');
  };

  return (
    <div className="panel" style={{ marginTop: 22 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, fontWeight: 600 }}>
        <NotebookPen size={16} color="var(--gold)" />
        <span>我的学习笔记（{entityNotes.length}）</span>
      </div>
      <form onSubmit={handleSubmit}>
        <textarea
          className="textarea"
          placeholder={`记录关于「${entityTitle}」的思考、镜头分析或延伸问题…`}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <div style={{ marginTop: 8 }}>
          <button type="submit" className="btn">
            保存笔记
          </button>
        </div>
      </form>

      {entityNotes.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16 }}>
          {entityNotes.map((n) => (
            <div
              key={n.id}
              style={{
                padding: '10px 12px',
                background: 'var(--bg-navy)',
                border: '1px solid var(--line-subtle)',
                borderRadius: 6,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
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
              <p style={{ margin: 0, whiteSpace: 'pre-wrap', fontSize: 14, color: 'var(--ink-secondary)' }}>
                {n.content}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
