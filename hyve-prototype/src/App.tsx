import { useState, useRef } from 'react';
import './App.css';
import './styles/components.css';
import { NewModDialog } from './components/NewModDialog';
import { SettingsPanel } from './components/SettingsPanel';
import { SetupWizard } from './components/SetupWizard';
import { HexagonLogo } from './components/HexagonLogo';
import { Dropdown } from './components/Dropdown';
import {
  Files, Search, GitBranch, Settings, Play, ChevronDown,
  FolderOpen, FileText, Minus, Square, X, Terminal, AlertCircle,
  Palette, Workflow, Package, Layers, Grid3X3,
  Type, MousePointer, ToggleLeft, Square as SquareIcon, CheckSquare, FlaskConical,
  ChevronRight, Hexagon, Eye, Download, RefreshCw, Plus, Check, Circle,
  Send, Sparkles, RotateCcw, Copy, Key, ExternalLink, Trash2,
  Bot, ArrowRight, CheckCircle2, AlertTriangle, Loader2, Image, Paperclip,
  Save, FilePlus, FolderPlus, History, Undo, Redo, Scissors,
  ClipboardPaste, FileSearch, Replace, MessageSquare, Bug, Hammer, BookOpen, Info
} from 'lucide-react';

type View = 'setup' | 'hub' | 'ide';
type EditorTab = 'hystudio' | 'hylogic' | 'code';
type BottomTab = 'console' | 'problems' | 'tests';
type SidebarPanel = 'explorer' | 'search' | 'git' | 'hivemind';

// LLM Provider types
type LLMProvider = 'openai' | 'anthropic' | 'gemini';

interface LLMProviderConfig {
  id: LLMProvider;
  name: string;
  description: string;
  icon: React.ReactNode;
  models: string[];
  apiKeyPlaceholder: string;
  apiKeyHint: string;
  docsUrl: string;
}

interface ConnectedProvider {
  id: LLMProvider;
  authMethod: 'api_key' | 'oauth';
  apiKey?: string;
  selectedModel: string;
  isDefault: boolean;
}

// ============================================
// LLM PROVIDER CONFIGURATION
// ============================================
const LLM_PROVIDERS: LLMProviderConfig[] = [
  {
    id: 'openai',
    name: 'OpenAI',
    description: 'GPT-4o, Codex, and more',
    icon: <img src="/icons/codex.png" alt="OpenAI" style={{ width: 24, height: 24, borderRadius: 4 }} />,
    models: ['gpt-4o', 'gpt-4o-mini', 'gpt-4-turbo', 'o1-preview', 'o1-mini'],
    apiKeyPlaceholder: 'sk-...',
    apiKeyHint: 'Starts with "sk-"',
    docsUrl: 'https://platform.openai.com/api-keys'
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    description: 'Claude 4 Opus, Sonnet, Haiku',
    icon: <img src="/icons/claude.png" alt="Anthropic" style={{ width: 24, height: 24, borderRadius: 4 }} />,
    models: ['claude-opus-4-5-20251101', 'claude-sonnet-4-20250514', 'claude-haiku-3-5-20241022'],
    apiKeyPlaceholder: 'sk-ant-...',
    apiKeyHint: 'Starts with "sk-ant-"',
    docsUrl: 'https://console.anthropic.com/settings/keys'
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    description: 'Gemini Pro, Ultra, Flash',
    icon: <img src="/icons/gemini.png" alt="Google Gemini" style={{ width: 24, height: 24, borderRadius: 4 }} />,
    models: ['gemini-2.0-flash', 'gemini-2.0-flash-thinking', 'gemini-1.5-pro'],
    apiKeyPlaceholder: 'AIza...',
    apiKeyHint: 'From Google AI Studio',
    docsUrl: 'https://aistudio.google.com/apikey'
  }
];

