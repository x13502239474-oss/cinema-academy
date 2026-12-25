import React, { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Clapperboard,
  Compass,
  Download,
  Film,
  Globe2,
  GraduationCap,
  Home,
  Layers,
  Library,
  Menu,
  Search,
  Sparkles,
  Tv,
  Users,
  Video,
  X,
} from 'lucide-react';
import { useScrollMemory } from '../hooks/useScrollMemory';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const NAV_GROUPS = [
  {
    label: '学院总览',
    items: [
      { to: '/', label: '学院首页', icon: Home, end: true },
      { to: '/courses', label: '学习课程体系', icon: GraduationCap },
      { to: '/atlas', label: '三维知识地图', icon: Compass },
      { to: '/search', label: '全站检索', icon: Search },
    ],
  },
  {
    label: '历史与地域维度',
    items: [
      { to: '/history', label: '世界电影史（20章）', icon: BookOpen },
      { to: '/countries', label: '国别电影史与地图', icon: Globe2 },
      { to: '/movements', label: '电影运动与流派图谱', icon: Layers },
      { to: '/korea', label: '韩国电影与韩剧专题', icon: Sparkles },
    ],
  },
  {
    label: '艺术、人物与片库',
    items: [
      { to: '/language', label: '电影艺术语言', icon: Video },
      { to: '/genres', label: '电影类型百科', icon: Clapperboard },
      { to: '/directors', label: '世界导演档案馆', icon: Users },
      { to: '/works', label: '经典影视数据库', icon: Film },
      { to: '/industry', label: '当代影视工业', icon: Tv },
    ],
  },
  {
    label: '个人学习档案',
    items: [{ to: '/library', label: '个人观影与学习中心', icon: Library }],
  },
];

export const Layout: React.FC = () => {
  useScrollMemory();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchInput, setSearchInput] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallEvent(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchInput.trim();
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  };

  const handleInstall = async () => {
    if (!installEvent) return;
    await installEvent.prompt();
    setInstallEvent(null);
  };

  const isHome = location.pathname === '/' || location.pathname === '';

  const renderNavLinks = () => (
    <>
      {NAV_GROUPS.map((group) => (
        <div key={group.label}>
          <div className="sidebar-group-label">{group.label}</div>
          {group.items.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      ))}
    </>
  );

  return (
    <div className="app-shell">
      <aside className="desktop-sidebar" aria-label="主导航">
        <Link to="/" className="brand-plate">
          <span className="brand-kicker">CINEMA ACADEMY · 1895</span>
          <div className="brand-title">世界电影史</div>
          <div className="brand-sub">历史 · 地域 · 艺术三维电影学院</div>
        </Link>
        <nav className="sidebar-nav">{renderNavLinks()}</nav>
        <div className="sidebar-footer">
          纯前端离线 PWA · 数据仅存本机
        </div>
      </aside>

      <div className="main-column">
        <header className="top-header">
          <div className="topbar-left">
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="打开完整菜单"
              onClick={() => setDrawerOpen(true)}
            >
              <Menu size={18} />
            </button>
            {!isHome && (
              <button
                type="button"
                className="back-btn"
                onClick={() => navigate(-1)}
                aria-label="返回上一页"
              >
                <ArrowLeft size={14} />
                <span>返回</span>
              </button>
            )}
            <Link to="/" className="topbar-title-mobile">
              Cinema Academy｜世界电影史
            </Link>
          </div>

          <form className="topbar-search-form" onSubmit={handleSearchSubmit} role="search">
            <Search size={15} color="var(--ink-muted)" />
            <input
              type="search"
              className="topbar-search-input"
              placeholder="搜电影、剧集、导演、流派、术语、国家、年代…"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </form>

          <div className="topbar-actions">
            {installEvent && (
              <button type="button" className="btn btn-primary" onClick={handleInstall} style={{ padding: '6px 10px', fontSize: 12.5 }}>
                <Download size={14} />
                安装应用
              </button>
            )}
            <Link to="/search" className="back-btn" aria-label="全站搜索">
              <Search size={14} />
              <span>检索</span>
            </Link>
          </div>
        </header>

        <main className="page-main">
          <Outlet />
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav" aria-label="底部导航">
        <NavLink to="/" end className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}>
          <Home size={19} />
          <span>首页</span>
        </NavLink>
        <NavLink to="/history" className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}>
          <BookOpen size={19} />
          <span>电影史</span>
        </NavLink>
        <NavLink to="/courses" className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}>
          <GraduationCap size={19} />
          <span>课程</span>
        </NavLink>
        <NavLink to="/works" className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}>
          <Film size={19} />
          <span>片库</span>
        </NavLink>
        <NavLink to="/library" className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}>
          <Library size={19} />
          <span>我的</span>
        </NavLink>
      </nav>

      {/* Mobile Full Directory Drawer */}
      {drawerOpen && (
        <div className="drawer-backdrop" onClick={() => setDrawerOpen(false)}>
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div>
                <div className="brand-kicker">CINEMA ACADEMY</div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, fontWeight: 700 }}>学院目录</div>
              </div>
              <button type="button" className="back-btn" onClick={() => setDrawerOpen(false)} aria-label="关闭菜单">
                <X size={16} />
              </button>
            </div>
            {renderNavLinks()}
          </div>
        </div>
      )}
    </div>
  );
};
