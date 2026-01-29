import { type ReactNode, useState, useRef, useEffect } from 'react';

interface DropdownItem {
  label?: string;
  icon?: ReactNode;
  onClick?: () => void;
  divider?: boolean;
  disabled?: boolean;
  shortcut?: string;
}

interface DropdownProps {
  trigger: ReactNode;
  items: DropdownItem[];
  align?: 'left' | 'right';
}

export function Dropdown({ trigger, items, align = 'left' }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={`dropdown ${isOpen ? 'dropdown-open' : ''}`} ref={ref}>
      <div onClick={() => setIsOpen(!isOpen)}>
        {trigger}
      </div>
      {isOpen && (
        <div className={`dropdown-menu ${align === 'right' ? 'dropdown-menu-right' : ''}`}>
          {items.map((item, i) =>
            item.divider ? (
              <div key={i} className="dropdown-divider" />
            ) : (
              <div
                key={i}
                className={`dropdown-item ${item.disabled ? 'disabled' : ''}`}
                onClick={() => {
                  if (!item.disabled && item.onClick) {
                    item.onClick();
                    setIsOpen(false);
                  }
                }}
                style={item.disabled ? { opacity: 0.5, cursor: 'not-allowed' } : {}}
              >
                {item.icon && <span className="dropdown-item-icon">{item.icon}</span>}
                <span style={{ flex: 1 }}>{item.label}</span>
                {item.shortcut && (
                  <span style={{ fontSize: 11, color: 'var(--color-text-disabled)', fontFamily: 'var(--font-mono)' }}>
                    {item.shortcut}
                  </span>
                )}
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}
