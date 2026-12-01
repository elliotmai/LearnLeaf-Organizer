import React, { useEffect } from "react";
import { CircleCheck, CircleX, Info, TriangleAlert, X } from 'lucide-react';

export default function Toast({ message, type = "success", onClose, duration = 3500 }) {
  useEffect(() => {
    const t = setTimeout(onClose, duration);
    return () => clearTimeout(t);
  }, [onClose, duration]);

  const colors = {
    success: { border:"#355147", Icon:CircleCheck, bg:"#f0f7f4" },
    error:   { border:"#F3161E", Icon:CircleX, bg:"#fff5f5" },
    info:    { border:"#5B8E9F", Icon:Info, bg:"#f0f6f8" },
    offline: { border:"#907474", Icon:TriangleAlert, bg:"#f8f4f4" },
  };
  const c = colors[type] || colors.info;

  return (
    <div className="toast" style={{ borderLeftColor:c.border, backgroundColor:c.bg }}>
      <c.Icon size={18} color={c.border} aria-hidden="true" style={{ flexShrink:0 }} />
      <span style={{ fontSize:"0.875rem",color:"#374151",flex:1 }}>{message}</span>
      <button onClick={onClose} style={{ background:"none",border:"none",cursor:"pointer",color:"#9ca3af",fontSize:"14px",padding:"2px",lineHeight:1,display:"flex" }} aria-label="Dismiss"><X size={16} aria-hidden="true" /></button>
    </div>
  );
}
