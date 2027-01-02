import React, { useEffect, useState } from 'react';
import {
  Award,
  BarChart3,
  Bell,
  BookOpen,
  Bot,
  Briefcase,
  Calculator,
  Calendar,
  Code2,
  Compass,
  Cpu,
  FileText,
  FolderGit2,
  GraduationCap,
  LayoutDashboard,
  Lock,
  Map,
  Menu,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Settings,
  Sparkles,
  Sun,
  Target,
  X
} from 'lucide-react';
import {
  ActiveRoute,
  GateProgressState,
  MockTest,
  PlacementState,
  SharedState,
  WorkspaceId
} from './types';
import {
  loadGateState,
  loadPlacementState,
  loadSharedState,
  saveGateState,
  savePlacementState,
  saveSharedState
} from './store/vinsiosStore';
import { TOPICS } from './data/topics';
import { ALL_MOCKS } from './data/mocks';
import { DSA_PROBLEMS, PORTFOLIO_PROJECTS } from './data/placementData';
import { GateDashboard } from './components/gate/GateDashboard';
import { GatePracticeAndTopics } from './components/gate/GatePracticeAndTopics';
import { GateMocks } from './components/gate/GateMocks';
import { GateResources } from './components/gate/GateResources';
import { GateRoadmapAndRevision } from './components/gate/GateRoadmapAndRevision';
import { PlacementDashboard } from './components/placement/PlacementDashboard';
import { PlacementRoadmap } from './components/placement/PlacementRoadmap';
import { DSALab } from './components/placement/DSALab';
import { ProjectStudio } from './components/placement/ProjectStudio';
import { InternshipAndCerts } from './components/placement/InternshipAndCerts';
import { PlacementRoleStudio } from './components/placement/PlacementRoleStudio';
import { PlacementOAsAndDefense } from './components/placement/PlacementOAsAndDefense';
import { AIMentorWorkspace } from './components/ai/AIMentorWorkspace';
import { SharedModules } from './components/shared/SharedModules';
import { VirtualCalculator } from './components/VirtualCalculator';
import { PinLockScreen } from './components/PinLockScreen';
import { isSessionUnlocked, setSessionUnlocked, touchPinSession } from './store/pinAuth';

interface NavEntry {
  id: ActiveRoute;
  label: string;
  icon: React.ReactNode;
  badge?: string;
}

