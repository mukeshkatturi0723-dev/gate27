import React, { useState } from 'react';
import { X } from 'lucide-react';

interface Props {
  open: boolean;
  onClose: () => void;
}

export const VirtualCalculator: React.FC<Props> = ({ open, onClose }) => {
  const [expr, setExpr] = useState('');
  if (!open) return null;

  const btns = ['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', '.', '=', '+', '(', ')', '^', 'sqrt', 'ln', 'log', 'C', '⌫'];

  const handleBtn = (val: string) => {
    if (val === 'C') setExpr('');
    else if (val === '⌫') setExpr(e => e.slice(0, -1));
    else if (val === 'sqrt') setExpr(e => e + 'Math.sqrt(');
    else if (val === 'ln') setExpr(e => e + 'Math.log(');
    else if (val === 'log') setExpr(e => e + 'Math.log10(');
    else if (val === '^') setExpr(e => e + '**');
    else if (val === '=') {
      try {
        const res = Function('"use strict";return (' + expr + ')')();
        setExpr(String(Number(Number(res).toFixed(6))));
      } catch {
        setExpr('Error');
      }
    } else {
      setExpr(e => e + val);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="calc-modal" onClick={e => e.stopPropagation()}>
        <div className="calc-header">
          <span>🧮 GATE Virtual Calculator</span>
          <button type="button" className="icon-btn sm" onClick={onClose}><X size={16} /></button>
        </div>
        <div className="calc-body">
          <input className="calc-display" readOnly value={expr || '0'} />
          <div className="calc-grid">
            {btns.map(b => (
              <button
                key={b}
                type="button"
                className={`calc-btn ${['/', '*', '-', '+', '='].includes(b) ? 'op' : ''}`}
                onClick={() => handleBtn(b)}
              >
                {b}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
