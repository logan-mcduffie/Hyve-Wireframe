import { useState } from 'react';
import { Modal } from './Modal';
import {
  User, Palette, FolderOpen, Wrench,
  Check, Zap, BookOpen, Code, Sparkles,
  Brain, Plus
} from 'lucide-react';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

type SettingsCategory = 'general' | 'appearance' | 'build' | 'projects' | 'hivemind';

interface ExperienceLevel {
  id: 'beginner' | 'intermediate' | 'advanced';
  title: string;
  icon: React.ReactNode;
  description: string;
  features: string[];
}

const experienceLevels: ExperienceLevel[] = [
  {
    id: 'beginner',
    title: 'Beginner',
    icon: <BookOpen size={20} />,
    description: 'Guided experience with helpful defaults',
    features: [
      'Simplified UI with essential tools only',
      'Built-in tutorials and hints',
      'Auto-configured build settings',
      'Visual-first workflow (HyStudio + HyLogic)'
    ]
  },
  {
    id: 'intermediate',
    title: 'Intermediate',
    icon: <Zap size={20} />,
    description: 'Balanced view with more options',
    features: [
      'Full toolset with guided tooltips',
      'Quick access to code editor',
      'Configurable build options',
      'Git integration visible'
    ]
  },
  {
    id: 'advanced',
    title: 'Advanced',
    icon: <Code size={20} />,
    description: 'Full power, no hand-holding',
    features: [
      'All features and panels unlocked',
      'Direct Gradle/Maven access',
      'Custom run configurations',
      'Terminal and debugging tools'
    ]
  }
];

