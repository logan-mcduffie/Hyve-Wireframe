import { type ReactNode, useState } from 'react';
import {
  Files, Search, GitBranch, Settings, Play, ChevronDown,
  FolderOpen, FileText, Minus, Square, X, Terminal, AlertCircle,
  Wrench, Palette, Workflow
} from 'lucide-react';
import { HexagonLogo } from './HexagonLogo';
import { Dropdown } from './Dropdown';

interface IDELayoutProps {
  children: ReactNode;
  onOpenNewMod?: () => void;
  onOpenSettings?: () => void;
}

export function IDELayout({
  children,
  onOpenNewMod,
  onOpenSettings
}: IDELayoutProps) {
  const [activeTab, setActiveTab] = useState<'hystudio' | 'hylogic' | 'code'>('hystudio');
  const [bottomTab, setBottomTab] = useState<'console' | 'problems' | 'tests'>('console');

  const runDropdownItems = [
    { label: 'Run Mod', icon: <Play size={14} />, onClick: () => {}, shortcut: 'F5' },
    { label: 'Run with Debugging', icon: <Wrench size={14} />, onClick: () => {}, shortcut: 'Ctrl+F5' },
    { divider: true },
    { label: 'Build Only', icon: <Wrench size={14} />, onClick: () => {} },
    { label: 'Clean & Rebuild', icon: <Wrench size={14} />, onClick: () => {} },
    { divider: true },
    { label: 'Run Configuration...', icon: <Settings size={14} />, onClick: () => {} },
  ];

  return (
    <div className="app">
      {/* Title Bar */}
      <div className="title-bar">
        <div className="title-bar-logo">
          <HexagonLogo size={18} />
          <span>Hyve</span>
        </div>
        <div className="title-bar-menu">
          <div className="title-bar-menu-item">File</div>
          <div className="title-bar-menu-item">Edit</div>
          <div className="title-bar-menu-item">View</div>
          <div className="title-bar-menu-item">Build</div>
          <div className="title-bar-menu-item">Help</div>
        </div>
        <div className="title-bar-project">
          MyAwesomeMod — Hyve IDE
        </div>
        <div className="title-bar-controls">
          <div className="title-bar-control"><Minus size={14} /></div>
          <div className="title-bar-control"><Square size={12} /></div>
          <div className="title-bar-control close"><X size={14} /></div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="toolbar">
        <div className="toolbar-group">
          <button className="toolbar-btn" onClick={onOpenNewMod}>
            <FolderOpen size={16} />
            <span>New Mod</span>
          </button>
        </div>

        <div className="toolbar-divider" />

        <div className="toolbar-spacer" />

        <div className="toolbar-group">
          <Dropdown
            trigger={
              <button className="toolbar-btn toolbar-btn-run toolbar-btn-dropdown">
                <Play size={14} />
                <span>Run</span>
                <ChevronDown size={12} className="toolbar-dropdown-arrow" />
              </button>
            }
            items={runDropdownItems}
          />
        </div>

        <div className="toolbar-divider" />

        <div className="toolbar-group">
          <button className="toolbar-btn" onClick={onOpenSettings}>
            <Settings size={16} />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Activity Bar */}
        <div className="activity-bar">
          <div className="activity-bar-item active">
            <Files size={22} />
          </div>
          <div className="activity-bar-item">
            <Search size={22} />
          </div>
          <div className="activity-bar-item">
            <GitBranch size={22} />
          </div>
          <div className="activity-bar-spacer" />
          <div className="activity-bar-item" onClick={onOpenSettings}>
            <Settings size={22} />
          </div>
        </div>

        {/* Sidebar */}
        <div className="sidebar">
          <div className="sidebar-header">
            <span className="sidebar-title">Explorer</span>
          </div>
          <div className="sidebar-content">
            <div className="file-tree-item">
              <FolderOpen size={16} className="file-tree-icon folder" />
              <span>MyAwesomeMod</span>
            </div>
            <div className="file-tree-children">
              <div className="file-tree-item">
                <FolderOpen size={16} className="file-tree-icon folder" />
                <span>src</span>
              </div>
              <div className="file-tree-children">
                <div className="file-tree-item active">
                  <Palette size={16} className="file-tree-icon file-ui" />
                  <span>inventory.ui</span>
                </div>
                <div className="file-tree-item">
                  <Workflow size={16} className="file-tree-icon file-logic" />
                  <span>combat.blueprint</span>
                </div>
                <div className="file-tree-item">
                  <FileText size={16} className="file-tree-icon" />
                  <span>Main.java</span>
                </div>
              </div>
              <div className="file-tree-item">
                <FileText size={16} className="file-tree-icon" />
                <span>build.gradle</span>
              </div>
            </div>
          </div>
        </div>

        {/* Editor Area */}
        <div className="editor-area">
          {/* Editor Tabs */}
          <div className="editor-tabs">
            <div
              className={`editor-tab ${activeTab === 'hystudio' ? 'active' : ''}`}
              onClick={() => setActiveTab('hystudio')}
            >
              <Palette size={14} style={{ color: 'var(--color-purple)' }} />
              <span>inventory.ui</span>
              <X size={14} className="editor-tab-close" />
            </div>
            <div
              className={`editor-tab ${activeTab === 'hylogic' ? 'active' : ''}`}
              onClick={() => setActiveTab('hylogic')}
            >
              <Workflow size={14} style={{ color: 'var(--color-info)' }} />
              <span>combat.blueprint</span>
              <X size={14} className="editor-tab-close" />
            </div>
            <div
              className={`editor-tab ${activeTab === 'code' ? 'active' : ''}`}
              onClick={() => setActiveTab('code')}
            >
              <FileText size={14} />
              <span>Main.java</span>
              <X size={14} className="editor-tab-close" />
            </div>
          </div>

          {/* Editor Content */}
          <div className="editor-content">
            {children}
          </div>
        </div>
      </div>

      {/* Bottom Panel */}
      <div className="bottom-panel">
        <div className="bottom-panel-header">
          <div className="bottom-panel-tabs">
            <div
              className={`bottom-panel-tab ${bottomTab === 'console' ? 'active' : ''}`}
              onClick={() => setBottomTab('console')}
            >
              <Terminal size={14} style={{ marginRight: 4, verticalAlign: 'middle' }} />
              Console
            </div>
            <div
              className={`bottom-panel-tab ${bottomTab === 'problems' ? 'active' : ''}`}
              onClick={() => setBottomTab('problems')}
            >
              <AlertCircle size={14} style={{ marginRight: 4, verticalAlign: 'middle' }} />
              Problems
            </div>
          </div>
        </div>
        <div className="bottom-panel-content">
          {bottomTab === 'console' && (
            <>
              <div style={{ color: 'var(--color-text-disabled)' }}>[14:32:05] Build started...</div>
              <div style={{ color: 'var(--color-success)' }}>[14:32:08] Build successful (3.2s)</div>
              <div style={{ color: 'var(--color-text-disabled)' }}>[14:32:08] Starting Hytale with mod...</div>
            </>
          )}
          {bottomTab === 'problems' && (
            <div style={{ color: 'var(--color-text-disabled)' }}>No problems detected</div>
          )}
        </div>
      </div>

      {/* Status Bar */}
      <div className="status-bar">
        <div className="status-bar-left">
          <div className="status-item">
            <GitBranch size={14} />
            <span>main</span>
          </div>
          <div className="status-item">
            <div className="status-dot" />
            <span>Ready</span>
          </div>
        </div>
        <div className="status-bar-right">
          <div className="status-item">Gradle 8.5</div>
          <div className="status-item">JDK 21</div>
        </div>
      </div>
    </div>
  );
}
