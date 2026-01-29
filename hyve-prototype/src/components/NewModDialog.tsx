import { useState } from 'react';
import { Modal } from './Modal';
import { ChevronDown, ChevronUp, Palette, Workflow } from 'lucide-react';

interface NewModDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NewModDialog({ isOpen, onClose }: NewModDialogProps) {
  const [modName, setModName] = useState('');
  const [modType, setModType] = useState<'empty' | 'starter'>('starter');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [buildSystem, setBuildSystem] = useState<'gradle' | 'maven'>('maven');
  const [jdkVersion, setJdkVersion] = useState('21');
  const [packageName, setPackageName] = useState('');
  const [includeUI, setIncludeUI] = useState(true);
  const [includeBlueprint, setIncludeBlueprint] = useState(true);

  const handleCreate = () => {
    console.log('Creating mod:', { modName, modType, buildSystem, jdkVersion, packageName, includeUI, includeBlueprint });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="New Mod"
      width={480}
      footer={
        <>
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button
            className="btn btn-primary"
            onClick={handleCreate}
            disabled={!modName.trim()}
          >
            Create Mod
          </button>
        </>
      }
    >
      {/* Mod Name */}
      <div className="form-group">
        <label className="form-label">Mod Name</label>
        <input
          type="text"
          className="input"
          placeholder="MyAwesomeMod"
          value={modName}
          onChange={(e) => setModName(e.target.value)}
          autoFocus
        />
      </div>

      {/* Project Type */}
      <div className="form-group">
        <label className="form-label">Project Type</label>
        <div className="radio-group">
          <label className="radio-label">
            <input
              type="radio"
              className="radio-input"
              checked={modType === 'starter'}
              onChange={() => setModType('starter')}
            />
            <div className="radio-text">
              <span className="radio-title">Starter Project</span>
              <span className="radio-description">Includes example files to help you get started</span>
            </div>
          </label>
          <label className="radio-label">
            <input
              type="radio"
              className="radio-input"
              checked={modType === 'empty'}
              onChange={() => setModType('empty')}
            />
            <div className="radio-text">
              <span className="radio-title">Empty Project</span>
              <span className="radio-description">Just the essentials, no example files</span>
            </div>
          </label>
        </div>
      </div>

      {/* Initial Files (only for Starter) */}
      {modType === 'starter' && (
        <div className="form-group">
          <label className="form-label">Include Examples</label>
          <div className="checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                className="checkbox-input"
                checked={includeUI}
                onChange={(e) => setIncludeUI(e.target.checked)}
              />
              <div className="checkbox-text">
                <span className="checkbox-title">
                  <Palette size={14} style={{ color: 'var(--color-purple)', marginRight: 6, verticalAlign: 'middle' }} />
                  UI Template (.ui)
                </span>
                <span className="checkbox-description">Basic UI layout file for HyStudio</span>
              </div>
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                className="checkbox-input"
                checked={includeBlueprint}
                onChange={(e) => setIncludeBlueprint(e.target.checked)}
              />
              <div className="checkbox-text">
                <span className="checkbox-title">
                  <Workflow size={14} style={{ color: 'var(--color-info)', marginRight: 6, verticalAlign: 'middle' }} />
                  Blueprint Template (.blueprint)
                </span>
                <span className="checkbox-description">Basic logic file for HyLogic</span>
              </div>
            </label>
          </div>
        </div>
      )}

      {/* Advanced Section Toggle */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          marginTop: 16,
          marginBottom: showAdvanced ? 16 : 0,
          cursor: 'pointer',
          color: 'var(--color-text-secondary)',
          fontSize: 13
        }}
        onClick={() => setShowAdvanced(!showAdvanced)}
      >
        {showAdvanced ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        <span>Advanced Settings</span>
      </div>

      {/* Advanced Settings */}
      {showAdvanced && (
        <div style={{
          background: 'var(--color-deep-night)',
          borderRadius: 'var(--radius-md)',
          padding: 16,
          marginTop: 8
        }}>
          {/* Package Name */}
          <div className="form-group">
            <label className="form-label">Package Name</label>
            <input
              type="text"
              className="input"
              placeholder="com.example.mymod"
              value={packageName}
              onChange={(e) => setPackageName(e.target.value)}
            />
            <div className="form-hint">Java package namespace for your mod</div>
          </div>

          {/* Build System */}
          <div className="form-group">
            <label className="form-label">Build System</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                className={`btn ${buildSystem === 'maven' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setBuildSystem('maven')}
                style={{ flex: 1 }}
              >
                Maven
              </button>
              <button
                className={`btn ${buildSystem === 'gradle' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setBuildSystem('gradle')}
                style={{ flex: 1 }}
              >
                Gradle
              </button>
            </div>
          </div>

          {/* JDK Version */}
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">JDK Version</label>
            <select
              className="input select"
              value={jdkVersion}
              onChange={(e) => setJdkVersion(e.target.value)}
            >
              <option value="21">JDK 21 (Recommended)</option>
              <option value="17">JDK 17</option>
            </select>
          </div>
        </div>
      )}
    </Modal>
  );
}