export function SettingsPanel({ isOpen, onClose }: SettingsPanelProps) {
  const [category, setCategory] = useState<SettingsCategory>('general');
  const [experienceLevel, setExperienceLevel] = useState<'beginner' | 'intermediate' | 'advanced'>('intermediate');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [autoSave, setAutoSave] = useState(true);
  const [fontSize, setFontSize] = useState('14');

  const categories = [
    { id: 'general' as const, label: 'General', icon: <User size={18} /> },
    { id: 'appearance' as const, label: 'Appearance', icon: <Palette size={18} /> },
    { id: 'hivemind' as const, label: 'Hyvemind AI', icon: <Sparkles size={18} /> },
    { id: 'build' as const, label: 'Build & Run', icon: <Wrench size={18} /> },
    { id: 'projects' as const, label: 'Projects', icon: <FolderOpen size={18} /> },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Settings"
      width={700}
    >
      <div style={{ display: 'flex', margin: -24, minHeight: 400 }}>
        {/* Sidebar */}
        <div style={{
          width: 180,
          borderRight: '1px solid var(--color-slate)',
          padding: 8
        }}>
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '10px 12px',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
                color: category === cat.id ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                background: category === cat.id ? 'var(--color-twilight)' : 'transparent',
                transition: 'all 150ms ease'
              }}
            >
              {cat.icon}
              <span style={{ fontSize: 13 }}>{cat.label}</span>
            </div>
          ))}
        </div>

        {/* Content */}
        <div style={{ flex: 1, padding: 24, overflowY: 'auto' }}>
          {category === 'general' && (
            <>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 16,
                fontWeight: 600,
                marginBottom: 20,
                color: 'var(--color-text-primary)'
              }}>
                Experience Level
              </h3>
              <p style={{
                fontSize: 13,
                color: 'var(--color-text-secondary)',
                marginBottom: 16
              }}>
                Choose your comfort level with modding tools. This adjusts the interface complexity and available features.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {experienceLevels.map((level) => (
                  <div
                    key={level.id}
                    onClick={() => setExperienceLevel(level.id)}
                    style={{
                      display: 'flex',
                      gap: 16,
                      padding: 16,
                      borderRadius: 'var(--radius-lg)',
                      border: `1px solid ${experienceLevel === level.id ? 'var(--color-honey)' : 'var(--color-slate)'}`,
                      background: experienceLevel === level.id ? 'rgba(247, 168, 0, 0.05)' : 'var(--color-deep-night)',
                      cursor: 'pointer',
                      transition: 'all 150ms ease'
                    }}
                  >
                    <div style={{
                      width: 40,
                      height: 40,
                      borderRadius: 'var(--radius-md)',
                      background: experienceLevel === level.id ? 'var(--color-honey)' : 'var(--color-slate)',
                      color: experienceLevel === level.id ? 'var(--color-deep-night)' : 'var(--color-text-secondary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      {level.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: 4
                      }}>
                        <span style={{
                          fontWeight: 600,
                          color: 'var(--color-text-primary)'
                        }}>
                          {level.title}
                        </span>
                        {experienceLevel === level.id && (
                          <Check size={16} style={{ color: 'var(--color-honey)' }} />
                        )}
                      </div>
                      <p style={{
                        fontSize: 12,
                        color: 'var(--color-text-secondary)',
                        marginBottom: 8
                      }}>
                        {level.description}
                      </p>
                      <ul style={{
                        fontSize: 11,
                        color: 'var(--color-text-disabled)',
                        margin: 0,
                        paddingLeft: 16
                      }}>
                        {level.features.map((feature, i) => (
                          <li key={i} style={{ marginBottom: 2 }}>{feature}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 24 }}>
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 16,
                  fontWeight: 600,
                  marginBottom: 16,
                  color: 'var(--color-text-primary)'
                }}>
                  General Settings
                </h3>

                <div className="form-group">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: 500, marginBottom: 2 }}>Auto-save</div>
                      <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
                        Automatically save files when switching tabs
                      </div>
                    </div>
                    <div
                      className="toggle"
                      onClick={() => setAutoSave(!autoSave)}
                    >
                      <div className={`toggle-track ${autoSave ? 'active' : ''}`}>
                        <div className="toggle-thumb" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {category === 'appearance' && (
            <>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 16,
                fontWeight: 600,
                marginBottom: 20,
                color: 'var(--color-text-primary)'
              }}>
                Appearance
              </h3>

              <div className="form-group">
                <label className="form-label">Theme</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    className={`btn ${theme === 'dark' ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setTheme('dark')}
                    style={{ flex: 1 }}
                  >
                    Dark
                  </button>
                  <button
                    className={`btn ${theme === 'light' ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setTheme('light')}
                    style={{ flex: 1 }}
                    disabled
                  >
                    Light (Coming Soon)
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Font Size</label>
                <select
                  className="input select"
                  value={fontSize}
                  onChange={(e) => setFontSize(e.target.value)}
                >
                  <option value="12">Small (12px)</option>
                  <option value="14">Medium (14px)</option>
                  <option value="16">Large (16px)</option>
                </select>
              </div>
            </>
          )}

          {category === 'hivemind' && (
            <>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 16,
                fontWeight: 600,
                marginBottom: 20,
                color: 'var(--color-text-primary)'
              }}>
                Hyvemind AI Assistant
              </h3>

              <p style={{
                fontSize: 13,
                color: 'var(--color-text-secondary)',
                marginBottom: 20,
                lineHeight: 1.6
              }}>
                Connect AI providers to power Hyvemind, your intelligent modding assistant.
              </p>

              {/* Connected Providers */}
              <div style={{ marginBottom: 24 }}>
                <div style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: 'var(--color-text-secondary)',
                  marginBottom: 12,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  Connected Providers
                </div>

                {/* Mock connected provider */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: 12,
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-success)',
                  background: 'rgba(74, 222, 128, 0.05)',
                  marginBottom: 8
                }}>
                  <div style={{
                    width: 36,
                    height: 36,
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--color-success)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white'
                  }}>
                    <Brain size={18} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      marginBottom: 2
                    }}>
                      <span style={{ fontWeight: 600, color: 'var(--color-text-primary)', fontSize: 13 }}>
                        Anthropic
                      </span>
                      <span className="badge badge-honey" style={{ fontSize: 9 }}>Default</span>
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-secondary)' }}>
                      claude-sonnet-4-20250514
                    </div>
                  </div>
                  <button className="btn btn-ghost btn-sm">
                    Configure
                  </button>
                </div>

                {/* Add provider button */}
                <button
                  className="btn btn-secondary"
                  style={{
                    width: '100%',
                    marginTop: 8,
                    justifyContent: 'center'
                  }}
                >
                  <Plus size={14} />
                  Add Provider
                </button>
              </div>

              {/* AI Behavior Settings */}
              <div>
                <div style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: 'var(--color-text-secondary)',
                  marginBottom: 12,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  Behavior
                </div>

                <div className="form-group">
                  <label className="form-label">Response Style</label>
                  <select className="input select" defaultValue="balanced">
                    <option value="concise">Concise - Brief, to-the-point answers</option>
                    <option value="balanced">Balanced - Clear explanations with examples</option>
                    <option value="detailed">Detailed - Comprehensive with context</option>
                  </select>
                </div>

                <div className="form-group">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: 500, marginBottom: 2 }}>Include code examples</div>
                      <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
                        Always show code snippets in responses
                      </div>
                    </div>
                    <div className="toggle">
                      <div className="toggle-track active">
                        <div className="toggle-thumb" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: 500, marginBottom: 2 }}>Context awareness</div>
                      <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
                        Let Hyvemind read your open files for better suggestions
                      </div>
                    </div>
                    <div className="toggle">
                      <div className="toggle-track active">
                        <div className="toggle-thumb" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </>
          )}

          {category === 'build' && (
            <>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 16,
                fontWeight: 600,
                marginBottom: 20,
                color: 'var(--color-text-primary)'
              }}>
                Build & Run
              </h3>

              <div className="form-group">
                <label className="form-label">Default Build System</label>
                <select className="input select" defaultValue="gradle">
                  <option value="gradle">Gradle (Recommended)</option>
                  <option value="maven">Maven</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">JDK Path</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    type="text"
                    className="input"
                    value="C:\Program Files\Java\jdk-21"
                    readOnly
                    style={{ flex: 1 }}
                  />
                  <button className="btn btn-secondary">
                    <FolderOpen size={16} />
                  </button>
                </div>
                <div className="form-hint">Auto-detected from system</div>
              </div>

              <div className="form-group">
                <label className="form-label">Hytale Game Path</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    type="text"
                    className="input"
                    value="C:\Program Files\Hytale"
                    readOnly
                    style={{ flex: 1 }}
                  />
                  <button className="btn btn-secondary">
                    <FolderOpen size={16} />
                  </button>
                </div>
              </div>
            </>
          )}

          {category === 'projects' && (
            <>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 16,
                fontWeight: 600,
                marginBottom: 20,
                color: 'var(--color-text-primary)'
              }}>
                Projects
              </h3>

              <div className="form-group">
                <label className="form-label">Default Project Location</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    type="text"
                    className="input"
                    value="C:\Users\logan\Documents\HytaleMods"
                    readOnly
                    style={{ flex: 1 }}
                  />
                  <button className="btn btn-secondary">
                    <FolderOpen size={16} />
                  </button>
                </div>
              </div>

              <div className="form-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 500, marginBottom: 2 }}>Open last project on startup</div>
                    <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
                      Automatically open your most recent project
                    </div>
                  </div>
                  <div className="toggle">
                    <div className="toggle-track active">
                      <div className="toggle-thumb" />
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </Modal>
  );
}
