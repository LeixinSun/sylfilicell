// app.jsx — root, navigation, device frame, primitives. Loaded after theme.js.

const { useState, useEffect, useMemo, useRef, useCallback } = React;

// ─── ID + util ───────────────────────────────────────────────
const uid = () => Math.random().toString(36).slice(2, 10);
const cls = (...xs) => xs.filter(Boolean).join(' ');

const STATUS_META = {
  todo:    { label: 'Todo',    swatch: 'var(--md-outline)',       fg: 'var(--md-on-surface-variant)' },
  doing:   { label: 'Doing',   swatch: 'var(--md-primary)',       fg: 'var(--md-on-primary-container)' },
  blocked: { label: 'Blocked', swatch: 'var(--md-error)',         fg: 'var(--md-on-error-container)' },
  done:    { label: 'Done',    swatch: 'var(--md-tertiary)',      fg: 'var(--md-on-tertiary-container)' },
};

const MOODS = [
  { id:'great',   label:'Great',     glyph:'sentiment_very_satisfied' },
  { id:'good',    label:'Good',      glyph:'sentiment_satisfied' },
  { id:'focused', label:'In flow',   glyph:'bolt' },
  { id:'meh',     label:'Meh',       glyph:'sentiment_neutral' },
  { id:'tired',   label:'Drained',   glyph:'bedtime' },
  { id:'stuck',   label:'Stuck',     glyph:'block' },
];
const moodOf = (id) => MOODS.find(m => m.id === id) || MOODS[1];

function fmtDate(ts) {
  if (!ts) return '';
  const d = new Date(ts);
  return d.toLocaleDateString('en-US', { month:'short', day:'numeric' });
}
function fmtDateTime(ts) {
  const d = new Date(ts);
  return d.toLocaleDateString('en-US', { month:'short', day:'numeric' }) + ' · ' +
    d.toLocaleTimeString('en-US', { hour:'numeric', minute:'2-digit' });
}
function fmtRel(ts) {
  const diff = Date.now() - ts;
  const day = 86400000;
  if (diff < 0) {
    const d = Math.ceil(-diff / day);
    return d <= 1 ? 'tomorrow' : `in ${d}d`;
  }
  if (diff < 3600000) return Math.max(1, Math.round(diff/60000)) + 'm ago';
  if (diff < day) return Math.round(diff/3600000) + 'h ago';
  if (diff < 30*day) return Math.round(diff/day) + 'd ago';
  return fmtDate(ts);
}

// ─── Icon ────────────────────────────────────────────────────
function Icon({ name, size=24, fill=0, weight=400, style={}, ...rest }) {
  return (
    <span className="material-symbols-rounded" style={{
      fontVariationSettings: `'FILL' ${fill}, 'wght' ${weight}, 'GRAD' 0, 'opsz' ${size}`,
      fontSize: size, lineHeight: 1, userSelect:'none',
      WebkitFontSmoothing:'antialiased', display:'inline-flex', ...style
    }} {...rest}>{name}</span>
  );
}

// ─── Buttons (M3) ────────────────────────────────────────────
function Btn({ kind='filled', icon, iconFill=0, children, onClick, style={}, dense=false, disabled=false }) {
  const base = {
    display:'inline-flex', alignItems:'center', gap:8, height: dense ? 32 : 40,
    padding: icon && children ? '0 24px 0 16px' : '0 24px',
    borderRadius: 100, border: 0, cursor: disabled ? 'default' : 'pointer',
    fontFamily:'inherit', fontSize: 14, fontWeight: 500, letterSpacing:'.01em',
    opacity: disabled ? 0.4 : 1, transition:'background .15s, box-shadow .15s', userSelect:'none',
  };
  const skins = {
    filled:  { background:'var(--md-primary)',        color:'var(--md-on-primary)' },
    tonal:   { background:'var(--md-secondary-container)', color:'var(--md-on-secondary-container)' },
    outlined:{ background:'transparent', color:'var(--md-primary)',
               boxShadow:'inset 0 0 0 1px var(--md-outline)' },
    text:    { background:'transparent', color:'var(--md-primary)', padding:'0 12px' },
    error:   { background:'var(--md-error-container)', color:'var(--md-on-error-container)' },
  };
  return (
    <button onClick={disabled?undefined:onClick} style={{...base, ...skins[kind], ...style}}>
      {icon && <Icon name={icon} size={18} fill={iconFill} />}
      {children}
    </button>
  );
}

