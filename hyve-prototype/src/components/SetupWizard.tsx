import { useState } from 'react';
import {
  Check, ChevronRight, Download, FolderOpen, Zap,
  BookOpen, Code, Loader2, CheckCircle2, XCircle
} from 'lucide-react';
import { HexagonLogo } from './HexagonLogo';

interface SetupWizardProps {
  isOpen: boolean;
  onComplete: () => void;
}

type WizardStep = 'welcome' | 'experience' | 'dependencies' | 'paths' | 'complete';

interface DependencyStatus {
  name: string;
  version?: string;
  status: 'checking' | 'found' | 'missing' | 'downloading' | 'installed';
  path?: string;
}

export function SetupWizard({ isOpen, onComplete }: SetupWizardProps) {
  const [currentStep, setCurrentStep] = useState<WizardStep>('welcome');
  const [experienceLevel, setExperienceLevel] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');
  const [dependencies, setDependencies] = useState<DependencyStatus[]>([
    { name: 'Java Development Kit (JDK)', version: '21', status: 'checking' },
    { name: 'Gradle Build Tool', version: '8.5', status: 'checking' },
    { name: 'Hytale Game', status: 'checking' },
  ]);
  const [hytalePath, setHytalePath] = useState('');
  const [projectsPath, setProjectsPath] = useState('C:\\Users\\logan\\Documents\\HytaleMods');

  if (!isOpen) return null;

  const steps: { id: WizardStep; label: string }[] = [
    { id: 'welcome', label: 'Welcome' },
    { id: 'experience', label: 'Experience' },
    { id: 'dependencies', label: 'Setup' },
    { id: 'paths', label: 'Paths' },
    { id: 'complete', label: 'Ready' },
  ];

  const currentStepIndex = steps.findIndex(s => s.id === currentStep);

  const simulateCheck = () => {
    // Simulate dependency checking
    setTimeout(() => {
      setDependencies(prev => prev.map((d, i) => {
        if (i === 0) return { ...d, status: 'found', path: 'C:\\Program Files\\Java\\jdk-21', version: '21.0.2' };
        return d;
      }));
    }, 500);

    setTimeout(() => {
      setDependencies(prev => prev.map((d, i) => {
        if (i === 1) return { ...d, status: 'found', path: 'C:\\Gradle\\gradle-8.5', version: '8.5' };
        return d;
      }));
    }, 1000);

    setTimeout(() => {
      setDependencies(prev => prev.map((d, i) => {
        if (i === 2) return { ...d, status: 'found', path: 'C:\\Program Files\\Hytale' };
        return d;
      }));
      setHytalePath('C:\\Program Files\\Hytale');
    }, 1500);
  };

  const goNext = () => {
    const nextIndex = currentStepIndex + 1;
    if (nextIndex < steps.length) {
      setCurrentStep(steps[nextIndex].id);
      if (steps[nextIndex].id === 'dependencies') {
        simulateCheck();
      }
    }
  };

  const goBack = () => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) {
      setCurrentStep(steps[prevIndex].id);
    }
  };

  const experienceLevels = [
    {
      id: 'beginner' as const,
      title: 'New to Modding',
      icon: <BookOpen size={24} />,
      description: 'I\'m just getting started with Hytale modding',
      color: '#4ADE80'
    },
    {
      id: 'intermediate' as const,
      title: 'Some Experience',
      icon: <Zap size={24} />,
      description: 'I\'ve done some modding or game dev before',
      color: '#F7A800'
    },
    {
      id: 'advanced' as const,
      title: 'Experienced Developer',
      icon: <Code size={24} />,
      description: 'I\'m comfortable with Java and build tools',
      color: '#60A5FA'
    }
  ];

  const StatusIcon = ({ status }: { status: DependencyStatus['status'] }) => {
    switch (status) {
      case 'checking':
        return <Loader2 size={18} style={{ color: 'var(--color-text-secondary)', animation: 'spin 1s linear infinite' }} />;
      case 'found':
      case 'installed':
        return <CheckCircle2 size={18} style={{ color: 'var(--color-success)' }} />;
      case 'missing':
        return <XCircle size={18} style={{ color: 'var(--color-error)' }} />;
      case 'downloading':
        return <Download size={18} style={{ color: 'var(--color-honey)', animation: 'pulse 1s infinite' }} />;
    }
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'var(--color-deep-night)',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 2000
    }}>
      {/* Progress bar */}
      <div style={{
        height: 4,
        background: 'var(--color-slate)'
      }}>
        <div style={{
          height: '100%',
          width: `${((currentStepIndex + 1) / steps.length) * 100}%`,
          background: 'var(--color-honey)',
          transition: 'width 300ms ease'
        }} />
      </div>

      {/* Step indicators */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        padding: '24px 0',
        borderBottom: '1px solid var(--color-slate)'
      }}>
        <div className="wizard-steps">
          {steps.map((step, i) => (
            <div key={step.id} style={{ display: 'flex', alignItems: 'center' }}>
              <div className={`wizard-step ${currentStepIndex === i ? 'active' : ''} ${currentStepIndex > i ? 'completed' : ''}`}>
                <div className="wizard-step-number">
                  {currentStepIndex > i ? <Check size={14} /> : i + 1}
                </div>
                <span className="wizard-step-label">{step.label}</span>
              </div>
              {i < steps.length - 1 && (
                <div className={`wizard-connector ${currentStepIndex > i ? 'completed' : ''}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 48,
        overflow: 'auto'
      }}>
        {/* Welcome Step */}
        {currentStep === 'welcome' && (
          <div style={{ textAlign: 'center', maxWidth: 500 }}>
            <div style={{ marginBottom: 32 }}>
              <HexagonLogo size={80} />
            </div>
            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 36,
              fontWeight: 700,
              marginBottom: 16,
              color: 'var(--color-text-primary)'
            }}>
              Welcome to Hyve
            </h1>
            <p style={{
              fontSize: 18,
              color: 'var(--color-text-secondary)',
              marginBottom: 8
            }}>
              The all-in-one Hytale modding suite
            </p>
            <p style={{
              fontSize: 14,
              color: 'var(--color-text-disabled)',
              marginBottom: 40
            }}>
              Let's get you set up in just a few steps
            </p>
            <button className="btn btn-primary btn-lg" onClick={goNext}>
              Get Started
              <ChevronRight size={18} />
            </button>
          </div>
        )}

        {/* Experience Level Step */}
        {currentStep === 'experience' && (
          <div style={{ maxWidth: 600, width: '100%' }}>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 24,
              fontWeight: 600,
              marginBottom: 8,
              color: 'var(--color-text-primary)',
              textAlign: 'center'
            }}>
              What's your experience level?
            </h2>
            <p style={{
              fontSize: 14,
              color: 'var(--color-text-secondary)',
              marginBottom: 32,
              textAlign: 'center'
            }}>
              This helps us tailor the interface to your needs. You can change this anytime in settings.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {experienceLevels.map((level) => (
                <div
                  key={level.id}
                  onClick={() => setExperienceLevel(level.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 20,
                    padding: 20,
                    borderRadius: 'var(--radius-lg)',
                    border: `2px solid ${experienceLevel === level.id ? level.color : 'var(--color-slate)'}`,
                    background: experienceLevel === level.id ? `${level.color}10` : 'var(--color-midnight)',
                    cursor: 'pointer',
                    transition: 'all 150ms ease'
                  }}
                >
                  <div style={{
                    width: 56,
                    height: 56,
                    borderRadius: 'var(--radius-lg)',
                    background: experienceLevel === level.id ? level.color : 'var(--color-slate)',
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
                      fontWeight: 600,
                      fontSize: 16,
                      color: 'var(--color-text-primary)',
                      marginBottom: 4
                    }}>
                      {level.title}
                    </div>
                    <div style={{
                      fontSize: 13,
                      color: 'var(--color-text-secondary)'
                    }}>
                      {level.description}
                    </div>
                  </div>
                  {experienceLevel === level.id && (
                    <Check size={24} style={{ color: level.color }} />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Dependencies Step */}
        {currentStep === 'dependencies' && (
          <div style={{ maxWidth: 500, width: '100%' }}>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 24,
              fontWeight: 600,
              marginBottom: 8,
              color: 'var(--color-text-primary)',
              textAlign: 'center'
            }}>
              Checking your system
            </h2>
            <p style={{
              fontSize: 14,
              color: 'var(--color-text-secondary)',
              marginBottom: 32,
              textAlign: 'center'
            }}>
              We're looking for the tools you'll need to build mods
            </p>

            <div style={{
              background: 'var(--color-midnight)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--color-slate)',
              overflow: 'hidden'
            }}>
              {dependencies.map((dep, i) => (
                <div
                  key={dep.name}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    padding: 16,
                    borderBottom: i < dependencies.length - 1 ? '1px solid var(--color-slate)' : 'none'
                  }}
                >
                  <StatusIcon status={dep.status} />
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontWeight: 500,
                      color: 'var(--color-text-primary)',
                      marginBottom: 2
                    }}>
                      {dep.name}
                    </div>
                    {dep.path && (
                      <div style={{
                        fontSize: 11,
                        color: 'var(--color-text-disabled)',
                        fontFamily: 'var(--font-mono)'
                      }}>
                        {dep.path}
                      </div>
                    )}
                  </div>
                  {dep.version && dep.status === 'found' && (
                    <span className="badge badge-success">{dep.version}</span>
                  )}
                  {dep.status === 'missing' && (
                    <button className="btn btn-primary btn-sm">
                      <Download size={14} />
                      Install
                    </button>
                  )}
                </div>
              ))}
            </div>

            <p style={{
              fontSize: 12,
              color: 'var(--color-text-disabled)',
              marginTop: 16,
              textAlign: 'center'
            }}>
              All dependencies found! Click continue to proceed.
            </p>
          </div>
        )}

        {/* Paths Step */}
        {currentStep === 'paths' && (
          <div style={{ maxWidth: 500, width: '100%' }}>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 24,
              fontWeight: 600,
              marginBottom: 8,
              color: 'var(--color-text-primary)',
              textAlign: 'center'
            }}>
              Configure paths
            </h2>
            <p style={{
              fontSize: 14,
              color: 'var(--color-text-secondary)',
              marginBottom: 32,
              textAlign: 'center'
            }}>
              Tell us where to find Hytale and where to store your projects
            </p>

            <div className="form-group">
              <label className="form-label">Hytale Installation</label>
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  type="text"
                  className="input"
                  value={hytalePath}
                  onChange={(e) => setHytalePath(e.target.value)}
                  placeholder="C:\Program Files\Hytale"
                />
                <button className="btn btn-secondary">
                  <FolderOpen size={16} />
                </button>
              </div>
              <div className="form-hint">Auto-detected from your system</div>
            </div>

            <div className="form-group">
              <label className="form-label">Projects Folder</label>
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  type="text"
                  className="input"
                  value={projectsPath}
                  onChange={(e) => setProjectsPath(e.target.value)}
                />
                <button className="btn btn-secondary">
                  <FolderOpen size={16} />
                </button>
              </div>
              <div className="form-hint">Where your mod projects will be saved</div>
            </div>
          </div>
        )}

        {/* Complete Step */}
        {currentStep === 'complete' && (
          <div style={{ textAlign: 'center', maxWidth: 500 }}>
            <div style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              background: 'var(--color-success)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 32px'
            }}>
              <Check size={40} style={{ color: 'var(--color-deep-night)' }} />
            </div>
            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 32,
              fontWeight: 700,
              marginBottom: 16,
              color: 'var(--color-text-primary)'
            }}>
              You're all set!
            </h1>
            <p style={{
              fontSize: 16,
              color: 'var(--color-text-secondary)',
              marginBottom: 40
            }}>
              Hyve is ready to go. Create your first mod or explore the tools.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <button className="btn btn-primary btn-lg" onClick={onComplete}>
                Create First Mod
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer navigation */}
      {currentStep !== 'welcome' && currentStep !== 'complete' && (
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          padding: '16px 48px',
          borderTop: '1px solid var(--color-slate)'
        }}>
          <button className="btn btn-ghost" onClick={goBack}>
            Back
          </button>
          <button className="btn btn-primary" onClick={goNext}>
            Continue
            <ChevronRight size={16} />
          </button>
        </div>
      )}

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}
