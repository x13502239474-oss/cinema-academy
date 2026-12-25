import React from 'react';

interface LanguageDiagramProps {
  type: string;
  title: string;
}

export const LanguageDiagram: React.FC<LanguageDiagramProps> = ({ type, title }) => {
  const renderGraphic = () => {
    switch (type) {
      case 'shot-size':
        return (
          <g>
            {[
              { x: 24, label: '远景 LS', r: 10, body: 22 },
              { x: 158, label: '中景 MS', r: 16, body: 38 },
              { x: 292, label: '近景 MCU', r: 24, body: 48 },
              { x: 426, label: '特写 CU', r: 34, body: 58 },
            ].map((s) => (
              <g key={s.label}>
                <rect x={s.x} y={24} width={114} height={112} rx={4} fill="#080E1B" stroke="#D4AF5F" strokeOpacity="0.55" />
                <circle cx={s.x + 57} cy={62} r={s.r} fill="#1B2B48" stroke="#E8CA82" strokeWidth="1.5" />
                <rect
                  x={s.x + 57 - s.body / 2}
                  y={62 + s.r + 3}
                  width={s.body}
                  height={Math.min(48, 136 - (62 + s.r + 3))}
                  rx={6}
                  fill="#1B2B48"
                  stroke="#94A3B8"
                  strokeOpacity="0.6"
                />
                <text x={s.x + 57} y={156} textAnchor="middle" fill="#E8CA82" fontSize="12">
                  {s.label}
                </text>
              </g>
            ))}
          </g>
        );
      case 'camera-angle':
        return (
          <g>
            <line x1={30} y1={142} x2={530} y2={142} stroke="#475569" strokeDasharray="4 4" />
            <circle cx={380} cy={76} r={18} fill="#1E3050" stroke="#F1F5FA" strokeWidth="1.5" />
            <rect x={364} y={96} width={32} height={46} rx={6} fill="#1E3050" stroke="#F1F5FA" strokeWidth="1.2" />
            {/* High Angle */}
            <rect x={64} y={24} width={34} height={22} rx={3} fill="#D4AF5F" />
            <line x1={98} y1={36} x2={360} y2={84} stroke="#D4AF5F" strokeWidth="1.4" strokeDasharray="5 4" />
            <text x={56} y={18} fill="#E8CA82" fontSize="11">俯拍（显得渺小/脆弱）</text>
            {/* Eye Level */}
            <rect x={64} y={70} width={34} height={22} rx={3} fill="#79A8CE" />
            <line x1={98} y1={81} x2={360} y2={81} stroke="#79A8CE" strokeWidth="1.4" />
            <text x={112} y={76} fill="#93C5FD" fontSize="11">平拍（平等客观）</text>
            {/* Low Angle */}
            <rect x={64} y={118} width={34} height={22} rx={3} fill="#CE7D6A" />
            <line x1={98} y1={128} x2={360} y2={82} stroke="#CE7D6A" strokeWidth="1.4" strokeDasharray="5 4" />
            <text x={56} y={160} fill="#FCA5A5" fontSize="11">仰拍（显得高大/压迫）</text>
          </g>
        );
      case 'composition':
        return (
          <g>
            <rect x={44} y={22} width={220} height={132} fill="#080E1B" stroke="#D4AF5F" />
            <line x1={117} y1={22} x2={117} y2={154} stroke="#D4AF5F" strokeOpacity="0.4" strokeDasharray="4 4" />
            <line x1={191} y1={22} x2={191} y2={154} stroke="#D4AF5F" strokeOpacity="0.4" strokeDasharray="4 4" />
            <line x1={44} y1={66} x2={264} y2={66} stroke="#D4AF5F" strokeOpacity="0.4" strokeDasharray="4 4" />
            <line x1={44} y1={110} x2={264} y2={110} stroke="#D4AF5F" strokeOpacity="0.4" strokeDasharray="4 4" />
            <circle cx={191} cy={66} r={12} fill="#D4AF5F" />
            <text x={154} y={170} textAnchor="middle" fill="#CBD5E1" fontSize="11">三分法黄金视觉焦点</text>

            <rect x={300} y={22} width={220} height={132} fill="#080E1B" stroke="#79A8CE" />
            <rect x={346} y={40} width={128} height={96} fill="none" stroke="#E8CA82" strokeWidth="1.5" />
            <line x1={410} y1={22} x2={410} y2={154} stroke="#79A8CE" strokeOpacity="0.4" strokeDasharray="3 3" />
            <circle cx={410} cy={88} r={14} fill="#1E3050" stroke="#F1F5FA" />
            <text x={410} y={170} textAnchor="middle" fill="#CBD5E1" fontSize="11">对称构图与框中框</text>
          </g>
        );
      case 'depth-of-field':
      case 'focal-length':
        return (
          <g>
            <rect x={28} y={28} width={240} height={116} rx={4} fill="#080E1B" stroke="#D4AF5F" strokeOpacity="0.6" />
            <circle cx={96} cy={86} r={22} fill="#D4AF5F" />
            <circle cx={192} cy={78} r={16} fill="#64748B" fillOpacity="0.35" stroke="#94A3B8" strokeDasharray="3 3" />
            <text x={148} y={162} textAnchor="middle" fill="#E8CA82" fontSize="11.5">浅景深（前景清晰 · 背景虚化）</text>

            <rect x={292} y={28} width={240} height={116} rx={4} fill="#080E1B" stroke="#79A8CE" strokeOpacity="0.7" />
            <circle cx={356} cy={86} r={22} fill="#D4AF5F" />
            <circle cx={426} cy={82} r={16} fill="#79A8CE" />
            <circle cx={486} cy={78} r={11} fill="#4EAE85" />
            <text x={412} y={162} textAnchor="middle" fill="#93C5FD" fontSize="11.5">深焦景深（前中后景全部清晰）</text>
          </g>
        );
      case 'continuity':
      case 'shot-reverse':
        return (
          <g>
            <line x1={80} y1={90} x2={480} y2={90} stroke="#C95B5B" strokeWidth="1.8" strokeDasharray="6 4" />
            <circle cx={170} cy={90} r={18} fill="#1E3050" stroke="#F1F5FA" strokeWidth="1.6" />
            <text x={170} y={94} textAnchor="middle" fill="#F1F5FA" fontSize="12">A</text>
            <circle cx={390} cy={90} r={18} fill="#1E3050" stroke="#F1F5FA" strokeWidth="1.6" />
            <text x={390} y={94} textAnchor="middle" fill="#F1F5FA" fontSize="12">B</text>
            <path d="M 120 90 A 160 72 0 0 0 440 90" fill="rgba(212,175,95,0.1)" stroke="#D4AF5F" />
            <rect x={198} y={136} width={26} height={16} rx={2} fill="#D4AF5F" />
            <rect x={334} y={136} width={26} height={16} rx={2} fill="#D4AF5F" />
            <text x={280} y={38} textAnchor="middle" fill="#FCA5A5" fontSize="11.5">越轴禁区（跨过 180° 轴线会导致左右方向错乱）</text>
            <text x={280} y={170} textAnchor="middle" fill="#E8CA82" fontSize="11.5">180° 轴线同侧安全机位区（保持 A 看右、B 看左）</text>
          </g>
        );
      case 'montage':
      case 'parallel':
      case 'cross-cutting':
      case 'jump-cut':
        return (
          <g>
            <rect x={30} y={40} width={128} height={74} rx={4} fill="#111C33" stroke="#D4AF5F" />
            <text x={94} y={76} textAnchor="middle" fill="#F1F5FA" fontSize="13">镜头 A</text>
            <text x={94} y={95} textAnchor="middle" fill="#94A3B8" fontSize="10.5">演员凝视</text>
            <text x={176} y={84} textAnchor="middle" fill="#D4AF5F" fontSize="22" fontWeight="700">+</text>
            <rect x={196} y={40} width={128} height={74} rx={4} fill="#111C33" stroke="#79A8CE" />
            <text x={260} y={76} textAnchor="middle" fill="#F1F5FA" fontSize="13">镜头 B</text>
            <text x={260} y={95} textAnchor="middle" fill="#94A3B8" fontSize="10.5">汤 / 棺材 / 笑脸</text>
            <text x={344} y={84} textAnchor="middle" fill="#D4AF5F" fontSize="22" fontWeight="700">=</text>
            <rect x={364} y={32} width={166} height={90} rx={4} fill="rgba(212,175,95,0.14)" stroke="#E8CA82" strokeWidth="1.5" />
            <text x={447} y={72} textAnchor="middle" fill="#E8CA82" fontSize="13.5" fontWeight="700">新情绪 / 含义 C</text>
            <text x={447} y={94} textAnchor="middle" fill="#CBD5E1" fontSize="10.5">饥饿 / 悲伤 / 喜悦</text>
            <text x={280} y={154} textAnchor="middle" fill="#94A3B8" fontSize="11.5">剪辑并置原理：电影意义诞生于两个镜头的碰撞之间</text>
          </g>
        );
      case 'lighting':
        return (
          <g>
            <circle cx={280} cy={84} r={22} fill="#1E3050" stroke="#F1F5FA" strokeWidth="1.8" />
            <text x={280} y={88} textAnchor="middle" fill="#F1F5FA" fontSize="11">主体</text>
            <circle cx={140} cy={132} r={14} fill="#D4AF5F" />
            <line x1={154} y1={126} x2={260} y2={92} stroke="#D4AF5F" strokeWidth="2" />
            <text x={118} y={162} textAnchor="middle" fill="#E8CA82" fontSize="11">主光 Key Light</text>
            <circle cx={420} cy={132} r={11} fill="#79A8CE" />
            <line x1={408} y1={126} x2={300} y2={92} stroke="#79A8CE" strokeWidth="1.4" strokeDasharray="4 3" />
            <text x={432} y={162} textAnchor="middle" fill="#93C5FD" fontSize="11">辅光 Fill Light</text>
            <circle cx={340} cy={26} r={10} fill="#F1F5FA" />
            <line x1={332} y1={35} x2={294} y2={66} stroke="#F1F5FA" strokeWidth="1.4" strokeDasharray="3 3" />
            <text x={428} y={30} textAnchor="middle" fill="#CBD5E1" fontSize="11">轮廓光 Back Light</text>
          </g>
        );
      case 'diegetic':
      case 'offscreen':
      case 'score':
      case 'sound-effects':
      case 'ambient':
      case 'sound-narrative':
        return (
          <g>
            <rect x={36} y={24} width={236} height={124} rx={6} fill="#080E1B" stroke="#79A8CE" />
            <text x={154} y={50} textAnchor="middle" fill="#93C5FD" fontSize="12.5" fontWeight="700">画内音（Diegetic）</text>
            <text x={154} y={76} textAnchor="middle" fill="#CBD5E1" fontSize="11">故事世界内真实发出的声音</text>
            <text x={154} y={100} textAnchor="middle" fill="#94A3B8" fontSize="10.5">角色对白 · 脚步声 · 收音机音乐</text>
            <text x={154} y={124} textAnchor="middle" fill="#7ee0b6" fontSize="10.5">角色与观众同时听见</text>

            <rect x={290} y={24} width={236} height={124} rx={6} fill="#080E1B" stroke="#D4AF5F" />
            <text x={408} y={50} textAnchor="middle" fill="#E8CA82" fontSize="12.5" fontWeight="700">画外音（Non-diegetic）</text>
            <text x={408} y={76} textAnchor="middle" fill="#CBD5E1" fontSize="11">叠加于故事之上的叙事声音</text>
            <text x={408} y={100} textAnchor="middle" fill="#94A3B8" fontSize="10.5">情绪配乐 · 上帝视角旁白</text>
            <text x={408} y={124} textAnchor="middle" fill="#E8CA82" fontSize="10.5">仅观众听见，塑造情绪与反讽</text>
          </g>
        );
      case 'three-act':
      case 'character-arc':
        return (
          <g>
            <line x1={40} y1={142} x2={520} y2={142} stroke="#475569" />
            <line x1={170} y1={24} x2={170} y2={142} stroke="#D4AF5F" strokeOpacity="0.4" strokeDasharray="4 4" />
            <line x1={400} y1={24} x2={400} y2={142} stroke="#D4AF5F" strokeOpacity="0.4" strokeDasharray="4 4" />
            <path
              d="M 46 130 L 170 106 L 285 84 L 400 96 L 468 34 L 512 112"
              fill="none"
              stroke="#E8CA82"
              strokeWidth="2.4"
            />
            <circle cx={170} cy={106} r={5} fill="#D4AF5F" />
            <circle cx={285} cy={84} r={5} fill="#79A8CE" />
            <circle cx={468} cy={34} r={6} fill="#C95B5B" />
            <text x={105} y={162} textAnchor="middle" fill="#CBD5E1" fontSize="11">第一幕：建置</text>
            <text x={285} y={162} textAnchor="middle" fill="#CBD5E1" fontSize="11">第二幕：对抗与中点</text>
            <text x={460} y={162} textAnchor="middle" fill="#CBD5E1" fontSize="11">第三幕：高潮与结局</text>
            <text x={468} y={22} textAnchor="middle" fill="#FCA5A5" fontSize="10.5">戏剧高潮 Climax</text>
          </g>
        );
      case 'nonlinear':
      case 'multi-thread':
        return (
          <g>
            <text x={52} y={48} fill="#94A3B8" fontSize="11">真实时间：</text>
            {[1, 2, 3, 4].map((n, i) => (
              <g key={n}>
                <rect x={128 + i * 96} y={30} width={72} height={28} rx={4} fill="#111C33" stroke="#64748B" />
                <text x={164 + i * 96} y={48} textAnchor="middle" fill="#CBD5E1" fontSize="11">事件 {n}</text>
              </g>
            ))}
            <text x={52} y={118} fill="#E8CA82" fontSize="11">银幕叙事：</text>
            {[3, 1, 4, 2].map((n, i) => (
              <g key={n}>
                <rect x={128 + i * 96} y={100} width={72} height={28} rx={4} fill="rgba(212,175,95,0.16)" stroke="#D4AF5F" />
                <text x={164 + i * 96} y={118} textAnchor="middle" fill="#E8CA82" fontSize="11">段落 {n}</text>
              </g>
            ))}
            <text x={280} y={162} textAnchor="middle" fill="#94A3B8" fontSize="11">重组事件顺序，使悬念、记忆或因果对照成为表达本身</text>
          </g>
        );
      default:
        return (
          <g>
            <rect x={44} y={24} width={472} height={116} rx={6} fill="#080E1B" stroke="#D4AF5F" strokeOpacity="0.6" />
            <circle cx={148} cy={82} r={34} fill="#14233E" stroke="#D4AF5F" strokeWidth="1.5" />
            <line x1={188} y1={82} x2={340} y2={82} stroke="#E8CA82" strokeWidth="1.6" strokeDasharray="5 4" />
            <polygon points="340,76 354,82 340,88" fill="#E8CA82" />
            <rect x={364} y={50} width={114} height={64} rx={4} fill="#14233E" stroke="#79A8CE" strokeWidth="1.4" />
            <text x={148} y={86} textAnchor="middle" fill="#E8CA82" fontSize="12">视听技法</text>
            <text x={421} y={86} textAnchor="middle" fill="#F1F5FA" fontSize="12">观众心理</text>
            <text x={280} y={162} textAnchor="middle" fill="#CBD5E1" fontSize="11.5">
              {title} · 形式选择决定观影感受与叙事意义
            </text>
          </g>
        );
    }
  };

  return (
    <div
      style={{
        background: '#060A14',
        border: '1px solid var(--gold-border)',
        borderRadius: 8,
        padding: '12px 14px',
        margin: '16px 0',
      }}
    >
      <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--gold)', marginBottom: 6, letterSpacing: '0.14em' }}>
        ORIGINAL DIAGRAM · 电影语言原理示意图
      </div>
      <svg viewBox="0 0 560 180" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label={`${title} 原理示意图`}>
        {renderGraphic()}
      </svg>
    </div>
  );
};