function IconBtn({ name, fill=0, size=24, onClick, style={}, tone='on-surface', selected=false, label }) {
  return (
    <button aria-label={label} onClick={onClick} style={{
      width:40, height:40, borderRadius: 20, border:0, background: selected ? 'var(--md-secondary-container)' : 'transparent',
      color: selected ? 'var(--md-on-secondary-container)' : `var(--md-${tone})`,
      display:'inline-flex', alignItems:'center', justifyContent:'center', cursor:'pointer',
      transition:'background .15s', ...style,
    }}>
      <Icon name={name} fill={selected?1:fill} size={size} />
    </button>
  );
}

function FAB({ icon='add', label, onClick, extended=false, style={} }) {
  return (
    <button onClick={onClick} style={{
      position:'absolute', right:16, bottom: 88,
      height: 56, minWidth: 56, padding: extended ? '0 20px 0 16px' : 0,
      borderRadius: 16, border:0, display:'inline-flex', alignItems:'center', gap:12,
      justifyContent:'center',
      background:'var(--md-primary-container)', color:'var(--md-on-primary-container)',
      boxShadow:'0 4px 12px rgba(0,0,0,.18), 0 1px 2px rgba(0,0,0,.12)',
      fontFamily:'inherit', fontSize:14, fontWeight:500, cursor:'pointer',
      ...style,
    }}>
      <Icon name={icon} size={24} fill={0} />
      {extended && <span>{label}</span>}
    </button>
  );
}

// ─── Chip (assist / filter / input) ──────────────────────────
function Chip({ children, selected=false, onClick, icon, onRemove, tone, kind='filter' }) {
  const bg = selected ? 'var(--md-secondary-container)' : 'transparent';
  const fg = selected ? 'var(--md-on-secondary-container)' : 'var(--md-on-surface-variant)';
  return (
    <button onClick={onClick} style={{
      height: 32, padding: `0 ${onRemove?8:16}px 0 ${selected||icon?8:16}px`,
      borderRadius: 8, border: 0, boxShadow: selected ? 'none' : 'inset 0 0 0 1px var(--md-outline-variant)',
      background: tone || bg, color: fg, fontFamily:'inherit', fontSize:14, fontWeight:500,
      display:'inline-flex', alignItems:'center', gap:8, cursor:'pointer',
    }}>
      {selected && <Icon name="check" size={18} />}
      {!selected && icon && <Icon name={icon} size={18} />}
      {children}
      {onRemove && <Icon name="close" size={16} onClick={e=>{e.stopPropagation(); onRemove();}} style={{marginLeft:4, opacity:.7}}/>}
    </button>
  );
}

// ─── Linear progress ─────────────────────────────────────────
function PercentBar({ value=0, color='var(--md-primary)', height=8, track='var(--md-surface-container-highest)' }) {
  return (
    <div style={{ height, borderRadius: height/2, background: track, overflow:'hidden', position:'relative' }}>
      <div style={{ width: value+'%', height:'100%', background: color, borderRadius: height/2, transition:'width .35s' }} />
    </div>
  );
}

// ─── Status pill ─────────────────────────────────────────────
function StatusPill({ status, dense=false }) {
  const m = STATUS_META[status];
  const palette = {
    todo:    { bg:'color-mix(in srgb, var(--md-outline) 14%, transparent)', fg:'var(--md-on-surface-variant)' },
    doing:   { bg:'var(--md-primary-container)',  fg:'var(--md-on-primary-container)' },
    blocked: { bg:'var(--md-error-container)',    fg:'var(--md-on-error-container)' },
    done:    { bg:'var(--md-tertiary-container)', fg:'var(--md-on-tertiary-container)' },
  }[status];
  return (
    <span style={{
      display:'inline-flex', alignItems:'center', gap:6,
      height: dense?22:26, padding:'0 10px', borderRadius:99,
      background: palette.bg, color: palette.fg,
      fontSize: dense?11:12, fontWeight:500, letterSpacing:'.02em',
    }}>
      <span style={{ width:6, height:6, borderRadius:99, background:'currentColor' }} />
      {m.label}
    </span>
  );
}

// ─── Section header inside content ──────────────────────────
function SectionH({ children, action }) {
  return (
    <div style={{
      padding: '20px 24px 8px', display:'flex', alignItems:'center', justifyContent:'space-between',
    }}>
      <div style={{
        fontSize: 11, fontWeight: 600, letterSpacing: '.1em', textTransform:'uppercase',
        color:'var(--md-on-surface-variant)',
      }}>{children}</div>
      {action}
    </div>
  );
}

