import React from 'react';
import { BookMarked } from 'lucide-react';
import type { ReferenceItem } from '../types/cinema';

export const ReferenceList: React.FC<{ items: ReferenceItem[]; note?: string }> = ({ items, note }) => {
  if (!items || items.length === 0) return null;
  return (
    <div className="ref-box">
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--gold)', fontWeight: 600, marginBottom: 8 }}>
        <BookMarked size={14} />
        <span>参考资料与学术来源</span>
      </div>
      <ul style={{ margin: 0, paddingLeft: 18 }}>
        {items.map((ref, idx) => (
          <li key={idx} style={{ marginBottom: 4 }}>
            <strong style={{ color: 'var(--ink-secondary)' }}>{ref.title}</strong> — {ref.authorOrOrg}
            {ref.note ? `（${ref.note}）` : ''}
          </li>
        ))}
      </ul>
      {note && <div style={{ marginTop: 8, fontSize: 12, color: 'var(--ink-dim)' }}>{note}</div>}
    </div>
  );
};