export function App() {
  const [workspace, setWorkspace] = useState<WorkspaceId>('gate');
  const [route, setRoute] = useState<ActiveRoute>('gate-dashboard');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Persisted Workspace-Isolated States
  const [gate, setGate] = useState<GateProgressState>(() => loadGateState());
  const [placement, setPlacement] = useState<PlacementState>(() => loadPlacementState());
  const [shared, setShared] = useState<SharedState>(() => loadSharedState());

  // GATE Topic & Mock states
  const [selectedTopicId, setSelectedTopicId] = useState<string>(TOPICS[0].id);
  const [topicSubtab, setTopicSubtab] = useState<'practice' | 'theory' | 'visual' | 'interactive' | 'quizzes' | 'tricks'>('practice');
  const [activeMock, setActiveMock] = useState<MockTest | null>(null);

  // Global utilities
  const [unlocked, setUnlocked] = useState<boolean>(() => isSessionUnlocked());
  const [calcOpen, setCalcOpen] = useState(false);
  const [timerSec, setTimerSec] = useState(0);
  const [timerOn, setTimerOn] = useState(false);

  useEffect(() => {
    saveGateState(gate);
  }, [gate]);

  useEffect(() => {
    savePlacementState(placement);
  }, [placement]);

  useEffect(() => {
    saveSharedState(shared);
    document.documentElement.setAttribute('data-theme', shared.settings.theme);
  }, [shared]);

  useEffect(() => {
    if (!timerOn) return;
    const id = setInterval(() => setTimerSec(s => s + 1), 1000);
    return () => clearInterval(id);
  }, [timerOn]);

  const unreadNotifs = shared.notifications.filter(n => !n.read).length;

  const sharedNav: NavEntry[] = [
    { id: 'overview', label: 'Overview', icon: <Compass size={15} /> },
    { id: 'calendar', label: 'Calendar', icon: <Calendar size={15} /> },
    { id: 'ai-mentor', label: 'AI Mentor', icon: <Bot size={15} /> },
    { id: 'notes', label: 'Notes Library', icon: <FileText size={15} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={15} />, badge: unreadNotifs > 0 ? String(unreadNotifs) : undefined },
    { id: 'analytics', label: 'Analytics', icon: <BarChart3 size={15} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={15} /> }
  ];

  const gateNav: NavEntry[] = [
    { id: 'gate-dashboard', label: 'Dashboard', icon: <LayoutDashboard size={15} /> },
    { id: 'gate-mission', label: 'Mission', icon: <Target size={15} /> },
    { id: 'gate-practice', label: 'Practice Arena', icon: <Code2 size={15} /> },
    { id: 'gate-mocks', label: 'Mock Tests', icon: <FileText size={15} /> },
    { id: 'gate-resources', label: 'Resources', icon: <BookOpen size={15} /> },
    { id: 'gate-guruji', label: 'Guruji AI', icon: <Sparkles size={15} /> },
    { id: 'gate-roadmap', label: 'Roadmap', icon: <Map size={15} /> },
    { id: 'gate-revision', label: 'Revision Vault', icon: <RotateCcw size={15} /> },
    { id: 'gate-analytics', label: 'Performance Analytics', icon: <BarChart3 size={15} /> }
  ];

  const placementNav: NavEntry[] = [
    { id: 'place-dashboard', label: 'Dashboard', icon: <LayoutDashboard size={15} /> },
    { id: 'place-roadmap', label: 'My Learning Roadmap', icon: <Map size={15} /> },
    { id: 'place-dsa', label: 'DSA & Coding', icon: <Code2 size={15} /> },
    { id: 'place-aiml', label: 'Role-Wise Studio', icon: <Cpu size={15} /> },
    { id: 'place-projects', label: 'Projects Studio', icon: <FolderGit2 size={15} /> },
    { id: 'place-internships', label: 'Internship Radar', icon: <Briefcase size={15} /> },
    { id: 'place-certifications', label: 'Certifications', icon: <Award size={15} /> },
    { id: 'place-prep', label: 'Mock OAs & Defense', icon: <GraduationCap size={15} /> },
    { id: 'place-career-ai', label: 'Career AI', icon: <Sparkles size={15} /> },
    { id: 'place-analytics', label: 'Progress Analytics', icon: <BarChart3 size={15} /> }
  ];

  useEffect(() => {
    if (!unlocked) return;
    touchPinSession();
    const id = setInterval(() => touchPinSession(), 60000);
    return () => clearInterval(id);
  }, [unlocked]);

  useEffect(() => {
    if (!unlocked) return;
    const baseState = { vinsios: true, ws: workspace, route, topicId: selectedTopicId };
    if (!window.history.state?.vinsios) {
      window.history.replaceState(baseState, '', `#${route}`);
      window.history.pushState(baseState, '', `#${route}`);
    }
    const onPopState = (e: PopStateEvent) => {
      if (mobileNavOpen) {
        setMobileNavOpen(false);
        window.history.pushState({ vinsios: true, ws: workspace, route, topicId: selectedTopicId }, '', `#${route}`);
        return;
      }
      if (calcOpen) {
        setCalcOpen(false);
        window.history.pushState({ vinsios: true, ws: workspace, route, topicId: selectedTopicId }, '', `#${route}`);
        return;
      }
      if (activeMock) {
        setActiveMock(null);
        window.history.pushState({ vinsios: true, ws: workspace, route, topicId: selectedTopicId }, '', `#${route}`);
        return;
      }
      const st = e.state;
      if (st?.vinsios && st.route) {
        setWorkspace(st.ws || 'gate');
        setRoute(st.route);
        if (st.topicId) setSelectedTopicId(st.topicId);
      } else {
        const fallbackRoute: ActiveRoute = workspace === 'gate' ? 'gate-dashboard' : 'place-dashboard';
        setRoute(fallbackRoute);
        window.history.pushState({ vinsios: true, ws: workspace, route: fallbackRoute, topicId: selectedTopicId }, '', `#${fallbackRoute}`);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [unlocked, workspace, route, selectedTopicId, mobileNavOpen, calcOpen, activeMock]);

  const pushNavHistory = (ws: WorkspaceId, nextRoute: ActiveRoute, topicId?: string) => {
    touchPinSession();
    try {
      window.history.pushState(
        { vinsios: true, ws, route: nextRoute, topicId: topicId || selectedTopicId },
        '',
        `#${nextRoute}`
      );
    } catch {
      // Ignore history errors
    }
  };

  const handleSwitchWorkspace = (ws: WorkspaceId, targetRoute?: ActiveRoute) => {
    const nextRoute = targetRoute || (ws === 'gate' ? 'gate-dashboard' : 'place-dashboard');
    setWorkspace(ws);
    setRoute(nextRoute);
    setMobileNavOpen(false);
    pushNavHistory(ws, nextRoute);
  };

  const handleNavigate = (r: ActiveRoute) => {
    setRoute(r);
    setMobileNavOpen(false);
    pushNavHistory(workspace, r);
  };

  const handleJumpToTopic = (topicId: string, subtab: 'practice' | 'theory' | 'visual' | 'tricks' = 'practice') => {
    setSelectedTopicId(topicId);
    setTopicSubtab(subtab);
    setWorkspace('gate');
    setRoute('gate-practice');
    pushNavHistory('gate', 'gate-practice', topicId);
  };

  const handleStartMock = (mockId: string) => {
    const found = ALL_MOCKS.find(m => m.id === mockId) || ALL_MOCKS[0];
    setActiveMock(found);
    setWorkspace('gate');
    setRoute('gate-mocks');
    pushNavHistory('gate', 'gate-mocks');
  };

  const handleAskGuruji = (prompt: string) => {
    setWorkspace('gate');
    setRoute('gate-guruji');
    // Seed a user prompt note if needed; AIMentorWorkspace is open with current topic context
    const conv = shared.conversations.find(c => c.workspace === 'gate');
    if (conv && prompt) {
      // Just open Guruji AI with topic context; user can click send or quick prompt
    }
  };

  const handleAskCareerAI = () => {
    setWorkspace('placement');
    setRoute('place-career-ai');
  };

  const formatTimer = (s: number) => {
    const h = String(Math.floor(s / 3600)).padStart(2, '0');
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    const sec = String(s % 60).padStart(2, '0');
    return `${h}:${m}:${sec}`;
  };

  const activeTopic = TOPICS.find(t => t.id === selectedTopicId) || TOPICS[0];
  const gateMastered = Object.values(gate.completedTopics).filter(Boolean).length;
  const gateSolved = Object.values(gate.solvedProblems).filter(Boolean).length;
  const gateMocksCount = Object.keys(gate.mockResults).length;
  const dsaSolved = Object.values(placement.solvedDsaProblems).filter(Boolean).length;
  const activeProjectsCount = PORTFOLIO_PROJECTS.filter(p =>
    Object.values(placement.projects[p.id]?.completedTasks || {}).some(Boolean)
  ).length;

  const currentWsNav = workspace === 'gate' ? gateNav : placementNav;

  if (!unlocked) {
    return (
      <PinLockScreen
        onUnlocked={restored => {
          if (restored) {
            setGate(loadGateState());
            setPlacement(loadPlacementState());
            setShared(loadSharedState());
          }
          setUnlocked(true);
        }}
      />
    );
  }

  return (
    <div className="v-shell">
      {/* Sidebar */}
      <aside className={`v-sidebar ${mobileNavOpen ? 'mobile-open' : ''}`}>
        <div className="v-sidebar-brand">
          <div className="v-brand-logo">
            <div className="v-brand-mark">V</div>
            <div>
              <div>VinsiOS</div>
              <div style={{ fontSize: 10.5, color: 'var(--text-muted)', fontWeight: 500 }}>
                {workspace === 'gate' ? 'GATE 2027 Studio' : 'Placement OS'}
              </div>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-icon mobile-only"
            onClick={() => setMobileNavOpen(false)}
          >
            <X size={16} />
          </button>
        </div>

        {/* Workspace Navigation */}
        <div className="v-nav-group">
          <div className="v-nav-label">
            {workspace === 'gate' ? 'GATE 2027 Workspace' : 'Placement Workspace'}
          </div>
          {currentWsNav.map(item => {
            const isActive = route === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`v-nav-item ${isActive ? (workspace === 'placement' ? 'active-violet' : 'active') : ''}`}
                onClick={() => handleNavigate(item.id)}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge && <span className="v-nav-badge">{item.badge}</span>}
              </button>
            );
          })}
        </div>

        {/* Shared Navigation */}
        <div className="v-nav-group" style={{ marginTop: 'auto', borderTop: '1px solid var(--border)', paddingTop: 12, paddingBottom: 14 }}>
          <div className="v-nav-label">Shared OS</div>
          {sharedNav.map(item => (
            <button
              key={item.id}
              type="button"
              className={`v-nav-item ${route === item.id ? 'active' : ''}`}
              onClick={() => handleNavigate(item.id)}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.badge && <span className="v-nav-badge">{item.badge}</span>}
            </button>
          ))}
        </div>
      </aside>

      {/* Main Column */}
      <div className="v-main-wrap">
        <header className="v-topbar">
          <div className="v-topbar-left">
            <button
              type="button"
              className="btn btn-ghost btn-icon mobile-only"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>

            {/* Persistent Workspace Switcher */}
            <div className="v-ws-switcher" role="tablist" aria-label="Workspace Switcher">
              <button
                type="button"
                role="tab"
                aria-selected={workspace === 'gate'}
                className={`v-ws-btn ${workspace === 'gate' ? 'active-gate' : ''}`}
                onClick={() => handleSwitchWorkspace('gate')}
              >
                GATE 2027
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={workspace === 'placement'}
                className={`v-ws-btn ${workspace === 'placement' ? 'active-place' : ''}`}
                onClick={() => handleSwitchWorkspace('placement')}
              >
                Placement
              </button>
            </div>
          </div>

          <div className="v-topbar-right">
            {/* Shared Study Timer */}
            <div className="row-gap desktop-only" style={{ background: 'var(--bg-elevated)', padding: '4px 10px', borderRadius: 8, border: '1px solid var(--border)' }}>
              <span className="mono small">{formatTimer(timerSec)}</span>
              <button
                type="button"
                className="btn btn-ghost btn-icon"
                style={{ width: 24, height: 24 }}
                onClick={() => setTimerOn(o => !o)}
                title={timerOn ? 'Pause Timer' : 'Start Study Timer'}
              >
                {timerOn ? <Pause size={13} /> : <Play size={13} />}
              </button>
            </div>

            {workspace === 'gate' && (
              <button
                type="button"
                className="btn btn-secondary btn-sm desktop-only"
                onClick={() => setCalcOpen(true)}
              >
                <Calculator size={14} /> Calculator
              </button>
            )}

            <button
              type="button"
              className="btn btn-ghost btn-icon"
              onClick={() => {
                setSessionUnlocked(false);
                setUnlocked(false);
              }}
              title="Lock App (PIN)"
            >
              <Lock size={15} />
            </button>

            <button
              type="button"
              className="btn btn-ghost btn-icon"
              onClick={() =>
                setShared(prev => ({
                  ...prev,
                  settings: {
                    ...prev.settings,
                    theme: prev.settings.theme === 'dark' ? 'light' : 'dark'
                  }
                }))
              }
              title="Toggle Theme"
            >
              {shared.settings.theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </header>

        <main className="v-content">
          {/* GATE ROUTES */}
          {(route === 'gate-dashboard' || route === 'gate-mission') && (
            <GateDashboard
              mode={route === 'gate-mission' ? 'mission' : 'dashboard'}
              gate={gate}
              primaryPaper={shared.settings.gatePrimaryPaper}
              onUpdateGate={setGate}
              onJumpToTopic={handleJumpToTopic}
              onStartMock={handleStartMock}
              onNavigate={handleNavigate}
            />
          )}

          {route === 'gate-practice' && (
            <GatePracticeAndTopics
              gate={gate}
              selectedTopicId={selectedTopicId}
              onSelectTopic={setSelectedTopicId}
              subtab={topicSubtab}
              onChangeSubtab={setTopicSubtab}
              onUpdateGate={setGate}
              onAskGuruji={handleAskGuruji}
            />
          )}

          {route === 'gate-mocks' && (
            <GateMocks
              gate={gate}
              activeMock={activeMock}
              onSetActiveMock={setActiveMock}
              onOpenCalc={() => setCalcOpen(true)}
              onUpdateGate={setGate}
            />
          )}

          {route === 'gate-resources' && (
            <GateResources
              gate={gate}
              onUpdateGate={setGate}
              onJumpToTopic={id => handleJumpToTopic(id)}
            />
          )}

          {(route === 'gate-roadmap' || route === 'gate-revision' || route === 'gate-analytics') && (
            <GateRoadmapAndRevision
              view={
                route === 'gate-roadmap'
                  ? 'roadmap'
                  : route === 'gate-revision'
                  ? 'revision'
                  : 'analytics'
              }
              gate={gate}
              onUpdateGate={setGate}
              onJumpToTopic={handleJumpToTopic}
            />
          )}

          {route === 'gate-guruji' && (
            <AIMentorWorkspace
              workspace="gate"
              title="Guruji AI — GATE 2027 Mentor"
              subtitle="Context-aware tutor for GATE CS & DA in English, Telugu, or Tenglish."
              conversations={shared.conversations}
              onUpdateConversations={next => setShared(prev => ({ ...prev, conversations: next }))}
              lang={shared.settings.aiLang}
              level={shared.settings.aiLevel}
              onChangeLang={aiLang => setShared(prev => ({ ...prev, settings: { ...prev.settings, aiLang } }))}
              onChangeLevel={aiLevel => setShared(prev => ({ ...prev, settings: { ...prev.settings, aiLevel } }))}
              onOpenSettings={() => handleNavigate('settings')}
              contextData={{
                topicId: activeTopic.id,
                topicTitle: activeTopic.title,
                gatePaper: shared.settings.gatePrimaryPaper,
                solvedCount: gateSolved,
                masteredCount: gateMastered,
                mockCount: gateMocksCount,
                errorCount: gate.errorLog.length
              }}
            />
          )}

          {/* PLACEMENT ROUTES */}
          {route === 'place-dashboard' && (
            <PlacementDashboard
              placement={placement}
              settings={shared.settings}
              onUpdatePlacement={setPlacement}
              onNavigate={handleNavigate}
              onAskCareerAI={handleAskCareerAI}
            />
          )}

          {route === 'place-roadmap' && (
            <PlacementRoadmap
              view="roadmap"
              placement={placement}
              onUpdatePlacement={setPlacement}
              onAskCareerAI={handleAskCareerAI}
            />
          )}

          {route === 'place-aiml' && (
            <PlacementRoleStudio
              placement={placement}
              gate={gate}
              onUpdatePlacement={setPlacement}
              onUpdateGate={setGate}
              onAskCareerAI={handleAskCareerAI}
            />
          )}

          {route === 'place-dsa' && (
            <DSALab
              placement={placement}
              onUpdatePlacement={setPlacement}
              onAskCareerAI={handleAskCareerAI}
            />
          )}

          {route === 'place-projects' && (
            <ProjectStudio
              placement={placement}
              onUpdatePlacement={setPlacement}
              onAskCareerAI={handleAskCareerAI}
            />
          )}

          {(route === 'place-internships' || route === 'place-certifications') && (
            <InternshipAndCerts
              view={route === 'place-internships' ? 'internships' : 'certifications'}
              placement={placement}
              onUpdatePlacement={setPlacement}
            />
          )}

          {route === 'place-prep' && (
            <PlacementOAsAndDefense
              placement={placement}
              onUpdatePlacement={setPlacement}
              onAskCareerAI={handleAskCareerAI}
              onOpenCalc={() => setCalcOpen(true)}
            />
          )}

          {route === 'place-career-ai' && (
            <AIMentorWorkspace
              workspace="placement"
              title="Career AI — Placement & Engineering Mentor"
              subtitle="Context-aware assistant for your 180-day AI/ML & SDE roadmap, DSA, projects, and interviews."
              conversations={shared.conversations}
              onUpdateConversations={next => setShared(prev => ({ ...prev, conversations: next }))}
              lang={shared.settings.aiLang}
              level={shared.settings.aiLevel}
              onChangeLang={aiLang => setShared(prev => ({ ...prev, settings: { ...prev.settings, aiLang } }))}
              onChangeLevel={aiLevel => setShared(prev => ({ ...prev, settings: { ...prev.settings, aiLevel } }))}
              onOpenSettings={() => handleNavigate('settings')}
              contextData={{
                placementDay: placement.currentDay,
                dsaSolvedCount: dsaSolved,
                dsaLanguage: placement.dsaLanguage,
                activeProjectsCount
              }}
            />
          )}

          {route === 'place-analytics' && (
            <div className="stack-md">
              <div className="v-page-header" style={{ marginBottom: 4 }}>
                <div>
                  <h1 className="v-page-title">Placement Progress Analytics</h1>
                  <p className="v-page-subtitle">Isolated placement metrics across roadmap, DSA, projects, and internships.</p>
                </div>
              </div>
              <div className="grid-4">
                <div className="card">
                  <div className="kpi-label">Roadmap Day</div>
                  <div className="kpi-value">{placement.currentDay} / 180</div>
                </div>
                <div className="card">
                  <div className="kpi-label">DSA Problems Solved</div>
                  <div className="kpi-value">{dsaSolved} / {DSA_PROBLEMS.length}</div>
                </div>
                <div className="card">
                  <div className="kpi-label">Active Portfolio Projects</div>
                  <div className="kpi-value">{activeProjectsCount} / {PORTFOLIO_PROJECTS.length}</div>
                </div>
                <div className="card">
                  <div className="kpi-label">Tracked Applications</div>
                  <div className="kpi-value">{placement.internships.length}</div>
                </div>
              </div>
            </div>
          )}

          {/* SHARED OS ROUTES */}
          {route === 'ai-mentor' && (
            <AIMentorWorkspace
              workspace={workspace}
              title={workspace === 'gate' ? 'Shared AI Mentor (GATE Context)' : 'Shared AI Mentor (Placement Context)'}
              subtitle="Automatically adapts to your active workspace."
              conversations={shared.conversations}
              onUpdateConversations={next => setShared(prev => ({ ...prev, conversations: next }))}
              lang={shared.settings.aiLang}
              level={shared.settings.aiLevel}
              onChangeLang={aiLang => setShared(prev => ({ ...prev, settings: { ...prev.settings, aiLang } }))}
              onChangeLevel={aiLevel => setShared(prev => ({ ...prev, settings: { ...prev.settings, aiLevel } }))}
              onOpenSettings={() => handleNavigate('settings')}
              contextData={{
                topicId: activeTopic.id,
                topicTitle: activeTopic.title,
                gatePaper: shared.settings.gatePrimaryPaper,
                solvedCount: gateSolved,
                masteredCount: gateMastered,
                mockCount: gateMocksCount,
                placementDay: placement.currentDay,
                dsaSolvedCount: dsaSolved,
                dsaLanguage: placement.dsaLanguage,
                activeProjectsCount
              }}
            />
          )}

          {(route === 'overview' ||
            route === 'calendar' ||
            route === 'notes' ||
            route === 'notifications' ||
            route === 'analytics' ||
            route === 'settings') && (
            <SharedModules
              view={route}
              gate={gate}
              placement={placement}
              shared={shared}
              onUpdateGate={setGate}
              onUpdatePlacement={setPlacement}
              onUpdateShared={setShared}
              onSwitchWorkspace={handleSwitchWorkspace}
              onNavigate={handleNavigate}
            />
          )}
        </main>
      </div>

      <VirtualCalculator open={calcOpen} onClose={() => setCalcOpen(false)} />
    </div>
  );
}

export default App;
