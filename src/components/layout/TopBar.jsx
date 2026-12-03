import React, { useState } from "react";
import { ListChecks, CalendarDays, BookOpen, FolderKanban, Archive, User, LogOut } from 'lucide-react';
import { useNavigate, useLocation } from "react-router-dom";
import { logoutUser } from "../../LearnLeaf_Functions.jsx";
import { useUser } from "../../UserState.jsx";

const NAV = [
  { path:"/tasks",    label:"Tasks",    icon:ListChecks   },
  { path:"/calendar", label:"Calendar", icon:CalendarDays },
  { path:"/subjects", label:"Subjects", icon:BookOpen     },
  { path:"/projects", label:"Projects", icon:FolderKanban },
  { path:"/archives", label:"Archive",  icon:Archive      },
];

export default function TopBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, updateUser } = useUser();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    try { await logoutUser(); updateUser(null); navigate("/"); }
    catch(e) { console.error(e); }
  };

  const navBtn = (item) => {
    const active = location.pathname.startsWith(item.path);
    return (
      <button key={item.path} onClick={() => navigate(item.path)}
        style={{padding:"0.45rem 0.9rem",borderRadius:"10px",fontSize:"0.875rem",fontWeight:500,border:"none",cursor:"pointer",transition:"all 150ms",
          background: active ? "#355147" : "transparent",
          color: active ? "white" : "#355147"}}>{item.label}</button>
    );
  };

  return (
    <>
      <header style={{position:"sticky",top:0,zIndex:30,width:"100%",backgroundColor:"rgba(182,205,200,0.93)",backdropFilter:"blur(12px)",borderBottom:"1px solid rgba(182,205,200,0.6)",boxShadow:"0 1px 8px rgba(53,81,71,0.08)"}}>
        <div style={{maxWidth:"1280px",margin:"0 auto",padding:"0 1.5rem"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",height:"62px"}}>
            <div style={{display:"flex",alignItems:"center",gap:"10px",minWidth:0}}>
              {/* Inside Hive: Hive's button goes here and Hive drops its own bar (hive-chrome.js, loaded in index.html). Empty otherwise. */}
              <span data-hive-slot hidden style={{color:"#355147"}} />
              <button onClick={() => navigate("/tasks")} style={{display:"flex",alignItems:"center",gap:"8px",background:"none",border:"none",cursor:"pointer"}}>
                <div style={{width:"34px",height:"34px",borderRadius:"10px",background:"#355147",display:"flex",alignItems:"center",justifyContent:"center",color:"white",fontFamily:"Playfair Display,serif",fontWeight:700,fontSize:"13px",flexShrink:0}}>LL</div>
                <span style={{fontFamily:"Playfair Display,serif",fontWeight:600,color:"#355147",fontSize:"1.2rem",letterSpacing:"-0.02em"}} className="ll-hidden-sm">LearnLeaf Organizer</span>
              </button>
            </div>

            <nav className="ll-desktop-nav" style={{display:"flex",alignItems:"center",gap:"2px"}}>
              {NAV.map(navBtn)}
            </nav>

            <div style={{display:"flex",alignItems:"center",gap:"6px"}}>
              {user && (
                <button onClick={() => navigate("/profile")} className="ll-desktop-only"
                  style={{display:"flex",alignItems:"center",gap:"8px",padding:"5px 10px",borderRadius:"10px",background:"none",border:"none",cursor:"pointer",color:"#355147",fontSize:"0.875rem",fontWeight:500}}>
                  <div style={{width:"28px",height:"28px",borderRadius:"50%",background:"#355147",color:"white",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"12px",fontWeight:700,flexShrink:0}}>
                    {(user.name?.[0] || "U").toUpperCase()}
                  </div>
                  <span className="ll-hidden-md">{user.name}</span>
                </button>
              )}
              <button onClick={handleLogout} className="ll-desktop-only"
                style={{padding:"5px 10px",borderRadius:"10px",background:"none",border:"none",cursor:"pointer",color:"#F3161E",fontSize:"0.875rem",fontWeight:500}}>
                Logout
              </button>
              {/* Phone: the avatar opens the account menu; pages live in the bottom tabs. */}
              <button className="ll-mobile-only" onClick={() => setMenuOpen(!menuOpen)} aria-label="Account" aria-expanded={menuOpen}
                style={{padding:"4px",borderRadius:"50%",background:"none",border:"none",cursor:"pointer"}}>
                <div style={{width:"32px",height:"32px",borderRadius:"50%",background:"#355147",color:"white",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"13px",fontWeight:700}}>
                  {(user?.name?.[0] || "U").toUpperCase()}
                </div>
              </button>
            </div>
          </div>
        </div>

        {menuOpen && (
          <div className="ll-mobile-only" style={{borderTop:"1px solid rgba(182,205,200,0.6)",backgroundColor:"rgba(240,247,245,0.98)",padding:"10px 16px",flexDirection:"column",gap:"2px"}}>
            <button onClick={() => { navigate("/profile"); setMenuOpen(false); }}
              style={{width:"100%",display:"flex",alignItems:"center",gap:"12px",padding:"11px 14px",borderRadius:"10px",fontSize:"0.9rem",fontWeight:500,border:"none",cursor:"pointer",color:"#355147",background:"transparent"}}>
              <User size={18} aria-hidden="true" /> {user?.name || "Profile"}
            </button>
            <button onClick={handleLogout}
              style={{width:"100%",display:"flex",alignItems:"center",gap:"12px",padding:"11px 14px",borderRadius:"10px",fontSize:"0.9rem",fontWeight:500,border:"none",cursor:"pointer",color:"#c8141b",background:"transparent"}}>
              <LogOut size={18} aria-hidden="true" /> Sign out
            </button>
          </div>
        )}
      </header>

      {/* Phone tabs: every page, with icons. */}
      <nav className="ll-mobile-bottom-nav" style={{position:"fixed",bottom:0,left:0,right:0,zIndex:30,background:"white",borderTop:"1px solid #e3ebe8",boxShadow:"0 -2px 12px rgba(53,81,71,0.08)",display:"none",flexDirection:"column",paddingBottom:"var(--safe-bottom)"}}>
        <div style={{display:"flex"}}>
          {NAV.map(item => {
            const active = location.pathname.startsWith(item.path);
            const Icon = item.icon;
            return (
              <button key={item.path} onClick={() => navigate(item.path)} aria-current={active ? "page" : undefined}
                style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:"3px",minHeight:"56px",justifyContent:"center",padding:"6px 2px",fontSize:"11px",fontWeight:active?700:500,border:"none",background:"none",cursor:"pointer",color:active?"#355147":"#5f7069",transition:"color 150ms"}}>
                <Icon size={21} strokeWidth={active ? 2.4 : 2} aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </div>
        <a href="https://ticketbooth.netlify.app/" target="_blank" rel="noopener noreferrer"
          style={{display:"block",textAlign:"center",padding:"0 0 6px",fontSize:"0.68rem",fontWeight:500,color:"#9ca3af",textDecoration:"none"}}>
          Report a bug or request a feature
        </a>
      </nav>

      <style>{`
        @media (max-width:767px) {
          .ll-desktop-nav { display:none !important; }
          .ll-desktop-only { display:none !important; }
          .ll-hidden-sm { display:none; }
          .ll-mobile-only { display:flex !important; }
          .ll-mobile-bottom-nav { display:flex !important; }
          .page-mobile-pad { padding-bottom: calc(68px + var(--safe-bottom)) !important; }
        }
        @media (min-width:768px) {
          .ll-mobile-only { display:none !important; }
          .ll-mobile-bottom-nav { display:none !important; }
        }
        @media (max-width:1023px) { .ll-hidden-md { display:none; } }
      `}</style>
    </>
  );
}