// ============================================
// LLM PROVIDER SETUP MODAL
// ============================================
function LLMProviderSetup({
  isOpen,
  onClose,
  connectedProviders,
  onConnect,
  onDisconnect,
  onSetDefault
}: {
  isOpen: boolean;
  onClose: () => void;
  connectedProviders: ConnectedProvider[];
  onConnect: (provider: ConnectedProvider) => void;
  onDisconnect: (providerId: LLMProvider) => void;
  onSetDefault: (providerId: LLMProvider) => void;
}) {
  const [step, setStep] = useState<'select' | 'auth_method' | 'configure' | 'oauth_pending' | 'success'>('select');
  const [selectedProvider, setSelectedProvider] = useState<LLMProviderConfig | null>(null);
  const [apiKey, setApiKey] = useState('');
  const [selectedModel, setSelectedModel] = useState('');
  const [isValidating, setIsValidating] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [showApiKey, setShowApiKey] = useState(false);

  const resetState = () => {
    setStep('select');
    setSelectedProvider(null);
    setApiKey('');
    setSelectedModel('');
    setValidationError(null);
    setIsValidating(false);
    setShowApiKey(false);
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const handleSelectProvider = (provider: LLMProviderConfig) => {
    setSelectedProvider(provider);
    setSelectedModel(provider.models[0]);
    setStep('auth_method');
  };

  const handleSelectAuthMethod = (method: 'api_key' | 'oauth') => {
    if (method === 'oauth') {
      // Simulate OAuth flow - in real app would open browser
      setStep('oauth_pending');
      // Simulate OAuth success after delay
      setTimeout(() => {
        onConnect({
          id: selectedProvider!.id,
          authMethod: 'oauth',
          selectedModel: selectedModel,
          isDefault: connectedProviders.length === 0
        });
        setStep('success');
      }, 2000);
    } else {
      setStep('configure');
    }
  };

  const handleValidateAndConnect = async () => {
    if (!selectedProvider || !apiKey.trim()) return;

    setIsValidating(true);
    setValidationError(null);

    // Simulate API validation (in real app, would make a test API call)
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock validation - check format
    const isValid = (
      (selectedProvider.id === 'openai' && apiKey.startsWith('sk-')) ||
      (selectedProvider.id === 'anthropic' && apiKey.startsWith('sk-ant-')) ||
      (selectedProvider.id === 'gemini' && apiKey.startsWith('AIza'))
    );

    setIsValidating(false);

    if (!isValid) {
      setValidationError(`Invalid API key format. ${selectedProvider.apiKeyHint}`);
      return;
    }

    // Success - add provider
    onConnect({
      id: selectedProvider.id,
      authMethod: 'api_key',
      apiKey: apiKey,
      selectedModel: selectedModel,
      isDefault: connectedProviders.length === 0
    });

    setStep('success');
  };

  const isProviderConnected = (providerId: LLMProvider) =>
    connectedProviders.some(p => p.id === providerId);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div
        className="modal"
        style={{ width: 560 }}
        onClick={e => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2 className="modal-title">
            {step === 'select' && 'Connect AI Provider'}
            {step === 'auth_method' && `Connect to ${selectedProvider?.name}`}
            {step === 'configure' && `Enter API Key`}
            {step === 'oauth_pending' && `Connecting to ${selectedProvider?.name}...`}
            {step === 'success' && 'Provider Connected!'}
          </h2>
          <button className="btn btn-ghost btn-icon" onClick={handleClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {/* Step 1: Provider Selection */}
          {step === 'select' && (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {LLM_PROVIDERS.map(provider => {
                  const connected = isProviderConnected(provider.id);
                  const connectedConfig = connectedProviders.find(p => p.id === provider.id);

                  return (
                    <div
                      key={provider.id}
                      className={`llm-provider-card ${connected ? 'connected' : ''}`}
                      onClick={() => !connected && handleSelectProvider(provider)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 16,
                        padding: 16,
                        borderRadius: 'var(--radius-lg)',
                        border: `1px solid ${connected ? 'var(--color-success)' : 'var(--color-slate)'}`,
                        background: connected ? 'rgba(74, 222, 128, 0.05)' : 'var(--color-twilight)',
                        cursor: connected ? 'default' : 'pointer',
                        transition: 'all 150ms ease'
                      }}
                    >
                      <div style={{
                        width: 48,
                        height: 48,
                        borderRadius: 'var(--radius-md)',
                        background: 'var(--color-slate)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}>
                        {provider.icon}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 8,
                          marginBottom: 2
                        }}>
                          <span style={{
                            fontWeight: 600,
                            color: 'var(--color-text-primary)'
                          }}>
                            {provider.name}
                          </span>
                          {connected && connectedConfig?.isDefault && (
                            <span className="badge badge-honey" style={{ fontSize: 9 }}>Default</span>
                          )}
                        </div>
                        <div style={{
                          fontSize: 12,
                          color: 'var(--color-text-secondary)'
                        }}>
                          {connected ? (
                            <>
                              {connectedConfig?.selectedModel}
                              {connectedConfig?.authMethod === 'oauth' && (
                                <span style={{ marginLeft: 6, opacity: 0.7 }}>• OAuth</span>
                              )}
                            </>
                          ) : (
                            provider.description
                          )}
                        </div>
                      </div>
                      {connected ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          {!connectedConfig?.isDefault && (
                            <button
                              className="btn btn-ghost btn-sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                onSetDefault(provider.id);
                              }}
                              title="Set as default"
                              style={{
                                padding: '4px 8px',
                                fontSize: 11,
                                color: 'var(--color-text-secondary)'
                              }}
                            >
                              Set Default
                            </button>
                          )}
                          <button
                            className="btn btn-ghost btn-sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              onDisconnect(provider.id);
                            }}
                            title="Disconnect"
                            style={{ color: 'var(--color-error)' }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ) : (
                        <ArrowRight size={18} style={{ color: 'var(--color-text-disabled)' }} />
                      )}
                    </div>
                  );
                })}
              </div>

              <p style={{
                fontSize: 13,
                color: 'var(--color-text-secondary)',
                marginTop: 16,
                lineHeight: 1.6,
                textAlign: 'center'
              }}>
                Connect your preferred AI provider to power Hyvemind.
              </p>
            </>
          )}

          {/* Step 2: Auth Method Selection */}
          {step === 'auth_method' && selectedProvider && (
            <>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginBottom: 24,
                padding: 12,
                borderRadius: 'var(--radius-md)',
                background: 'var(--color-deep-night)'
              }}>
                <div style={{
                  width: 40,
                  height: 40,
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--color-slate)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-text-secondary)'
                }}>
                  {selectedProvider.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>
                    {selectedProvider.name}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
                    {selectedProvider.description}
                  </div>
                </div>
              </div>

              <p style={{
                fontSize: 13,
                color: 'var(--color-text-secondary)',
                marginBottom: 16
              }}>
                Choose how you'd like to authenticate:
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {/* OAuth Option */}
                <div
                  className="auth-method-card"
                  onClick={() => handleSelectAuthMethod('oauth')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    padding: 16,
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid var(--color-slate)',
                    background: 'var(--color-twilight)',
                    cursor: 'pointer',
                    transition: 'all 150ms ease'
                  }}
                >
                  <div style={{
                    width: 44,
                    height: 44,
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--color-honey)',
                    color: 'var(--color-deep-night)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <ExternalLink size={20} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      marginBottom: 2
                    }}>
                      <span style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>
                        Sign in with {selectedProvider.name}
                      </span>
                      <span className="badge badge-honey" style={{ fontSize: 9 }}>Recommended</span>
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
                      Quick and secure — opens in your browser
                    </div>
                  </div>
                  <ArrowRight size={18} style={{ color: 'var(--color-text-disabled)' }} />
                </div>

                {/* API Key Option */}
                <div
                  className="auth-method-card"
                  onClick={() => handleSelectAuthMethod('api_key')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    padding: 16,
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid var(--color-slate)',
                    background: 'var(--color-twilight)',
                    cursor: 'pointer',
                    transition: 'all 150ms ease'
                  }}
                >
                  <div style={{
                    width: 44,
                    height: 44,
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--color-slate)',
                    color: 'var(--color-text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <Key size={20} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 2 }}>
                      Use API Key
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
                      Paste your own API key from {selectedProvider.name}
                    </div>
                  </div>
                  <ArrowRight size={18} style={{ color: 'var(--color-text-disabled)' }} />
                </div>
              </div>

              {/* Model Selection */}
              <div className="form-group" style={{ marginTop: 20 }}>
                <label className="form-label">
                  <Bot size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                  Default Model
                </label>
                <select
                  className="input select"
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value)}
                >
                  {selectedProvider.models.map(model => (
                    <option key={model} value={model}>{model}</option>
                  ))}
                </select>
              </div>

              <button
                className="btn btn-secondary"
                onClick={() => setStep('select')}
                style={{ marginTop: 16 }}
              >
                Back
              </button>
            </>
          )}

          {/* Step 3: OAuth Pending */}
          {step === 'oauth_pending' && selectedProvider && (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <div style={{
                width: 80,
                height: 80,
                borderRadius: '50%',
                background: 'var(--color-twilight)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px'
              }}>
                <Loader2 size={36} className="spinning" style={{ color: 'var(--color-honey)' }} />
              </div>

              <h3 style={{
                fontSize: 16,
                fontWeight: 600,
                color: 'var(--color-text-primary)',
                marginBottom: 8
              }}>
                Waiting for {selectedProvider.name}...
              </h3>

              <p style={{
                fontSize: 13,
                color: 'var(--color-text-secondary)',
                marginBottom: 24,
                lineHeight: 1.6
              }}>
                Complete the sign-in in your browser.<br />
                This window will update automatically.
              </p>

              <button
                className="btn btn-secondary"
                onClick={() => setStep('auth_method')}
              >
                Cancel
              </button>
            </div>
          )}

          {/* Step 4: API Key Configuration */}
          {step === 'configure' && selectedProvider && (
            <>
              {/* API Key Input */}
              <div className="form-group">
                <label className="form-label" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Key size={14} />
                    API Key
                  </span>
                  <a
                    href={selectedProvider.docsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontSize: 11,
                      color: 'var(--color-info)',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4
                    }}
                  >
                    Get API Key <ExternalLink size={10} />
                  </a>
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showApiKey ? 'text' : 'password'}
                    className="input"
                    placeholder={selectedProvider.apiKeyPlaceholder}
                    value={apiKey}
                    onChange={(e) => {
                      setApiKey(e.target.value);
                      setValidationError(null);
                    }}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      paddingRight: 40,
                      borderColor: validationError ? 'var(--color-error)' : undefined
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowApiKey(!showApiKey)}
                    style={{
                      position: 'absolute',
                      right: 8,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: 'var(--color-text-disabled)',
                      cursor: 'pointer',
                      padding: 4
                    }}
                  >
                    <Eye size={16} />
                  </button>
                </div>
                {validationError && (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    marginTop: 8,
                    fontSize: 12,
                    color: 'var(--color-error)'
                  }}>
                    <AlertTriangle size={14} />
                    {validationError}
                  </div>
                )}
                <div className="form-hint">{selectedProvider.apiKeyHint}</div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: 8, marginTop: 24 }}>
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    setStep('auth_method');
                    setApiKey('');
                    setValidationError(null);
                  }}
                >
                  Back
                </button>
                <button
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                  onClick={handleValidateAndConnect}
                  disabled={!apiKey.trim() || isValidating}
                >
                  {isValidating ? (
                    <>
                      <Loader2 size={14} className="spinning" />
                      Validating...
                    </>
                  ) : (
                    <>
                      <Check size={14} />
                      Connect Provider
                    </>
                  )}
                </button>
              </div>
            </>
          )}

          {/* Step 3: Success */}
          {step === 'success' && selectedProvider && (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <div style={{
                width: 80,
                height: 80,
                borderRadius: '50%',
                background: 'rgba(74, 222, 128, 0.1)',
                border: '2px solid var(--color-success)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px'
              }}>
                <CheckCircle2 size={40} style={{ color: 'var(--color-success)' }} />
              </div>

              <h3 style={{
                fontSize: 18,
                fontWeight: 600,
                color: 'var(--color-text-primary)',
                marginBottom: 8
              }}>
                {selectedProvider.name} Connected!
              </h3>

              <p style={{
                fontSize: 13,
                color: 'var(--color-text-secondary)',
                marginBottom: 24,
                lineHeight: 1.6
              }}>
                Hyvemind is now powered by <strong>{selectedModel}</strong>. You can start chatting with your AI assistant right away.
              </p>

              <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                <button
                  className="btn btn-secondary"
                  onClick={() => setStep('select')}
                >
                  Add Another Provider
                </button>
                <button
                  className="btn btn-primary"
                  onClick={handleClose}
                >
                  <Sparkles size={14} />
                  Start Chatting
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================
// HYSTUDIO EDITOR
// ============================================
function HyStudioEditor() {
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    containers: true,
    text: false,
    interactive: true,
  });

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev => ({ ...prev, [category]: !prev[category] }));
  };

  return (
    <div className="hystudio-editor">
      {/* Elements Panel (Left) */}
      <div className="hystudio-elements">
        <div className="elements-header">
          <div className="elements-title">Elements</div>
          <div className="elements-subtitle">Drag to canvas</div>
        </div>
        <div className="elements-search">
          <input type="text" className="elements-search-input" placeholder="Search..." style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%238A8A9A' stroke-width='2'%3E%3Ccircle cx='11' cy='11' r='8'/%3E%3Cline x1='21' y1='21' x2='16.65' y2='16.65'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: '8px center'
          }} />
        </div>
        <div className="elements-list">
          {/* Containers */}
          <div className="element-category">
            <div className="element-category-title" onClick={() => toggleCategory('containers')}>
              {expandedCategories.containers ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              <span>Containers</span>
              <span style={{ marginLeft: 'auto' }}>(7)</span>
            </div>
            {expandedCategories.containers && (
              <>
                <div className="element-item"><Layers size={20} /><span>Group</span></div>
                <div className="element-item"><Package size={20} /><span>_IdOnlyBlock</span></div>
                <div className="element-item"><Hexagon size={20} /><span>Root</span></div>
                <div className="element-item"><Layers size={20} /><span>ScrollView</span></div>
                <div className="element-item"><Grid3X3 size={20} /><span>ItemGrid</span></div>
                <div className="element-item"><Grid3X3 size={20} /><span>DynamicPane</span></div>
                <div className="element-item"><SquareIcon size={20} /><span>Panel</span></div>
              </>
            )}
          </div>

          {/* Text */}
          <div className="element-category">
            <div className="element-category-title" onClick={() => toggleCategory('text')}>
              {expandedCategories.text ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              <span>Text</span>
              <span style={{ marginLeft: 'auto' }}>(2)</span>
            </div>
            {expandedCategories.text && (
              <>
                <div className="element-item"><Type size={20} /><span>Text</span></div>
                <div className="element-item"><Type size={20} /><span>RichText</span></div>
              </>
            )}
          </div>

          {/* Interactive */}
          <div className="element-category">
            <div className="element-category-title" onClick={() => toggleCategory('interactive')}>
              {expandedCategories.interactive ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              <span>Interactive</span>
              <span style={{ marginLeft: 'auto' }}>(6)</span>
            </div>
            {expandedCategories.interactive && (
              <>
                <div className="element-item"><Type size={20} /><span>Label</span></div>
                <div className="element-item"><CheckSquare size={20} /><span>LabeledCheckBox</span></div>
                <div className="element-item"><SquareIcon size={20} /><span>Button</span></div>
                <div className="element-item"><MousePointer size={20} /><span>ActionButton</span></div>
                <div className="element-item"><Layers size={20} /><span>TabPanel</span></div>
                <div className="element-item"><ToggleLeft size={20} /><span>TabButton</span></div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="hystudio-canvas-area">
        <div className="hystudio-canvas">
          <div className="canvas-background">
            <div className="viewport-label">1920×1080 Viewport</div>
            <div className="canvas-grid" />
            {/* Selected element */}
            <div className="canvas-element selected" style={{
              top: '60%',
              left: '50%',
              transform: 'translateX(-50%)',
              width: 180,
              height: 50,
              borderRadius: 4
            }}>
              ItemPreviewComponent
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel (Hierarchy + Properties) */}
      <div className="hystudio-right-panel">
        {/* Hierarchy */}
        <div className="hierarchy-section">
          <div className="hierarchy-header">
            <span className="hierarchy-title">Hierarchy</span>
          </div>
          <div className="hierarchy-search">
            <input type="text" className="hierarchy-search-input" placeholder="Search..." style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%238A8A9A' stroke-width='2'%3E%3Ccircle cx='11' cy='11' r='8'/%3E%3Cline x1='21' y1='21' x2='16.65' y2='16.65'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: '8px center'
            }} />
          </div>
          <div className="hierarchy-tree">
            <div className="hierarchy-item" style={{ color: 'var(--color-honey)' }}>
              <Hexagon size={14} />
              <span>Root</span>
              <Eye size={14} style={{ marginLeft: 'auto', opacity: 0.5 }} />
            </div>
            <div className="hierarchy-children">
              <div className="hierarchy-item selected">
                <SquareIcon size={14} />
                <span>ItemPreviewComponent_3</span>
                <Eye size={14} style={{ marginLeft: 'auto', opacity: 0.5 }} />
              </div>
            </div>
          </div>
        </div>

        {/* Properties */}
        <div className="properties-section">
          <div className="properties-header">
            <span className="properties-title">Property Inspector</span>
            <span style={{ color: 'var(--color-text-disabled)', cursor: 'pointer' }}>+</span>
          </div>
          <div className="properties-element-info">
            <div className="properties-element-name">ItemPreviewComponent</div>
            <div className="properties-element-id">#1.root.ItemPreviewComponent_3</div>
          </div>
          <div className="properties-content">
            <div className="property-group">
              <div className="property-group-header">
                <ChevronDown size={12} />
                <span className="property-group-title">Layout (1/2)</span>
              </div>
              <div className="property-group-content">
                <div className="property-row" style={{ alignItems: 'flex-start' }}>
                  <span className="property-label">Anchor</span>
                  <div className="property-anchor">
                    {[...Array(9)].map((_, i) => (
                      <div key={i} className={`anchor-dot ${i === 1 ? 'active' : ''}`} />
                    ))}
                  </div>
                </div>
                <div className="property-row">
                  <span className="property-label">Left</span>
                  <input type="text" className="property-input" defaultValue="801.25886" />
                </div>
                <div className="property-row">
                  <span className="property-label">Top</span>
                  <input type="text" className="property-input" defaultValue="541.42865" />
                </div>
                <div className="property-row">
                  <span className="property-label">Width</span>
                  <input type="text" className="property-input" defaultValue="180" />
                </div>
                <div className="property-row">
                  <span className="property-label">Height</span>
                  <input type="text" className="property-input" defaultValue="50" />
                </div>
              </div>
            </div>
            <div className="property-group">
              <div className="property-group-header">
                <ChevronRight size={12} />
                <span className="property-group-title">Other (0/1)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================
// HYLOGIC EDITOR
// ============================================
function HyLogicEditor() {
  return (
    <div className="hylogic-editor">
      <div className="hylogic-canvas">
        <div className="hylogic-honeycomb" />

        {/* Event Node */}
        <div className="hylogic-node" style={{ top: 80, left: 100 }}>
          <div className="hylogic-node-header event" style={{ borderRadius: '12px 12px 0 0' }}>
            <Workflow size={14} />
            OnItemPickup
          </div>
          <div className="hylogic-node-body">
            <div className="hylogic-node-port" style={{ justifyContent: 'flex-end' }}>
              <span>item</span>
              <div className="hylogic-node-port-dot connected" />
            </div>
            <div className="hylogic-node-port" style={{ justifyContent: 'flex-end' }}>
              <span>player</span>
              <div className="hylogic-node-port-dot connected" />
            </div>
          </div>
        </div>

        {/* Action Node */}
        <div className="hylogic-node" style={{ top: 80, left: 380 }}>
          <div className="hylogic-node-header action" style={{ borderRadius: '12px 12px 0 0' }}>
            <Play size={14} />
            PlaySound
          </div>
          <div className="hylogic-node-body">
            <div className="hylogic-node-port">
              <div className="hylogic-node-port-dot connected" />
              <span>trigger</span>
            </div>
            <div className="hylogic-node-port">
              <div className="hylogic-node-port-dot" />
              <span>sound</span>
            </div>
            <div className="hylogic-node-port">
              <div className="hylogic-node-port-dot" />
              <span>volume</span>
            </div>
          </div>
        </div>

        {/* Connection line (SVG) */}
        <svg className="hylogic-connection" style={{ top: 0, left: 0, width: '100%', height: '100%' }}>
          <path
            d="M 280 115 C 330 115, 330 115, 380 115"
            stroke="var(--color-honey)"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      </div>
    </div>
  );
}

// ============================================
// CODE EDITOR
// ============================================
function CodeEditor() {
  // Each line has its content and indentation level (in spaces)
  const lines = [
    { indent: 0, html: '<span class="code-keyword">package</span> <span class="code-type">com.example.mymod</span>;' },
    { indent: 0, html: '' },
    { indent: 0, html: '<span class="code-keyword">import</span> <span class="code-type">com.hytale.modding.*</span>;' },
    { indent: 0, html: '' },
    { indent: 0, html: '<span class="code-annotation">@HytaleMod</span>' },
    { indent: 0, html: '<span class="code-keyword">public class</span> <span class="code-type">MyMod</span> {' },
    { indent: 0, html: '' },
    { indent: 1, html: '<span class="code-annotation">@EventHandler</span>' },
    { indent: 1, html: '<span class="code-keyword">public void</span> <span class="code-function">onEnable</span>() {' },
    { indent: 2, html: '<span class="code-type">Logger</span>.<span class="code-function">info</span>(<span class="code-string">"My mod enabled!"</span>);' },
    { indent: 1, html: '}' },
    { indent: 0, html: '' },
    { indent: 1, html: '<span class="code-annotation">@EventHandler</span>' },
    { indent: 1, html: '<span class="code-keyword">public void</span> <span class="code-function">onItemPickup</span>(<span class="code-type">ItemPickupEvent</span> event) {' },
    { indent: 2, html: '<span class="code-comment">// Handle item pickup</span>' },
    { indent: 2, html: '<span class="code-type">Player</span> player = event.<span class="code-function">getPlayer</span>();' },
    { indent: 2, html: '<span class="code-type">Item</span> item = event.<span class="code-function">getItem</span>();' },
    { indent: 2, html: 'player.<span class="code-function">playSound</span>(<span class="code-string">"pickup"</span>);' },
    { indent: 1, html: '}' },
    { indent: 0, html: '}' },
  ];

  // Render indentation guides for a line
  const renderIndentGuides = (indentLevel: number) => {
    const guides = [];
    for (let i = 0; i < indentLevel; i++) {
      guides.push(
        <span key={i} className="code-indent-guide" style={{ left: `${i * 24}px` }} />
      );
    }
    return guides;
  };

  return (
    <div className="code-editor">
      <div className="code-gutter">
        {lines.map((_, i) => (
          <div key={i}>{i + 1}</div>
        ))}
      </div>
      <div className="code-content">
        {lines.map((line, i) => (
          <div key={i} className="code-line">
            {renderIndentGuides(line.indent)}
            <span
              style={{ paddingLeft: `${line.indent * 24}px` }}
              dangerouslySetInnerHTML={{ __html: line.html || '&nbsp;' }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================
// DIFF VIEWER
// ============================================
function DiffViewer({ fileName }: { fileName: string }) {
  // Mock diff content based on file
  const getDiffContent = () => {
    if (fileName === 'MyMod.java') {
      return {
        oldLines: [
          { num: 8, content: '    @EventHandler', type: 'context' },
          { num: 9, content: '    public void onEnable() {', type: 'context' },
          { num: 10, content: '        Logger.info("Mod enabled!");', type: 'removed' },
          { num: null, content: '        Logger.info("My mod enabled!");', type: 'added' },
          { num: 11, content: '    }', type: 'context' },
          { num: 12, content: '', type: 'context' },
          { num: 13, content: '    @EventHandler', type: 'context' },
          { num: 14, content: '    public void onItemPickup(ItemPickupEvent event) {', type: 'context' },
          { num: 15, content: '        // Handle item pickup', type: 'context' },
          { num: 16, content: '        Player player = event.getPlayer();', type: 'context' },
          { num: null, content: '        Item item = event.getItem();', type: 'added' },
          { num: null, content: '        player.playSound("pickup");', type: 'added' },
          { num: 17, content: '    }', type: 'context' },
        ]
      };
    }
    if (fileName === 'inventory.ui') {
      return {
        oldLines: [
          { num: 22, content: '  <Panel id="inventory_panel">', type: 'context' },
          { num: 23, content: '    <ItemGrid columns="9" rows="4">', type: 'removed' },
          { num: null, content: '    <ItemGrid columns="9" rows="5">', type: 'added' },
          { num: 24, content: '      <Slot template="inventory_slot" />', type: 'context' },
          { num: 25, content: '    </ItemGrid>', type: 'context' },
        ]
      };
    }
    return {
      oldLines: [
        { num: null, content: '// New file', type: 'added' },
        { num: null, content: '@Blueprint("onItemPickup")', type: 'added' },
        { num: null, content: 'public class OnItemPickupBlueprint {', type: 'added' },
        { num: null, content: '    // Generated from HyLogic', type: 'added' },
        { num: null, content: '}', type: 'added' },
      ]
    };
  };

  const diff = getDiffContent();

  return (
    <div className="diff-viewer">
      <div className="diff-header">
        <div className="diff-file-info">
          <FileText size={14} />
          <span>{fileName}</span>
          <span style={{ color: 'var(--color-text-disabled)' }}>— Diff</span>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span className="badge badge-success">+{diff.oldLines.filter(l => l.type === 'added').length}</span>
          <span className="badge badge-error">-{diff.oldLines.filter(l => l.type === 'removed').length}</span>
        </div>
      </div>
      <div className="diff-content">
        {diff.oldLines.map((line, i) => (
          <div key={i} className={`diff-line ${line.type}`}>
            <div className="diff-gutter">
              {line.type === 'added' ? '+' : line.type === 'removed' ? '-' : ' '}
            </div>
            <div className="diff-line-num">
              {line.num || ''}
            </div>
            <div className="diff-line-content">
              {line.content || '\u00A0'}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================
// SIDEBAR PANELS
// ============================================

// Folder component with expand/collapse
function FileTreeFolder({
  name,
  defaultExpanded = true,
  children
}: {
  name: string;
  defaultExpanded?: boolean;
  children: React.ReactNode;
}) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <>
      <div className="file-tree-item file-tree-folder" onClick={() => setExpanded(!expanded)}>
        <ChevronRight size={14} className={`file-tree-chevron ${expanded ? 'expanded' : ''}`} />
        <span>{name}</span>
      </div>
      {expanded && (
        <div className="file-tree-children">
          {children}
        </div>
      )}
    </>
  );
}

// Explorer Panel (File Tree)
function ExplorerPanel({ activeTab, setActiveTab }: { activeTab: EditorTab; setActiveTab: (tab: EditorTab) => void }) {
  return (
    <>
      <div className="sidebar-header">
        <span className="sidebar-title">Explorer</span>
      </div>
      <div className="sidebar-content">
        <FileTreeFolder name="src">
          <FileTreeFolder name="main">
            <div className="file-tree-item file-tree-file" onClick={() => setActiveTab('code')}>
              <FileText size={16} className="file-tree-icon file-java" />
              <span>MyMod.java</span>
            </div>
            <div className="file-tree-item file-tree-file">
              <FileText size={16} className="file-tree-icon file-java" />
              <span>EventHandler.java</span>
            </div>
          </FileTreeFolder>
          <FileTreeFolder name="ui">
            <div className={`file-tree-item file-tree-file ${activeTab === 'hystudio' ? 'active' : ''}`} onClick={() => setActiveTab('hystudio')}>
              <Palette size={16} className="file-tree-icon file-ui" />
              <span>inventory.ui</span>
            </div>
            <div className="file-tree-item file-tree-file">
              <Palette size={16} className="file-tree-icon file-ui" />
              <span>healthbar.ui</span>
            </div>
          </FileTreeFolder>
          <FileTreeFolder name="logic">
            <div className={`file-tree-item file-tree-file ${activeTab === 'hylogic' ? 'active' : ''}`} onClick={() => setActiveTab('hylogic')}>
              <Workflow size={16} className="file-tree-icon file-logic" />
              <span>onItemPickup.blueprint</span>
            </div>
          </FileTreeFolder>
        </FileTreeFolder>
        <div className="file-tree-item file-tree-file">
          <FileText size={16} className="file-tree-icon file-json" />
          <span>mod.json</span>
        </div>
        <div className="file-tree-item file-tree-file">
          <FileText size={16} className="file-tree-icon" />
          <span>pom.xml</span>
        </div>
      </div>
    </>
  );
}

// Search Panel
function SearchPanel() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <>
      <div className="sidebar-header">
        <span className="sidebar-title">Search</span>
        <span style={{ fontSize: 10, color: 'var(--color-text-disabled)' }}>Ctrl+Shift+F</span>
      </div>
      <div className="sidebar-content">
        <div style={{ padding: '0 4px' }}>
          <div style={{ position: 'relative', marginBottom: 8 }}>
            <input
              type="text"
              className="input"
              placeholder="Search everywhere..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                paddingLeft: 32,
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%238A8A9A' stroke-width='2'%3E%3Ccircle cx='11' cy='11' r='8'/%3E%3Cline x1='21' y1='21' x2='16.65' y2='16.65'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: '10px center'
              }}
            />
          </div>
          <div style={{ display: 'flex', gap: 4, marginBottom: 12 }}>
            <button className="btn btn-secondary btn-sm" style={{ flex: 1, fontSize: 11 }}>
              Aa
            </button>
            <button className="btn btn-secondary btn-sm" style={{ flex: 1, fontSize: 11 }}>
              .*
            </button>
            <button className="btn btn-secondary btn-sm" style={{ flex: 1, fontSize: 11 }}>
              " "
            </button>
          </div>

          {searchQuery ? (
            <div style={{ fontSize: 12 }}>
              <div style={{
                fontSize: 11,
                color: 'var(--color-text-disabled)',
                marginBottom: 8,
                padding: '4px 0',
                borderBottom: '1px solid var(--color-slate)'
              }}>
                3 results in 2 files
              </div>
              <div style={{ marginBottom: 8 }}>
                <div style={{
                  fontSize: 11,
                  fontWeight: 500,
                  color: 'var(--color-text-secondary)',
                  marginBottom: 4
                }}>
                  MyMod.java
                </div>
                <div className="file-tree-item" style={{ fontSize: 11 }}>
                  <span style={{ color: 'var(--color-text-disabled)', marginRight: 8 }}>9</span>
                  <span>public void <mark style={{ background: 'var(--color-honey)', color: 'var(--color-deep-night)', padding: '0 2px', borderRadius: 2 }}>onEnable</mark>()</span>
                </div>
              </div>
            </div>
          ) : (
            <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
              <div style={{ marginBottom: 8, fontWeight: 500 }}>Recent Searches</div>
              <div className="file-tree-item" style={{ color: 'var(--color-text-disabled)' }}>
                <Search size={14} />
                <span>onItemPickup</span>
              </div>
              <div className="file-tree-item" style={{ color: 'var(--color-text-disabled)' }}>
                <Search size={14} />
                <span>EventHandler</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// Git Panel
function GitPanel({ gitInstalled, selectedFile, onSelectFile }: { gitInstalled: boolean; selectedFile: string | null; onSelectFile: (file: string | null) => void }) {
  if (!gitInstalled) {
    return (
      <>
        <div className="sidebar-header">
          <span className="sidebar-title">Source Control</span>
        </div>
        <div className="sidebar-content">
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            textAlign: 'center',
            padding: 24
          }}>
            <div style={{
              width: 64,
              height: 64,
              borderRadius: 'var(--radius-lg)',
              background: 'var(--color-twilight)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 16
            }}>
              <GitBranch size={28} style={{ color: 'var(--color-text-disabled)' }} />
            </div>
            <div style={{
              fontSize: 14,
              fontWeight: 500,
              color: 'var(--color-text-primary)',
              marginBottom: 8
            }}>
              Git Not Detected
            </div>
            <div style={{
              fontSize: 12,
              color: 'var(--color-text-secondary)',
              marginBottom: 16,
              lineHeight: 1.5
            }}>
              Version control requires Git to be installed on your system.
            </div>
            <button className="btn btn-primary" style={{ width: '100%' }}>
              <Download size={14} />
              Install Git
            </button>
            <button className="btn btn-ghost" style={{ width: '100%', marginTop: 8 }}>
              <RefreshCw size={14} />
              Check Again
            </button>
          </div>
        </div>
      </>
    );
  }

  const IconButton = ({ icon, title, onClick }: { icon: React.ReactNode; title: string; onClick?: () => void }) => (
    <div
      style={{
        width: 24,
        height: 24,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 'var(--radius-sm)',
        cursor: 'pointer',
        color: 'var(--color-text-secondary)',
        transition: 'all 150ms ease'
      }}
      title={title}
      onClick={onClick}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'var(--color-twilight)';
        e.currentTarget.style.color = 'var(--color-text-primary)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'transparent';
        e.currentTarget.style.color = 'var(--color-text-secondary)';
      }}
    >
      {icon}
    </div>
  );

  const changedFiles = [
    { name: 'MyMod.java', status: 'M', icon: <FileText size={14} className="file-tree-icon file-java" /> },
    { name: 'inventory.ui', status: 'M', icon: <Palette size={14} className="file-tree-icon file-ui" /> },
    { name: 'onItemPickup.blueprint', status: 'A', icon: <Workflow size={14} className="file-tree-icon file-logic" /> },
  ];

  return (
    <>
      <div className="sidebar-header">
        <span className="sidebar-title">Source Control</span>
        <div style={{ display: 'flex', gap: 2 }}>
          <IconButton icon={<RefreshCw size={14} />} title="Refresh" />
          <IconButton icon={<Plus size={14} />} title="Stage All Changes" />
        </div>
      </div>
      <div className="sidebar-content" style={{ display: 'flex', flexDirection: 'column', padding: 0 }}>
        {/* Changes - at top, scrollable */}
        <div style={{ flex: 1, overflow: 'auto', padding: '0 4px' }}>
          <div style={{
            fontSize: 11,
            fontWeight: 600,
            color: 'var(--color-text-secondary)',
            padding: '12px 8px 4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <span>Changes</span>
            <span className="badge" style={{ fontSize: 10 }}>3</span>
          </div>
          {changedFiles.map((file) => (
            <div
              key={file.name}
              className={`file-tree-item ${selectedFile === file.name ? 'active' : ''}`}
              onClick={() => onSelectFile(selectedFile === file.name ? null : file.name)}
              style={{ cursor: 'pointer' }}
            >
              <span style={{
                color: file.status === 'A' ? 'var(--color-honey)' : 'var(--color-success)',
                fontSize: 10,
                fontWeight: 600,
                marginRight: 4,
                width: 12,
                textAlign: 'center'
              }}>{file.status}</span>
              {file.icon}
              <span style={{ flex: 1 }}>{file.name}</span>
              <div
                style={{ display: 'flex', gap: 2, opacity: 0 }}
                className="file-actions"
              >
                <IconButton icon={<Plus size={12} />} title="Stage Changes" />
                <IconButton icon={<RotateCcw size={12} />} title="Discard Changes" />
              </div>
            </div>
          ))}
        </div>

        {/* Commit section - at bottom */}
        <div style={{
          padding: 8,
          borderTop: '1px solid var(--color-slate)',
          background: 'var(--color-midnight)'
        }}>
          <textarea
            className="input"
            placeholder="Commit message"
            rows={2}
            style={{ resize: 'none', fontFamily: 'inherit', marginBottom: 8 }}
          />
          <button className="btn btn-primary" style={{ width: '100%' }}>
            <Check size={14} />
            Commit
          </button>
        </div>

        {/* Branch info - at very bottom */}
        <div style={{
          padding: '8px 12px',
          borderTop: '1px solid var(--color-slate)',
          background: 'var(--color-deep-night)',
          fontSize: 11,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <GitBranch size={12} style={{ color: 'var(--color-honey)' }} />
            <span style={{ color: 'var(--color-text-primary)', fontWeight: 500 }}>main</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--color-text-secondary)' }}>
            <Circle size={6} style={{ color: 'var(--color-success)', fill: 'var(--color-success)' }} />
            <span>Up to date</span>
          </div>
        </div>
      </div>
    </>
  );
}

// Code block component with copy button
function CodeBlock({ children }: { children: React.ReactNode }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="hivemind-code-block">
      <button
        className="hivemind-code-copy"
        onClick={handleCopy}
        title="Copy to clipboard"
      >
        {copied ? <Check size={12} /> : <Copy size={12} />}
      </button>
      <div className="hivemind-code-content">
        {children}
      </div>
    </div>
  );
}

// Tool call component with expandable details
function ToolCall({
  type,
  label,
  toolName,
  details,
  result
}: {
  type: 'success' | 'error';
  label: string;
  toolName: string;
  details: React.ReactNode;
  result?: React.ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="hivemind-tool-call">
      <div
        className={`hivemind-tool-call-header ${type}`}
        onClick={() => setExpanded(!expanded)}
      >
        <span className="hivemind-tool-call-icon">
          {type === 'success' ? '✓' : '✗'}
        </span>
        <span className="hivemind-tool-call-label">{label}</span>
        <ChevronDown
          size={12}
          className={`hivemind-tool-call-chevron ${expanded ? 'expanded' : ''}`}
        />
      </div>
      {expanded && (
        <div className="hivemind-tool-call-details">
          <div className="hivemind-tool-call-info">
            <span className="hivemind-tool-call-name">{toolName}</span>
          </div>
          <div className="hivemind-tool-call-content">
            {details}
          </div>
          {result && (
            <div className="hivemind-tool-call-result">
              <span className="hivemind-tool-call-result-label">Result:</span>
              {result}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// Hyvemind Panel (AI Assistant) - Rendered on right side
function HyvemindPanel({
  connectedProviders,
  onOpenProviderSetup,
  currentFile
}: {
  connectedProviders: ConnectedProvider[];
  onOpenProviderSetup: () => void;
  currentFile?: string;
}) {
  const [message, setMessage] = useState('');
  const [attachments, setAttachments] = useState<{ name: string; type: 'file' | 'image' }[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const hasProvider = connectedProviders.length > 0;
  const defaultProvider = connectedProviders.find(p => p.isDefault) || connectedProviders[0];

  // Auto-resize textarea
  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    // Auto-resize
    e.target.style.height = 'auto';
    e.target.style.height = Math.min(e.target.scrollHeight, 200) + 'px';
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    if (!message.trim() && attachments.length === 0) return;
    console.log('Sending:', { message, attachments });
    setMessage('');
    setAttachments([]);
    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleAddAttachment = () => {
    // Mock adding an attachment
    const mockFiles = [
      { name: 'inventory.ui', type: 'file' as const },
      { name: 'screenshot.png', type: 'image' as const },
      { name: 'MyMod.java', type: 'file' as const }
    ];
    const randomFile = mockFiles[Math.floor(Math.random() * mockFiles.length)];
    if (!attachments.find(a => a.name === randomFile.name)) {
      setAttachments([...attachments, randomFile]);
    }
  };

  const removeAttachment = (name: string) => {
    setAttachments(attachments.filter(a => a.name !== name));
  };

  // Message types: 'talk' (gray), 'success' (green), 'error' (red)
  type MessageType = 'talk' | 'success' | 'error';

  // Dot indicator for assistant messages
  // Lines are always gray, only dots get color
  const MessageDot = ({ type, showLineAbove, showLineBelow }: { type: MessageType; showLineAbove: boolean; showLineBelow: boolean }) => {
    const dotColor = type === 'success' ? 'var(--color-success)' :
                     type === 'error' ? 'var(--color-error)' :
                     'var(--color-text-disabled)';
    const lineColor = 'var(--color-slate)'; // Lines are always gray
    return (
      <div className="hivemind-dot-container">
        {showLineAbove && <div className="hivemind-dot-line-above" style={{ background: lineColor }} />}
        <div className="hivemind-dot" style={{ background: dotColor }} />
        {showLineBelow && <div className="hivemind-dot-line-below" style={{ background: lineColor }} />}
      </div>
    );
  };

  // Empty state when no provider connected
  if (!hasProvider) {
    return (
      <div className="hivemind-panel">
        <div className="hivemind-header">
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Sparkles size={14} style={{ color: 'var(--color-honey)' }} />
            <span style={{ fontWeight: 600 }}>Hyvemind</span>
          </span>
          <span style={{ fontSize: 11, color: 'var(--color-text-disabled)' }}>AI Assistant</span>
        </div>
        <div className="hivemind-empty-state">
          <div className="hivemind-empty-icon">
            <Bot size={48} />
          </div>
          <h3 className="hivemind-empty-title">Connect an AI Provider</h3>
          <p className="hivemind-empty-description">
            Power up Hyvemind by connecting to your preferred AI provider. Choose from OpenAI, Anthropic, or Google Gemini.
          </p>
          <div className="hivemind-provider-preview">
            {LLM_PROVIDERS.map(provider => (
              <div key={provider.id} className="hivemind-provider-preview-item" title={provider.name}>
                {provider.icon}
              </div>
            ))}
          </div>
          <button
            className="btn btn-primary"
            onClick={onOpenProviderSetup}
            style={{ width: '100%' }}
          >
            <Key size={14} />
            Connect Provider
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="hivemind-panel">
      <div className="hivemind-header">
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Sparkles size={14} style={{ color: 'var(--color-honey)' }} />
          <span style={{ fontWeight: 600 }}>Hyvemind</span>
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {defaultProvider && (
            <span
              className="hivemind-provider-badge"
              onClick={onOpenProviderSetup}
              title="Click to manage providers"
            >
              {LLM_PROVIDERS.find(p => p.id === defaultProvider.id)?.icon}
              <span>{defaultProvider.selectedModel.split('-').slice(0, 2).join('-')}</span>
              <ChevronDown size={10} />
            </span>
          )}
        </div>
      </div>
      <div className="hivemind-messages">
        {/* 1. Welcome message - gray dot, no lines (standalone before user speaks) */}
        <div className="hivemind-message assistant">
          <MessageDot type="talk" showLineAbove={false} showLineBelow={false} />
          <div className="hivemind-message-content">
            Hey! I'm your AI assistant for Hytale modding. I can help you with:
            <ul style={{ margin: '8px 0 0 16px', color: 'var(--color-text-secondary)' }}>
              <li>Finding API methods and examples</li>
              <li>Explaining Hytale modding concepts</li>
              <li>Debugging your code</li>
              <li>Writing blueprints and UI layouts</li>
            </ul>
          </div>
        </div>

        {/* 2. User message - breaks the chain */}
        <div className="hivemind-message user">
          <div className="hivemind-message-content">
            How do I play a sound when a player picks up an item?
          </div>
        </div>

        {/* 3. "You can use" - gray dot, line connects down */}
        <div className="hivemind-message assistant has-line-below">
          <MessageDot type="talk" showLineAbove={false} showLineBelow={true} />
          <div className="hivemind-message-content">
            You can use the <code className="hivemind-inline-code">ItemPickupEvent</code> listener! Let me search for an example...
          </div>
        </div>

        {/* 4. Tool success - green dot, line from above, line connects down */}
        <div className="hivemind-message assistant has-line-above has-line-below">
          <MessageDot type="success" showLineAbove={true} showLineBelow={true} />
          <div className="hivemind-message-content">
            <ToolCall
              type="success"
              label="Found 3 relevant examples"
              toolName="mcp__hytale-docs__search"
              details={
                <code style={{ fontSize: 11 }}>
                  {`{\n  "query": "ItemPickupEvent sound",\n  "limit": 5\n}`}
                </code>
              }
              result={
                <span style={{ fontSize: 11, color: 'var(--color-text-secondary)' }}>
                  Returned 3 matches from Hytale modding docs
                </span>
              }
            />
          </div>
        </div>

        {/* 5. Final response with code - gray dot, line from above, no line below */}
        <div className="hivemind-message assistant has-line-above">
          <MessageDot type="talk" showLineAbove={true} showLineBelow={false} />
          <div className="hivemind-message-content">
            Here's how to do it:
            <CodeBlock>
              <span style={{ color: '#E06C75' }}>@EventHandler</span><br />
              <span style={{ color: '#C678DD' }}>void</span> <span style={{ color: '#61AFEF' }}>onPickup</span>(<span style={{ color: '#E5C07B' }}>ItemPickupEvent</span> e) {'{'}<br />
              &nbsp;&nbsp;e.getPlayer().<span style={{ color: '#61AFEF' }}>playSound</span>(<span style={{ color: '#98C379' }}>"pickup"</span>);<br />
              {'}'}
            </CodeBlock>
          </div>
        </div>

        {/* 6. User message */}
        <div className="hivemind-message user">
          <div className="hivemind-message-content">
            Can you show me an invalid example so I can see an error?
          </div>
        </div>

        {/* 7. "Sure, let me try" - gray dot, line connects down */}
        <div className="hivemind-message assistant has-line-below">
          <MessageDot type="talk" showLineAbove={false} showLineBelow={true} />
          <div className="hivemind-message-content">
            Sure, let me try to find something that doesn't exist...
          </div>
        </div>

        {/* 8. Tool error - red dot, line from above, line connects down */}
        <div className="hivemind-message assistant has-line-above has-line-below">
          <MessageDot type="error" showLineAbove={true} showLineBelow={true} />
          <div className="hivemind-message-content">
            <ToolCall
              type="error"
              label='Could not find "InvalidMethodName" in API'
              toolName="mcp__hytale-docs__search"
              details={
                <code style={{ fontSize: 11 }}>
                  {`{\n  "query": "InvalidMethodName",\n  "limit": 5\n}`}
                </code>
              }
              result={
                <span style={{ fontSize: 11, color: 'var(--color-error)' }}>
                  Error: No results found. Did you mean "playSound"?
                </span>
              }
            />
          </div>
        </div>

        {/* 9. Recovery - gray dot, line from above, no line below */}
        <div className="hivemind-message assistant has-line-above">
          <MessageDot type="talk" showLineAbove={true} showLineBelow={false} />
          <div className="hivemind-message-content">
            That method doesn't exist. Did you mean <code className="hivemind-inline-code">playSound</code>?
          </div>
        </div>
      </div>

      {/* Input area */}
      <div className="hivemind-input-area">
        {/* Context file chip above bubble */}
        {currentFile && (
          <div className="hivemind-file-chip" style={{ marginBottom: 8 }}>
            <FileText size={12} />
            <span>{currentFile}</span>
            <button className="hivemind-chip-x"><X size={10} /></button>
          </div>
        )}

        {/* Input bubble */}
        <div className="hivemind-input-bubble">
          {/* Textarea */}
          <textarea
            ref={textareaRef}
            className="hivemind-input-textarea"
            placeholder="Ask Hyvemind anything..."
            value={message}
            onChange={handleTextareaChange}
            onKeyDown={handleKeyDown}
            rows={1}
          />

          {/* Divider */}
          <div className="hivemind-input-divider" />

          {/* Controls row */}
          <div className="hivemind-input-controls">
            {/* Edit permission dropdown */}
            <button className="hivemind-control-btn" title="Edit permissions">
              <Settings size={14} />
              <span>Auto-edit</span>
              <ChevronDown size={12} />
            </button>

            {/* Context usage pie */}
            <div
              className="hivemind-control-btn hivemind-context-pie"
              title="Context: 12,847 / 128,000 tokens (10%)&#10;&#10;System: 2,100&#10;Chat: 8,200&#10;Files: 2,547"
            >
              <svg viewBox="0 0 20 20" width="14" height="14">
                <circle cx="10" cy="10" r="8" fill="none" stroke="var(--color-slate)" strokeWidth="2.5" />
                <circle
                  cx="10" cy="10" r="8" fill="none"
                  stroke="var(--color-honey)" strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={`${0.10 * 50.27} ${50.27}`}
                  strokeDashoffset="12.57"
                  style={{ transform: 'rotate(-90deg)', transformOrigin: 'center' }}
                />
              </svg>
              <span>10%</span>
            </div>

            {/* Spacer */}
            <div style={{ flex: 1 }} />

            {/* Attachment chips (not context file) */}
            {attachments.map(att => (
              <div key={att.name} className="hivemind-file-chip">
                {att.type === 'image' ? <Image size={12} /> : <FileText size={12} />}
                <span>{att.name}</span>
                <button className="hivemind-chip-x" onClick={() => removeAttachment(att.name)}>
                  <X size={10} />
                </button>
              </div>
            ))}

            {/* Attach */}
            <button className="hivemind-icon-btn" title="Attach file" onClick={handleAddAttachment}>
              <Paperclip size={16} />
            </button>

            {/* Send */}
            <button
              className={`hivemind-send-btn ${message.trim() || attachments.length > 0 ? 'active' : ''}`}
              onClick={handleSubmit}
              disabled={!message.trim() && attachments.length === 0}
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================
// IDE LAYOUT
// ============================================
function IDELayout({
  onOpenSettings,
  onOpenNewMod,
  connectedProviders,
  onOpenProviderSetup,
}: {
  onOpenSettings: () => void;
  onOpenNewMod: () => void;
  connectedProviders: ConnectedProvider[];
  onOpenProviderSetup: () => void;
}) {
  const [activeTab, setActiveTab] = useState<EditorTab>('hystudio');
  const [bottomTab, setBottomTab] = useState<BottomTab>('console');
  const [sidebarPanel, setSidebarPanel] = useState<SidebarPanel | null>('explorer');
  const [gitInstalled, setGitInstalled] = useState(true);
  const [selectedGitFile, setSelectedGitFile] = useState<string | null>(null);
  const [showHyvemind, setShowHyvemind] = useState(false);
  const [showNewProjectView, setShowNewProjectView] = useState(false);
  const [showBottomPanel, setShowBottomPanel] = useState(true);

  // Toggle sidebar - clicking active panel hides it, clicking inactive shows it
  const handleSidebarToggle = (panel: SidebarPanel) => {
    if (sidebarPanel === panel) {
      setSidebarPanel(null); // Hide sidebar
    } else {
      setSidebarPanel(panel); // Show selected panel
    }
  };

  const fileDropdownItems = [
    { label: 'New File', icon: <FilePlus size={14} />, onClick: () => {}, shortcut: 'Ctrl+N' },
    { label: 'New Folder', icon: <FolderPlus size={14} />, onClick: () => {} },
    { label: 'New Mod...', icon: <Plus size={14} />, onClick: onOpenNewMod },
    { divider: true },
    { label: 'Open File...', icon: <FolderOpen size={14} />, onClick: () => {}, shortcut: 'Ctrl+O' },
    { label: 'Open Folder...', icon: <FolderOpen size={14} />, onClick: () => {} },
    { label: 'Open Recent', icon: <History size={14} />, onClick: () => {} },
    { divider: true },
    { label: 'Save', icon: <Save size={14} />, onClick: () => {}, shortcut: 'Ctrl+S' },
    { label: 'Save All', icon: <Save size={14} />, onClick: () => {}, shortcut: 'Ctrl+Shift+S' },
    { divider: true },
    { label: 'Close File', icon: <X size={14} />, onClick: () => {}, shortcut: 'Ctrl+W' },
    { label: 'Close All', icon: <X size={14} />, onClick: () => {} },
  ];

  const editDropdownItems = [
    { label: 'Undo', icon: <Undo size={14} />, onClick: () => {}, shortcut: 'Ctrl+Z' },
    { label: 'Redo', icon: <Redo size={14} />, onClick: () => {}, shortcut: 'Ctrl+Y' },
    { divider: true },
    { label: 'Cut', icon: <Scissors size={14} />, onClick: () => {}, shortcut: 'Ctrl+X' },
    { label: 'Copy', icon: <Copy size={14} />, onClick: () => {}, shortcut: 'Ctrl+C' },
    { label: 'Paste', icon: <ClipboardPaste size={14} />, onClick: () => {}, shortcut: 'Ctrl+V' },
    { divider: true },
    { label: 'Find', icon: <Search size={14} />, onClick: () => {}, shortcut: 'Ctrl+F' },
    { label: 'Find in Files', icon: <FileSearch size={14} />, onClick: () => handleSidebarToggle('search'), shortcut: 'Ctrl+Shift+F' },
    { label: 'Replace', icon: <Replace size={14} />, onClick: () => {}, shortcut: 'Ctrl+H' },
  ];

  const viewDropdownItems = [
    { label: 'Explorer', icon: <Files size={14} />, onClick: () => handleSidebarToggle('explorer'), shortcut: 'Ctrl+Shift+E' },
    { label: 'Search', icon: <Search size={14} />, onClick: () => handleSidebarToggle('search'), shortcut: 'Ctrl+Shift+F' },
    { label: 'Source Control', icon: <GitBranch size={14} />, onClick: () => handleSidebarToggle('git'), shortcut: 'Ctrl+Shift+G' },
    { divider: true },
    { label: 'Terminal', icon: <Terminal size={14} />, onClick: () => setShowBottomPanel(true), shortcut: 'Ctrl+`' },
    { label: 'Problems', icon: <AlertCircle size={14} />, onClick: () => { setShowBottomPanel(true); setBottomTab('problems'); } },
    { divider: true },
    { label: 'Hyvemind AI', icon: <Sparkles size={14} />, onClick: () => setShowHyvemind(!showHyvemind) },
  ];

  const buildDropdownItems = [
    { label: 'Run Mod', icon: <Play size={14} />, onClick: () => {}, shortcut: 'F5' },
    { label: 'Run with Debugging', icon: <Bug size={14} />, onClick: () => {}, shortcut: 'Ctrl+F5' },
    { divider: true },
    { label: 'Build', icon: <Hammer size={14} />, onClick: () => {}, shortcut: 'Ctrl+B' },
    { label: 'Clean & Rebuild', icon: <RefreshCw size={14} />, onClick: () => {} },
    { divider: true },
    { label: 'Run Configuration...', icon: <Settings size={14} />, onClick: () => {} },
  ];

  const toolsDropdownItems = [
    { label: 'HyStudio (UI Editor)', icon: <Palette size={14} />, onClick: () => setActiveTab('hystudio') },
    { label: 'HyLogic (Blueprint)', icon: <Workflow size={14} />, onClick: () => setActiveTab('hylogic') },
    { divider: true },
    { label: 'Package Manager', icon: <Package size={14} />, onClick: () => {} },
    { label: 'Asset Browser', icon: <Image size={14} />, onClick: () => {} },
    { divider: true },
    { label: 'Settings', icon: <Settings size={14} />, onClick: onOpenSettings, shortcut: 'Ctrl+,' },
  ];

  const helpDropdownItems = [
    { label: 'Documentation', icon: <BookOpen size={14} />, onClick: () => {} },
    { label: 'Hytale Modding Docs', icon: <ExternalLink size={14} />, onClick: () => {} },
    { divider: true },
    { label: 'Ask Hyvemind', icon: <Sparkles size={14} />, onClick: () => setShowHyvemind(true) },
    { label: 'Community Discord', icon: <MessageSquare size={14} />, onClick: () => {} },
    { divider: true },
    { label: 'About Hyve', icon: <Info size={14} />, onClick: () => {} },
  ];

  const runDropdownItems = [
    { label: 'Run Mod', icon: <Play size={14} />, onClick: () => {}, shortcut: 'F5' },
    { label: 'Run with Debugging', icon: <Bug size={14} />, onClick: () => {}, shortcut: 'Ctrl+F5' },
    { divider: true },
    { label: 'Build', icon: <Hammer size={14} />, onClick: () => {}, shortcut: 'Ctrl+B' },
    { label: 'Clean & Rebuild', icon: <RefreshCw size={14} />, onClick: () => {} },
    { divider: true },
    { label: 'Run Configuration...', icon: <Settings size={14} />, onClick: () => {} },
  ];

  return (
    <div className="app">
      {/* Title Bar */}
      <div className="title-bar">
        <div className="title-bar-logo">
          <HexagonLogo size={20} />
        </div>
        <div className="title-bar-menu">
          <Dropdown
            trigger={<div className="title-bar-menu-item">File</div>}
            items={fileDropdownItems}
          />
          <Dropdown
            trigger={<div className="title-bar-menu-item">Edit</div>}
            items={editDropdownItems}
          />
          <Dropdown
            trigger={<div className="title-bar-menu-item">View</div>}
            items={viewDropdownItems}
          />
          <Dropdown
            trigger={<div className="title-bar-menu-item">Build</div>}
            items={buildDropdownItems}
          />
          <Dropdown
            trigger={<div className="title-bar-menu-item">Tools</div>}
            items={toolsDropdownItems}
          />
          <Dropdown
            trigger={<div className="title-bar-menu-item">Help</div>}
            items={helpDropdownItems}
          />
        </div>
        <div className="title-bar-project">
          {showNewProjectView ? 'Hyve' : 'MyHytaleMod — Hyve'}
        </div>
        {/* Demo toggle for Git installed state */}
        <label style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          cursor: 'pointer',
          fontSize: 10,
          color: 'var(--color-text-disabled)',
          marginRight: 12,
          WebkitAppRegion: 'no-drag'
        } as React.CSSProperties}>
          <input
            type="checkbox"
            checked={showNewProjectView}
            onChange={(e) => setShowNewProjectView(e.target.checked)}
            style={{ cursor: 'pointer' }}
          />
          <span>New Project (demo)</span>
        </label>
        <label style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          cursor: 'pointer',
          fontSize: 10,
          color: 'var(--color-text-disabled)',
          marginRight: 12,
          WebkitAppRegion: 'no-drag'
        } as React.CSSProperties}>
          <input
            type="checkbox"
            checked={gitInstalled}
            onChange={(e) => setGitInstalled(e.target.checked)}
            style={{ cursor: 'pointer' }}
          />
          <span>Git (demo)</span>
        </label>
        <div className="title-bar-controls">
          <div className="title-bar-control"><Minus size={14} /></div>
          <div className="title-bar-control"><Square size={12} /></div>
          <div className="title-bar-control close"><X size={14} /></div>
        </div>
      </div>


      {/* Main Content */}
      <div className="main-content">
        {/* Activity Bar */}
        <div className="activity-bar">
          <div
            className={`activity-bar-item ${sidebarPanel === 'explorer' ? 'active' : ''}`}
            onClick={() => handleSidebarToggle('explorer')}
            title="Explorer"
          >
            <Files size={22} />
          </div>
          <div
            className={`activity-bar-item ${sidebarPanel === 'search' ? 'active' : ''}`}
            onClick={() => handleSidebarToggle('search')}
            title="Search"
          >
            <Search size={22} />
          </div>
          <div
            className={`activity-bar-item ${sidebarPanel === 'git' ? 'active' : ''}`}
            onClick={() => handleSidebarToggle('git')}
            title="Source Control"
          >
            <GitBranch size={22} />
          </div>
          <Dropdown
            trigger={
              <div className="activity-bar-item" title="Actions">
                <Play size={22} />
              </div>
            }
            items={runDropdownItems}
          />
          <div className="activity-bar-spacer" />
          <div
            className={`activity-bar-item ${showHyvemind ? 'active' : ''}`}
            onClick={() => setShowHyvemind(!showHyvemind)}
            title="Hyvemind AI"
          >
            <Sparkles size={22} />
          </div>
          <div className="activity-bar-item" onClick={onOpenSettings} title="Settings">
            <Settings size={22} />
          </div>
        </div>

        {/* New Project Welcome Screen */}
        {showNewProjectView ? (
          <div className="welcome-screen">
            <div className="welcome-content">
              <HexagonLogo size={64} />
              <h1 className="welcome-title">Welcome to Hyve</h1>
              <p className="welcome-subtitle">Create powerful Hytale mods with ease</p>
              <div className="welcome-actions">
                <button className="btn btn-primary btn-lg" onClick={() => { onOpenNewMod?.(); }}>
                  <Plus size={18} />
                  New Mod
                </button>
                <button className="btn btn-secondary btn-lg">
                  <FolderOpen size={18} />
                  Open Project
                </button>
              </div>
              <div className="welcome-recent">
                <div className="welcome-recent-title">Recent Projects</div>
                <div className="welcome-recent-empty">
                  <FolderOpen size={20} />
                  <span>No recent projects</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Sidebar */}
            {sidebarPanel && (
              <div className="sidebar">
                {sidebarPanel === 'explorer' && <ExplorerPanel activeTab={activeTab} setActiveTab={setActiveTab} />}
                {sidebarPanel === 'search' && <SearchPanel />}
                {sidebarPanel === 'git' && <GitPanel gitInstalled={gitInstalled} selectedFile={selectedGitFile} onSelectFile={setSelectedGitFile} />}
              </div>
            )}

            {/* Editor + Bottom Panel Container */}
            <div className="editor-bottom-container">
          {/* Editor Area */}
          <div className="editor-area">
            {/* Editor Tabs */}
            <div className="editor-tabs">
              {selectedGitFile && (
                <div
                  className="editor-tab active"
                  onClick={() => setSelectedGitFile(null)}
                >
                  <GitBranch size={14} style={{ color: 'var(--color-honey)' }} />
                  <span>{selectedGitFile} (diff)</span>
                  <X size={14} className="editor-tab-close" onClick={(e) => { e.stopPropagation(); setSelectedGitFile(null); }} />
                </div>
              )}
              <div
                className={`editor-tab ${!selectedGitFile && activeTab === 'hystudio' ? 'active' : ''}`}
                onClick={() => { setSelectedGitFile(null); setActiveTab('hystudio'); }}
              >
                <Palette size={14} style={{ color: 'var(--color-info)' }} />
                <span>inventory.ui</span>
                <X size={14} className="editor-tab-close" />
              </div>
              <div
                className={`editor-tab ${!selectedGitFile && activeTab === 'hylogic' ? 'active' : ''}`}
                onClick={() => { setSelectedGitFile(null); setActiveTab('hylogic'); }}
              >
                <Workflow size={14} style={{ color: 'var(--color-success)' }} />
                <span>onItemPickup.blueprint</span>
                <X size={14} className="editor-tab-close" />
              </div>
              <div
                className={`editor-tab ${!selectedGitFile && activeTab === 'code' ? 'active' : ''}`}
                onClick={() => { setSelectedGitFile(null); setActiveTab('code'); }}
              >
                <FileText size={14} style={{ color: '#E76F00' }} />
                <span>MyMod.java</span>
                <X size={14} className="editor-tab-close" />
              </div>
            </div>

            {/* Editor Content */}
            <div className="editor-content">
              {selectedGitFile ? (
                <DiffViewer fileName={selectedGitFile} />
              ) : (
                <>
                  {activeTab === 'hystudio' && <HyStudioEditor />}
                  {activeTab === 'hylogic' && <HyLogicEditor />}
                  {activeTab === 'code' && <CodeEditor />}
                </>
              )}
            </div>
          </div>

          {/* Bottom Panel */}
          {showBottomPanel && (
            <div className="bottom-panel">
              <div className="bottom-panel-header">
                <div className="bottom-panel-tabs">
                  <div
                    className={`bottom-panel-tab ${bottomTab === 'console' ? 'active' : ''}`}
                    onClick={() => setBottomTab('console')}
                  >
                    <Terminal size={14} />
                    Console
                  </div>
                  <div
                    className={`bottom-panel-tab ${bottomTab === 'problems' ? 'active' : ''}`}
                    onClick={() => setBottomTab('problems')}
                  >
                    <AlertCircle size={14} />
                    Problems
                  </div>
                  <div
                    className={`bottom-panel-tab ${bottomTab === 'tests' ? 'active' : ''}`}
                    onClick={() => setBottomTab('tests')}
                  >
                    <FlaskConical size={14} />
                    Tests
                  </div>
                </div>
                <div style={{ flex: 1 }} />
                <button
                  className="bottom-panel-close"
                  onClick={() => setShowBottomPanel(false)}
                  title="Close panel"
                >
                  <X size={14} />
                </button>
              </div>
              <div className="bottom-panel-content">
                {bottomTab === 'console' && (
                  <>
                    <div><span style={{ color: 'var(--color-info)' }}>10:42:15</span> <span style={{ color: 'var(--color-info)' }}>INFO</span>    Starting Maven build...</div>
                    <div><span style={{ color: 'var(--color-info)' }}>10:42:16</span> <span style={{ color: 'var(--color-info)' }}>INFO</span>    Compiling 3 Java files...</div>
                    <div><span style={{ color: 'var(--color-success)' }}>10:42:17</span> <span style={{ color: 'var(--color-success)' }}>SUCCESS</span> Build completed in 2.3s</div>
                    <div><span style={{ color: 'var(--color-info)' }}>10:42:17</span> <span style={{ color: 'var(--color-info)' }}>INFO</span>    Packaging mod...</div>
                    <div><span style={{ color: 'var(--color-success)' }}>10:42:18</span> <span style={{ color: 'var(--color-success)' }}>SUCCESS</span> Created: target/MyHytaleMod-1.0.0.jar</div>
                  </>
                )}
                {bottomTab === 'problems' && (
                  <div style={{ color: 'var(--color-text-disabled)' }}>No problems detected</div>
                )}
                {bottomTab === 'tests' && (
                  <div style={{ color: 'var(--color-text-disabled)' }}>No tests configured</div>
                )}
              </div>
            </div>
          )}
            </div>
          </>
        )}

        {/* Hyvemind Panel (Right Side) */}
        {showHyvemind && !showNewProjectView && (
          <HyvemindPanel
            connectedProviders={connectedProviders}
            onOpenProviderSetup={onOpenProviderSetup}
            currentFile={activeTab === 'hystudio' ? 'inventory.ui' : activeTab === 'hylogic' ? 'onItemPickup.blueprint' : 'MyMod.java'}
          />
        )}
      </div>

      {/* Status Bar */}
      <div className="status-bar">
        <div className="status-bar-left">
          {showNewProjectView ? (
            <div className="status-item">
              <span style={{ color: 'var(--color-text-disabled)' }}>No project open</span>
            </div>
          ) : (
            <>
              <div className="status-item">
                <div className="status-dot" />
                <span>Connected to Hytale</span>
              </div>
              <div className="status-item">Ln 12, Col 8</div>
              <div className="status-item">UTF-8</div>
            </>
          )}
        </div>
        <div className="status-bar-right">
          {!showNewProjectView && (
            <>
              <div className="status-item">MyHytaleMod</div>
              <div className="status-item">
                <GitBranch size={14} />
                main
              </div>
            </>
          )}
        </div>
      </div>

    </div>
  );
}

// ============================================
// HYVE HUB
// ============================================
function HyveHub({ onOpenIDE }: { onOpenIDE: () => void }) {
  return (
    <div style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--color-deep-night)'
    }}>
      {/* Header */}
      <div style={{
        padding: '24px 32px',
        borderBottom: '1px solid var(--color-slate)',
        display: 'flex',
        alignItems: 'center',
        gap: 16
      }}>
        <HexagonLogo size={40} />
        <div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 24,
            fontWeight: 700,
            color: 'var(--color-text-primary)',
            margin: 0
          }}>
            Hyve Hub
          </h1>
          <p style={{
            fontSize: 13,
            color: 'var(--color-text-secondary)',
            margin: 0
          }}>
            Welcome back! What would you like to work on?
          </p>
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: 32, overflow: 'auto' }}>
        <h2 style={{
          fontSize: 14,
          fontWeight: 600,
          color: 'var(--color-text-secondary)',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          marginBottom: 16
        }}>
          Recent Projects
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          <div
            className="card card-interactive"
            onClick={onOpenIDE}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <div style={{
                width: 40,
                height: 40,
                borderRadius: 'var(--radius-md)',
                background: 'var(--gradient-honey)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Palette size={20} style={{ color: 'var(--color-deep-night)' }} />
              </div>
              <div>
                <div style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>MyHytaleMod</div>
                <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>Modified 2 hours ago</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <span className="badge badge-honey">UI</span>
              <span className="badge badge-info">Blueprint</span>
            </div>
          </div>

          <div className="card card-interactive">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <div style={{
                width: 40,
                height: 40,
                borderRadius: 'var(--radius-md)',
                background: 'var(--color-twilight)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <MousePointer size={20} style={{ color: 'var(--color-text-secondary)' }} />
              </div>
              <div>
                <div style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>CombatOverhaul</div>
                <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>Modified yesterday</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <span className="badge">Java</span>
              <span className="badge badge-info">Blueprint</span>
            </div>
          </div>

          <div className="card" style={{
            border: '2px dashed var(--color-slate)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            minHeight: 120
          }}>
            <div style={{ textAlign: 'center', color: 'var(--color-text-secondary)' }}>
              <Type size={24} style={{ marginBottom: 8 }} />
              <div>Create New Mod</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================
// MAIN APP
// ============================================
function App() {
  const [view, setView] = useState<View>('ide');
  const [showNewMod, setShowNewMod] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showSetup, setShowSetup] = useState(false);
  const [showProviderSetup, setShowProviderSetup] = useState(false);
  const [connectedProviders, setConnectedProviders] = useState<ConnectedProvider[]>([]);

  const handleConnectProvider = (provider: ConnectedProvider) => {
    setConnectedProviders(prev => [...prev.filter(p => p.id !== provider.id), provider]);
  };

  const handleDisconnectProvider = (providerId: LLMProvider) => {
    setConnectedProviders(prev => {
      const remaining = prev.filter(p => p.id !== providerId);
      // If we removed the default, make the first remaining one the default
      if (remaining.length > 0 && !remaining.some(p => p.isDefault)) {
        remaining[0].isDefault = true;
      }
      return remaining;
    });
  };

  const handleSetDefaultProvider = (providerId: LLMProvider) => {
    setConnectedProviders(prev =>
      prev.map(p => ({ ...p, isDefault: p.id === providerId }))
    );
  };

  return (
    <>
      {/* Setup Wizard */}
      <SetupWizard
        isOpen={showSetup}
        onComplete={() => setShowSetup(false)}
      />

      {/* Main Content */}
      {view === 'hub' && (
        <HyveHub onOpenIDE={() => setView('ide')} />
      )}

      {view === 'ide' && (
        <IDELayout
          onOpenSettings={() => setShowSettings(true)}
          onOpenNewMod={() => setShowNewMod(true)}
          connectedProviders={connectedProviders}
          onOpenProviderSetup={() => setShowProviderSetup(true)}
        />
      )}

      {/* Dialogs */}
      <NewModDialog
        isOpen={showNewMod}
        onClose={() => setShowNewMod(false)}
      />
      <SettingsPanel
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
      />
      <LLMProviderSetup
        isOpen={showProviderSetup}
        onClose={() => setShowProviderSetup(false)}
        connectedProviders={connectedProviders}
        onConnect={handleConnectProvider}
        onDisconnect={handleDisconnectProvider}
        onSetDefault={handleSetDefaultProvider}
      />

      {/* Prototype Navigation */}
      <div className="prototype-nav">
        <button
          className={`prototype-nav-btn ${view === 'hub' ? 'active' : ''}`}
          onClick={() => setView('hub')}
        >
          Hub
        </button>
        <button
          className={`prototype-nav-btn ${view === 'ide' ? 'active' : ''}`}
          onClick={() => setView('ide')}
        >
          IDE
        </button>
        <button
          className="prototype-nav-btn"
          onClick={() => setShowSetup(true)}
        >
          Setup Wizard
        </button>
        <button
          className="prototype-nav-btn"
          onClick={() => setShowNewMod(true)}
        >
          New Mod
        </button>
        <button
          className="prototype-nav-btn"
          onClick={() => setShowSettings(true)}
        >
          Settings
        </button>
        <button
          className="prototype-nav-btn"
          onClick={() => setShowProviderSetup(true)}
        >
          AI Providers
        </button>
      </div>
    </>
  );
}

export default App;