// ─── Top app bar ─────────────────────────────────────────────
function TopBar({ title, large=false, back, actions, scrolled=false }) {
  return (
    <div style={{
      background: scrolled ? 'var(--md-surface-container)' : 'var(--md-surface)',
      transition:'background .2s',
      padding: '0 4px',
    }}>
      <div style={{ height: 64, display:'flex', alignItems:'center', gap:4 }}>
        {back ? <IconBtn name="arrow_back" onClick={back} label="Back"/> : <div style={{width:8}}/>}
        {!large && (
          <div style={{
            flex:1, fontSize: 22, fontWeight:400, color:'var(--md-on-surface)',
            letterSpacing:'0', marginLeft: 4, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis',
          }}>{title}</div>
        )}
        {large && <div style={{flex:1}}/>}
        <div style={{ display:'flex', alignItems:'center' }}>{actions}</div>
      </div>
      {large && (
        <div style={{
          padding: '12px 24px 20px',
          fontSize: 32, fontWeight: 400, letterSpacing:'0',
          color: 'var(--md-on-surface)', fontFamily:"Roboto, system-ui, sans-serif",
        }}>{title}</div>
      )}
    </div>
  );
}

// ─── Bottom navigation bar ───────────────────────────────────
function BottomNav({ current, onNav }) {
  const tabs = [
    { id:'projects', label:'Projects', icon:'folder' },
    { id:'timeline', label:'Timeline', icon:'history' },
  ];
  return (
    <div style={{
      height: 80, background:'var(--md-surface-container)', display:'flex',
      justifyContent:'space-around', alignItems:'flex-start', paddingTop: 12,
      borderTop:'1px solid color-mix(in srgb, var(--md-outline-variant) 60%, transparent)',
    }}>
      {tabs.map(t => {
        const active = t.id === current;
        return (
          <button key={t.id} onClick={() => onNav(t.id)} style={{
            background:'transparent', border:0, cursor:'pointer', padding: 0,
            display:'flex', flexDirection:'column', alignItems:'center', gap:4,
            width: 64, fontFamily:'inherit',
          }}>
            <div style={{
              width: 64, height: 32, borderRadius: 16,
              background: active ? 'var(--md-secondary-container)' : 'transparent',
              display:'flex', alignItems:'center', justifyContent:'center',
              color: active ? 'var(--md-on-secondary-container)' : 'var(--md-on-surface-variant)',
              transition:'background .2s',
            }}>
              <Icon name={t.icon} size={24} fill={active?1:0} />
            </div>
            <span style={{
              fontSize: 12, fontWeight: active?500:400,
              color: active ? 'var(--md-on-surface)' : 'var(--md-on-surface-variant)',
            }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ─── Status bar + gesture pill ──────────────────────────────
function PhoneStatusBar() {
  return (
    <div style={{
      height: 36, padding:'0 24px', display:'flex', alignItems:'center', justifyContent:'space-between',
      background:'var(--md-surface)', color:'var(--md-on-surface)',
      fontFamily:'Roboto, system-ui, sans-serif', fontSize: 14, fontWeight:500, position:'relative', flexShrink:0,
    }}>
      <span>9:30</span>
      <div style={{
        position:'absolute', left:'50%', top: 8, transform:'translateX(-50%)',
        width: 22, height: 22, borderRadius: 99, background:'#111',
      }}/>
      <div style={{ display:'flex', gap: 6, alignItems:'center' }}>
        <Icon name="signal_cellular_alt" size={14} fill={1} />
        <Icon name="wifi" size={14} fill={1} />
        <Icon name="battery_full" size={16} fill={1} />
      </div>
    </div>
  );
}
function GestureBar() {
  return (
    <div style={{ height: 22, background:'var(--md-surface)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
      <div style={{ width: 108, height: 4, borderRadius: 2, background:'var(--md-on-surface)', opacity:.5 }}/>
    </div>
  );
}

// ─── Phone shell ─────────────────────────────────────────────
function Phone({ children }) {
  return (
    <div style={{
      width: 412, height: 892, borderRadius: 48, position:'relative',
      background:'var(--md-surface)', overflow:'hidden',
      display:'flex', flexDirection:'column',
      boxShadow: '0 0 0 10px #1a1a1a, 0 0 0 11px #333, 0 36px 100px rgba(0,0,0,.35), 0 12px 36px rgba(0,0,0,.2)',
    }}>
      <PhoneStatusBar/>
      <div style={{ flex:1, minHeight:0, display:'flex', flexDirection:'column', position:'relative' }}>
        {children}
      </div>
      <GestureBar/>
    </div>
  );
}

// ─── Modal sheet (bottom sheet) ──────────────────────────────
function Sheet({ open, onClose, children, title, height='auto' }) {
  return (
    <div style={{
      position:'absolute', inset:0, pointerEvents: open?'auto':'none', zIndex: 20,
    }}>
      <div onClick={onClose} style={{
        position:'absolute', inset:0, background:'var(--md-scrim)',
        opacity: open ? 1 : 0, transition:'opacity .2s',
      }}/>
      <div style={{
        position:'absolute', left:0, right:0, bottom:0,
        background:'var(--md-surface-container-low)',
        borderTopLeftRadius: 28, borderTopRightRadius: 28,
        transform: open ? 'translateY(0)' : 'translateY(100%)',
        transition:'transform .25s cubic-bezier(.2,.7,.2,1)',
        maxHeight: '92%', height,
        display:'flex', flexDirection:'column',
        boxShadow:'0 -8px 28px rgba(0,0,0,.18)',
      }}>
        <div style={{ display:'flex', justifyContent:'center', padding:'14px 0 4px' }}>
          <div style={{ width: 32, height: 4, borderRadius:2, background:'var(--md-on-surface-variant)', opacity:.4 }}/>
        </div>
        {title && (
          <div style={{
            padding:'8px 24px 4px', fontSize: 22, color:'var(--md-on-surface)',
            fontFamily:"Roboto, system-ui, sans-serif",
          }}>{title}</div>
        )}
        <div style={{ flex:1, minHeight:0, overflow:'auto' }}>{children}</div>
      </div>
    </div>
  );
}

// ─── Form fields (M3 outlined) ───────────────────────────────
function TextField({ label, value, onChange, multiline=false, rows=4, leadingIcon, placeholder, supporting }) {
  const Tag = multiline ? 'textarea' : 'input';
  return (
    <label style={{ display:'block', position:'relative', margin:'12px 0' }}>
      {leadingIcon && (
        <Icon name={leadingIcon} size={20} style={{
          position:'absolute', left: 14, top: 18,
          color:'var(--md-on-surface-variant)', pointerEvents:'none', zIndex:1
        }}/>
      )}
      <Tag
        value={value} onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        rows={multiline?rows:undefined}
        style={{
          width:'100%', boxSizing:'border-box',
          padding: leadingIcon ? '24px 16px 8px 44px' : '24px 16px 8px',
          fontFamily:'inherit', fontSize: 16, color:'var(--md-on-surface)',
          background:'transparent', border:'1px solid var(--md-outline)', borderRadius: 4,
          resize: multiline?'vertical':'none', outline:'none',
          minHeight: multiline ? 24*rows : 56,
          lineHeight: 1.4,
        }}
      />
      <span style={{
        position:'absolute', top: value ? 6 : 18, left: leadingIcon ? 44 : 16,
        fontSize: value ? 12 : 16,
        color: value ? 'var(--md-primary)' : 'var(--md-on-surface-variant)',
        pointerEvents:'none', transition:'all .15s',
        background:'var(--md-surface-container-low)', padding: value ? '0 4px' : 0,
        transform: value ? 'translateX(-4px)' : 'none',
      }}>{label}</span>
      {supporting && (
        <div style={{ padding:'4px 16px 0', fontSize:12, color:'var(--md-on-surface-variant)' }}>{supporting}</div>
      )}
    </label>
  );
}

// ─── App root ────────────────────────────────────────────────
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "baseline",
  "mode": "system",
  "timelineStyle": "horizontal"
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [state, setState] = useState(() => loadState());
  // navigation stack: [{screen, params}]
  const [stack, setStack] = useState([{ screen: 'projects' }]);
  const [sheet, setSheet] = useState(null); // { kind, ...params }

  useEffect(() => { saveState(state); }, [state]);
  useEffect(() => { applyTheme(t.palette, t.mode); }, [t.palette, t.mode]);
  // re-apply on system mode change
  useEffect(() => {
    if (t.mode !== 'system') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const h = () => applyTheme(t.palette, t.mode);
    mq.addEventListener('change', h);
    return () => mq.removeEventListener('change', h);
  }, [t.palette, t.mode]);

  // navigation helpers
  const top = stack[stack.length - 1];
  const navigate = useCallback((screen, params={}) => {
    setStack(s => [...s, { screen, params }]);
  }, []);
  const back = useCallback(() => {
    setStack(s => s.length > 1 ? s.slice(0, -1) : s);
  }, []);
  const switchTab = useCallback((screen) => {
    // tabs reset stack to that root
    setStack([{ screen }]);
  }, []);

  // state mutators
  const mut = useMemo(() => ({
    addProject: (p) => setState(s => ({...s, projects: [{...p, id: uid(), createdAt: Date.now(), tasks: []}, ...s.projects]})),
    renameProject: (pid, name) => setState(s => ({...s, projects: s.projects.map(p => p.id===pid?{...p, name}:p)})),
    deleteProject: (pid) => setState(s => ({...s, projects: s.projects.filter(p => p.id !== pid)})),

    addTask: (pid, task) => setState(s => ({...s, projects: s.projects.map(p =>
      p.id===pid ? {...p, tasks: [{...task, id: uid(), createdAt: Date.now(), attachments: [], timeline: []}, ...p.tasks]} : p)})),
    updateTask: (pid, tid, patch) => setState(s => ({...s, projects: s.projects.map(p =>
      p.id===pid ? {...p, tasks: p.tasks.map(t => t.id===tid?{...t, ...patch}:t)} : p)})),
    deleteTask: (pid, tid) => setState(s => ({...s, projects: s.projects.map(p =>
      p.id===pid ? {...p, tasks: p.tasks.filter(t => t.id !== tid)} : p)})),

    addTimelineEntry: (pid, tid, entry) => setState(s => ({...s, projects: s.projects.map(p =>
      p.id===pid ? {...p, tasks: p.tasks.map(t => t.id===tid ? {
        ...t,
        timeline: [...t.timeline, {...entry, id: uid(), ts: Date.now()}],
        percent: entry.percent ?? t.percent,
        status: entry.status ?? t.status,
      } : t)} : p)})),
    deleteTimelineEntry: (pid, tid, eid) => setState(s => ({...s, projects: s.projects.map(p =>
      p.id===pid ? {...p, tasks: p.tasks.map(t => t.id===tid ? {
        ...t, timeline: t.timeline.filter(e => e.id !== eid)
      } : t)} : p)})),

    addAttachment: (pid, tid, att) => setState(s => ({...s, projects: s.projects.map(p =>
      p.id===pid ? {...p, tasks: p.tasks.map(t => t.id===tid ? {
        ...t, attachments: [...t.attachments, {...att, id: uid()}]
      } : t)} : p)})),
    deleteAttachment: (pid, tid, aid) => setState(s => ({...s, projects: s.projects.map(p =>
      p.id===pid ? {...p, tasks: p.tasks.map(t => t.id===tid ? {
        ...t, attachments: t.attachments.filter(a => a.id !== aid)
      } : t)} : p)})),

    reset: () => setState(resetState()),
  }), []);

  // current project/task lookups
  const projectFor = (id) => state.projects.find(p => p.id === id);
  const taskFor = (pid, tid) => projectFor(pid)?.tasks.find(t => t.id === tid);

  // bottom nav visibility — only base tabs
  const showNav = ['projects','timeline'].includes(top.screen);

  // dropdown menu (anchored top-right of the phone)
  const [menu, setMenu] = useState(null); // { items: [{label, icon, onClick, danger?}] }

  const ctx = {
    state, mut, navigate, back, switchTab, top, stack, sheet, setSheet,
    menu, setMenu,
    t, setTweak, projectFor, taskFor,
  };

  return (
    <>
      <div className="phone-stage">
        <Phone>
          <ScreenRouter ctx={ctx} />
          {showNav && <BottomNav current={top.screen} onNav={switchTab} />}
          <SheetHost ctx={ctx} />
          <MenuOverlay ctx={ctx} />
        </Phone>
      </div>
      <TweakUI t={t} setTweak={setTweak} onReset={mut.reset} />
    </>
  );
}

// ─── Tweaks panel ────────────────────────────────────────────
function TweakUI({ t, setTweak, onReset }) {
  return (
    <TweaksPanel>
      <TweakSection label="Theme color" />
      <TweakRadio
        label="Palette" value={t.palette}
        options={Object.keys(PALETTES).map(k => ({ value:k, label: PALETTES[k].label }))}
        onChange={v => setTweak('palette', v)}
      />
      <TweakSection label="Appearance" />
      <TweakRadio
        label="Mode" value={t.mode}
        options={[{value:'light',label:'Light'},{value:'dark',label:'Dark'},{value:'system',label:'System'}]}
        onChange={v => setTweak('mode', v)}
      />
      <TweakSection label="Timeline layout" />
      <TweakRadio
        label="Style" value={t.timelineStyle}
        options={[{value:'horizontal',label:'Horizontal'},{value:'vertical',label:'Vertical'},{value:'cards',label:'Cards'}]}
        onChange={v => setTweak('timelineStyle', v)}
      />
      <TweakSection label="Data" />
      <TweakButton label="Reset to demo data" onClick={onReset}>Reset</TweakButton>
    </TweaksPanel>
  );
}

// ─── Screen router (rendered components defined in screens.jsx + detail.jsx) ──
function ScreenRouter({ ctx }) {
  switch (ctx.top.screen) {
    case 'projects':    return <ProjectsScreen ctx={ctx} />;
    case 'task-list':   return <TaskListScreen ctx={ctx} />;
    case 'task-detail': return <TaskDetailScreen ctx={ctx} />;
    case 'timeline':    return <TimelineHistoryScreen ctx={ctx} />;
    case 'search':      return <SearchScreen ctx={ctx} />;
    case 'settings':    return <SettingsScreen ctx={ctx} />;
    default:            return null;
  }
}

// ─── Dropdown menu (M3) ────────────────────────────────────
function MenuOverlay({ ctx }) {
  const m = ctx.menu;
  if (!m) return null;
  return (
    <div style={{ position:'absolute', inset:0, zIndex: 30 }}
         onClick={() => ctx.setMenu(null)}>
      <div onClick={e => e.stopPropagation()} style={{
        position:'absolute', top: 56, right: 12, minWidth: 200,
        background:'var(--md-surface-container-high)',
        color:'var(--md-on-surface)',
        borderRadius: 8, padding: '8px 0',
        boxShadow:'0 8px 24px rgba(0,0,0,.22), 0 2px 6px rgba(0,0,0,.1)',
        animation:'menu-in .12s ease-out',
      }}>
        {m.items.map((it, i) => it.divider ? (
          <div key={i} style={{ height:1, background:'var(--md-outline-variant)', margin:'4px 0' }}/>
        ) : (
          <button key={i} onClick={() => { ctx.setMenu(null); it.onClick && it.onClick(); }} style={{
            width:'100%', display:'flex', alignItems:'center', gap: 12,
            padding:'10px 16px', background:'transparent', border:0, textAlign:'left',
            fontFamily:'inherit', fontSize: 14, cursor:'pointer',
            color: it.danger ? 'var(--md-error)' : 'var(--md-on-surface)',
          }}>
            {it.icon && <Icon name={it.icon} size={20} style={{color: it.danger ? 'var(--md-error)' : 'var(--md-on-surface-variant)'}}/>}
            <span style={{ flex:1 }}>{it.label}</span>
            {it.shortcut && <span style={{ fontSize: 12, color:'var(--md-on-surface-variant)' }}>{it.shortcut}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

function SheetHost({ ctx }) {
  const k = ctx.sheet?.kind;
  return (
    <>
      <Sheet open={k==='new-project'} onClose={() => ctx.setSheet(null)} title="New project">
        {k==='new-project' && <NewProjectSheet ctx={ctx}/>}
      </Sheet>
      <Sheet open={k==='new-task'} onClose={() => ctx.setSheet(null)} title="New task">
        {k==='new-task' && <NewTaskSheet ctx={ctx} projectId={ctx.sheet.projectId}/>}
      </Sheet>
      <Sheet open={k==='log-update'} onClose={() => ctx.setSheet(null)} title="Log an update">
        {k==='log-update' && <LogUpdateSheet ctx={ctx} projectId={ctx.sheet.projectId} taskId={ctx.sheet.taskId}/>}
      </Sheet>
      <Sheet open={k==='attach'} onClose={() => ctx.setSheet(null)} title="Add attachment">
        {k==='attach' && <AttachSheet ctx={ctx} projectId={ctx.sheet.projectId} taskId={ctx.sheet.taskId}/>}
      </Sheet>
    </>
  );
}

Object.assign(window, {
  uid, cls, STATUS_META, MOODS, moodOf, fmtDate, fmtDateTime, fmtRel,
  Icon, Btn, IconBtn, FAB, Chip, PercentBar, StatusPill, SectionH,
  TopBar, BottomNav, Phone, Sheet, TextField,
  App,
});
