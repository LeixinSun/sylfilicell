// screens.jsx — Projects list, Task list, Timeline history, Search, Settings + sheets.

// ─── Projects screen ────────────────────────────────────────
function ProjectsScreen({ ctx }) {
  const { state, navigate, setSheet } = ctx;
  const [scrolled, setScrolled] = useState(false);

  const ordered = state.projects;

  return (
    <>
      <TopBar
        title="Projects" large scrolled={scrolled}
        actions={<>
          <IconBtn name="search" onClick={() => ctx.navigate('search')} />
          <IconBtn name="more_vert" onClick={() => ctx.setMenu({ items: [
            { label:'Settings', icon:'settings', onClick: () => ctx.navigate('settings') },
            { divider:true },
            { label:'Reset demo data', icon:'restart_alt', onClick: () => { if (confirm('Reset all data?')) ctx.mut.reset(); } },
          ]})}/>
        </>}
      />
      <div onScroll={e => setScrolled(e.target.scrollTop > 4)} style={{
        flex:1, overflow:'auto', background:'var(--md-surface)',
      }}>
        {/* Today summary card */}
        <SummaryCard ctx={ctx}/>

        <SectionH>All projects · {ordered.length}</SectionH>

        <div style={{ padding: '4px 16px 120px', display:'flex', flexDirection:'column', gap:12 }}>
          {ordered.map(p => <ProjectCard key={p.id} project={p} onClick={() => navigate('task-list', {projectId: p.id})}/>)}
          {ordered.length === 0 && <EmptyState
            glyph="folder_open" title="No projects yet"
            body="Create one to start grouping your tasks."
          />}
        </div>
      </div>
      <FAB icon="add" label="New project" extended
           onClick={() => setSheet({ kind:'new-project' })}/>
    </>
  );
}

function SummaryCard({ ctx }) {
  const { state } = ctx;
  const allTasks = state.projects.flatMap(p => p.tasks.map(t => ({...t, project: p})));
  const doing = allTasks.filter(t => t.status === 'doing').length;
  const blocked = allTasks.filter(t => t.status === 'blocked').length;
  const overdue = allTasks.filter(t => t.due && t.due < Date.now() && t.status !== 'done').length;
  const avgPct = allTasks.length === 0 ? 0 : Math.round(allTasks.reduce((s,t) => s + (t.percent||0), 0) / allTasks.length);

  return (
    <div style={{ padding: '0 16px' }}>
      <div style={{
        background:'var(--md-primary-container)', color:'var(--md-on-primary-container)',
        borderRadius: 28, padding: 20, display:'flex', flexDirection:'column', gap: 16,
      }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <div>
            <div style={{ fontSize: 13, opacity:.8 }}>Today</div>
            <div style={{ fontSize: 24, fontWeight:500, marginTop: 2, letterSpacing:'-0.01em' }}>
              {doing} in progress · {blocked} blocked
            </div>
          </div>
          <Icon name="rocket_launch" size={32} fill={1} style={{opacity:.5}}/>
        </div>
        <div>
          <div style={{ display:'flex', justifyContent:'space-between', marginBottom: 8, fontSize: 12, opacity:.8 }}>
            <span>Overall progress</span><span>{avgPct}%</span>
          </div>
          <PercentBar value={avgPct} color="var(--md-primary)"
            track="color-mix(in srgb, var(--md-on-primary-container) 14%, transparent)" />
        </div>
        {overdue > 0 && (
          <div style={{
            fontSize: 12, display:'inline-flex', alignItems:'center', gap:6,
            color:'var(--md-on-error-container)', background:'var(--md-error-container)',
            padding: '6px 10px', borderRadius: 99, alignSelf:'flex-start',
          }}>
            <Icon name="error" size={14} fill={1}/>
            {overdue} overdue
          </div>
        )}
      </div>
    </div>
  );
}

function ProjectCard({ project, onClick }) {
  const total = project.tasks.length;
  const done = project.tasks.filter(t => t.status === 'done').length;
  const pct = total === 0 ? 0 : Math.round(project.tasks.reduce((s,t) => s + (t.percent||0), 0) / total);
  const toneColor = ({
    primary:    'var(--md-primary)',
    secondary:  'var(--md-secondary)',
    tertiary:   'var(--md-tertiary)',
  })[project.tone || 'primary'];

  return (
    <button onClick={onClick} style={{
      background:'var(--md-surface-container-low)', color:'var(--md-on-surface)',
      borderRadius: 20, border: 0, padding: 16, textAlign:'left', cursor:'pointer',
      fontFamily:'inherit', display:'flex', gap: 16, alignItems:'stretch',
    }}>
      <div style={{
        width: 52, height: 52, borderRadius: 16, flexShrink: 0,
        background:'var(--md-secondary-container)', color:'var(--md-on-secondary-container)',
        display:'flex', alignItems:'center', justifyContent:'center', fontSize: 26,
      }}>{project.emoji || '📁'}</div>
      <div style={{ flex:1, minWidth:0, display:'flex', flexDirection:'column', gap: 8 }}>
        <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', gap:8 }}>
          <div style={{
            fontSize: 17, fontWeight: 500, color:'var(--md-on-surface)',
            whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis',
          }}>{project.name}</div>
          <Icon name="chevron_right" size={20} style={{color:'var(--md-on-surface-variant)'}}/>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:8, fontSize: 13, color:'var(--md-on-surface-variant)' }}>
          <span>{total} task{total===1?'':'s'}</span>
          {done > 0 && <><span style={{opacity:.5}}>·</span><span>{done} done</span></>}
          {project.tasks.some(t => t.status === 'blocked') && (
            <><span style={{opacity:.5}}>·</span><span style={{color:'var(--md-error)'}}>blocked</span></>
          )}
        </div>
        <div style={{ marginTop: 2 }}>
          <PercentBar value={pct} color={toneColor}/>
        </div>
      </div>
    </button>
  );
}

function EmptyState({ glyph, title, body, action }) {
  return (
    <div style={{
      padding:'48px 24px', textAlign:'center', color:'var(--md-on-surface-variant)',
      display:'flex', flexDirection:'column', alignItems:'center', gap:12,
    }}>
      <Icon name={glyph} size={56} style={{ opacity:.5 }}/>
      <div style={{ fontSize: 16, fontWeight: 500, color:'var(--md-on-surface)' }}>{title}</div>
      {body && <div style={{ fontSize: 14, maxWidth: 260 }}>{body}</div>}
      {action}
    </div>
  );
}

// ─── Task list screen ───────────────────────────────────────
function TaskListScreen({ ctx }) {
  const { back, navigate, setSheet, projectFor, top } = ctx;
  const project = projectFor(top.params.projectId);
  const [filter, setFilter] = useState('all');
  const [scrolled, setScrolled] = useState(false);

  if (!project) return null;
  const tasks = filter === 'all' ? project.tasks : project.tasks.filter(t => t.status === filter);
  const counts = {
    all: project.tasks.length,
    todo: project.tasks.filter(t => t.status === 'todo').length,
    doing: project.tasks.filter(t => t.status === 'doing').length,
    blocked: project.tasks.filter(t => t.status === 'blocked').length,
    done: project.tasks.filter(t => t.status === 'done').length,
  };

  return (
    <>
      <TopBar
        title={project.name} back={back} scrolled={scrolled}
        actions={<>
          <IconBtn name="search" onClick={() => ctx.navigate('search')} />
          <IconBtn name="more_vert" onClick={() => ctx.setMenu({ items: [
            { label:'Rename project', icon:'edit', onClick: () => {
                const n = prompt('Project name', project.name);
                if (n && n.trim()) ctx.mut.renameProject(project.id, n.trim());
              } },
            { divider:true },
            { label:'Delete project', icon:'delete', danger:true, onClick: () => {
                if (confirm(`Delete project "${project.name}" and all its tasks?`)) {
                  ctx.mut.deleteProject(project.id); back();
                }
              } },
            { divider:true },
            { label:'Settings', icon:'settings', onClick: () => ctx.navigate('settings') },
          ]})}/>
        </>}
      />
      <div onScroll={e => setScrolled(e.target.scrollTop > 4)} style={{
        flex:1, overflow:'auto', background:'var(--md-surface)',
      }}>
        {/* project subtitle */}
        <div style={{ padding:'4px 24px 16px', display:'flex', alignItems:'center', gap:12 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 14,
            background:'var(--md-secondary-container)', color:'var(--md-on-secondary-container)',
            display:'flex', alignItems:'center', justifyContent:'center', fontSize: 22,
          }}>{project.emoji || '📁'}</div>
          <div style={{ flex:1 }}>
            <div style={{ fontSize: 13, color:'var(--md-on-surface-variant)' }}>
              Started {fmtDate(project.createdAt)}
            </div>
            <div style={{ fontSize: 13, color:'var(--md-on-surface-variant)', marginTop: 2 }}>
              {counts.doing} active · {counts.done} done
            </div>
          </div>
        </div>

        {/* Filter chips */}
        <div style={{
          display:'flex', gap: 8, overflowX:'auto', padding:'0 16px 16px',
          scrollbarWidth:'none',
        }}>
          {[
            ['all','All',counts.all],
            ['todo','Todo',counts.todo],
            ['doing','Doing',counts.doing],
            ['blocked','Blocked',counts.blocked],
            ['done','Done',counts.done],
          ].map(([id, label, n]) => (
            <Chip key={id} selected={filter===id} onClick={() => setFilter(id)}>
              {label} {n > 0 && <span style={{opacity:.7}}>{n}</span>}
            </Chip>
          ))}
        </div>

        {/* Task list */}
        <div style={{ padding:'0 16px 120px', display:'flex', flexDirection:'column', gap: 10 }}>
          {tasks.map(t => (
            <TaskCard key={t.id} task={t} project={project}
              onClick={() => navigate('task-detail', {projectId: project.id, taskId: t.id})}
              onToggle={() => {
                const next = t.status === 'done' ? 'doing' : 'done';
                ctx.mut.updateTask(project.id, t.id, {
                  status: next,
                  percent: next === 'done' ? 100 : t.percent,
                });
              }}
            />
          ))}
          {tasks.length === 0 && (
            <EmptyState
              glyph={filter==='all'?'task_alt':'filter_alt_off'}
              title={filter==='all'?'No tasks here yet':'Nothing in this filter'}
              body={filter==='all'?'Tap + to add your first task.':null}
            />
          )}
        </div>
      </div>
      <FAB icon="add" onClick={() => setSheet({ kind:'new-task', projectId: project.id })}/>
    </>
  );
}

function TaskCard({ task, project, onClick, onToggle }) {
  const overdue = task.due && task.due < Date.now() && task.status !== 'done';
  const lastUpdate = task.timeline[task.timeline.length - 1];

  return (
    <div style={{
      background:'var(--md-surface-container-low)', color:'var(--md-on-surface)',
      borderRadius: 16, padding: '14px 16px', display:'flex', gap: 12, alignItems:'flex-start',
    }}>
      <button onClick={e => {e.stopPropagation(); onToggle();}} style={{
        background:'transparent', border:0, padding: 0, marginTop: 2, cursor:'pointer',
        color: task.status === 'done' ? 'var(--md-primary)' : 'var(--md-on-surface-variant)',
        flexShrink: 0,
      }}>
        <Icon
          name={task.status === 'done' ? 'check_circle' : 'radio_button_unchecked'}
          size={24} fill={task.status === 'done' ? 1 : 0}
        />
      </button>
      <button onClick={onClick} style={{
        flex:1, minWidth:0, textAlign:'left', background:'transparent', border:0, padding: 0,
        fontFamily:'inherit', cursor:'pointer', display:'flex', flexDirection:'column', gap: 8,
      }}>
        <div style={{
          fontSize: 16, fontWeight: 500, color:'var(--md-on-surface)',
          textDecoration: task.status === 'done' ? 'line-through' : 'none',
          opacity: task.status === 'done' ? 0.65 : 1,
          whiteSpace:'normal', wordBreak:'break-word',
        }}>{task.title}</div>

        <div style={{ display:'flex', alignItems:'center', gap: 8, flexWrap:'wrap' }}>
          <StatusPill status={task.status} dense/>
          {task.attachments.length > 0 && (
            <span style={{ display:'inline-flex', alignItems:'center', gap:4, fontSize:12, color:'var(--md-on-surface-variant)' }}>
              <Icon name="attach_file" size={14}/>{task.attachments.length}
            </span>
          )}
          {task.timeline.length > 0 && (
            <span style={{ display:'inline-flex', alignItems:'center', gap:4, fontSize:12, color:'var(--md-on-surface-variant)' }}>
              <Icon name="timeline" size={14}/>{task.timeline.length}
            </span>
          )}
          {task.due && (
            <span style={{
              fontSize: 12, color: overdue ? 'var(--md-error)' : 'var(--md-on-surface-variant)',
              display:'inline-flex', alignItems:'center', gap:4,
            }}>
              <Icon name="event" size={14}/>{fmtRel(task.due)}
            </span>
          )}
        </div>

        {task.status !== 'done' && task.percent > 0 && (
          <div style={{ marginTop: 2, display:'flex', alignItems:'center', gap: 10 }}>
            <div style={{ flex:1 }}><PercentBar value={task.percent} height={6}/></div>
            <span style={{ fontSize: 12, color:'var(--md-on-surface-variant)', fontVariantNumeric:'tabular-nums' }}>
              {task.percent}%
            </span>
          </div>
        )}

        {lastUpdate && lastUpdate.note && (
          <div style={{
            fontSize: 13, color:'var(--md-on-surface-variant)', lineHeight: 1.4,
            display:'-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient:'vertical', overflow:'hidden',
          }}>
            <Icon name={moodOf(lastUpdate.mood).glyph} size={14} style={{verticalAlign:'-2px', marginRight:4, opacity:.7}}/>
            {lastUpdate.note}
          </div>
        )}
      </button>
    </div>
  );
}

// ─── Timeline history (cross-project) ────────────────────────
function TimelineHistoryScreen({ ctx }) {
  const { state, navigate } = ctx;
  const [scope, setScope] = useState('all'); // all | week | today
  const [scrolled, setScrolled] = useState(false);

  const allEntries = state.projects.flatMap(p =>
    p.tasks.flatMap(t => t.timeline.map(e => ({ ...e, project: p, task: t })))
  ).sort((a,b) => b.ts - a.ts);

  const day = 86400000;
  const cutoff = scope === 'today' ? Date.now() - day :
                 scope === 'week' ? Date.now() - 7*day :
                 0;
  const filtered = allEntries.filter(e => e.ts >= cutoff);

  // group by day
  const groups = {};
  filtered.forEach(e => {
    const d = new Date(e.ts); d.setHours(0,0,0,0);
    const key = d.getTime();
    (groups[key] = groups[key] || []).push(e);
  });
  const orderedKeys = Object.keys(groups).map(Number).sort((a,b) => b-a);

  return (
    <>
      <TopBar title="Timeline" large scrolled={scrolled}
        actions={<>
          <IconBtn name="search" onClick={() => ctx.navigate('search')} />
          <IconBtn name="more_vert" onClick={() => ctx.setMenu({ items: [
            { label:'Settings', icon:'settings', onClick: () => ctx.navigate('settings') },
          ]})}/>
        </>}/>
      <div onScroll={e => setScrolled(e.target.scrollTop > 4)} style={{
        flex:1, overflow:'auto', background:'var(--md-surface)',
      }}>
        <div style={{ display:'flex', gap: 8, padding: '4px 16px 8px', overflowX:'auto' }}>
          <Chip selected={scope==='today'} onClick={() => setScope('today')}>Today</Chip>
          <Chip selected={scope==='week'}  onClick={() => setScope('week')}>This week</Chip>
          <Chip selected={scope==='all'}   onClick={() => setScope('all')}>All time</Chip>
        </div>

        {orderedKeys.length === 0 && <EmptyState
          glyph="history_toggle_off" title="Nothing logged yet"
          body="Open a task and log an update to see it here."/>}

        <div style={{ padding: '8px 16px 120px' }}>
          {orderedKeys.map(k => {
            const d = new Date(k);
            const label = d.toDateString() === new Date().toDateString() ? 'Today' :
                          d.toDateString() === new Date(Date.now()-day).toDateString() ? 'Yesterday' :
                          d.toLocaleDateString('en-US', {weekday:'long', month:'short', day:'numeric'});
            return (
              <div key={k} style={{ marginBottom: 24 }}>
                <div style={{
                  fontSize: 11, fontWeight:600, letterSpacing:'.1em', textTransform:'uppercase',
                  color:'var(--md-on-surface-variant)', padding:'8px 8px 12px',
                }}>{label}</div>
                <div style={{ position:'relative', paddingLeft: 24 }}>
                  <div style={{
                    position:'absolute', left: 11, top: 6, bottom: 6, width: 2,
                    background:'var(--md-outline-variant)',
                  }}/>
                  {groups[k].map(e => (
                    <button key={e.id} onClick={() => navigate('task-detail',
                      {projectId: e.project.id, taskId: e.task.id})} style={{
                      display:'flex', gap: 16, alignItems:'flex-start',
                      background:'transparent', border:0, padding:'4px 0 16px 0', textAlign:'left',
                      fontFamily:'inherit', cursor:'pointer', width:'100%', position:'relative',
                    }}>
                      <div style={{
                        position:'absolute', left:-19, top: 6,
                        width: 14, height: 14, borderRadius: 99,
                        background:'var(--md-surface)',
                        boxShadow:'inset 0 0 0 3px var(--md-primary)',
                      }}/>
                      <div style={{ flex:1, minWidth: 0 }}>
                        <div style={{ display:'flex', alignItems:'center', gap:6, fontSize:12, color:'var(--md-on-surface-variant)' }}>
                          <span>{new Date(e.ts).toLocaleTimeString('en-US',{hour:'numeric', minute:'2-digit'})}</span>
                          <span style={{opacity:.4}}>·</span>
                          <span>{e.project.name}</span>
                        </div>
                        <div style={{
                          fontSize: 15, color:'var(--md-on-surface)', marginTop: 2, fontWeight: 500,
                        }}>{e.task.title}</div>
                        {e.note && (
                          <div style={{
                            fontSize: 14, color:'var(--md-on-surface-variant)', marginTop: 4, lineHeight: 1.45,
                          }}>{e.note}</div>
                        )}
                        <div style={{ display:'flex', alignItems:'center', gap:8, marginTop:8 }}>
                          <StatusPill status={e.status} dense/>
                          <span style={{
                            fontSize:12, fontVariantNumeric:'tabular-nums', color:'var(--md-on-surface-variant)',
                          }}>{e.percent}%</span>
                          {e.mood && (
                            <span style={{
                              display:'inline-flex', alignItems:'center', gap:4, fontSize:12, color:'var(--md-on-surface-variant)',
                            }}>
                              <Icon name={moodOf(e.mood).glyph} size={14}/>{moodOf(e.mood).label}
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

// ─── Search screen ──────────────────────────────────────────
function SearchScreen({ ctx }) {
  const { state, navigate } = ctx;
  const [q, setQ] = useState('');
  const norm = q.trim().toLowerCase();
  const matches = norm ? state.projects.flatMap(p =>
    p.tasks
      .filter(t => t.title.toLowerCase().includes(norm) || (t.notes||'').toLowerCase().includes(norm))
      .map(t => ({ project: p, task: t }))
  ) : [];

  return (
    <>
      <div style={{ background:'var(--md-surface)', padding: '8px 16px 12px' }}>
        <div style={{
          height: 56, borderRadius: 28, background:'var(--md-surface-container-high)',
          display:'flex', alignItems:'center', padding: '0 8px 0 16px',
        }}>
          <IconBtn name="arrow_back" onClick={() => ctx.back()}/>
          <input
            autoFocus value={q} onChange={e => setQ(e.target.value)}
            placeholder="Search tasks & notes"
            style={{
              flex:1, border:0, background:'transparent', outline:'none',
              fontFamily:'inherit', fontSize:16, color:'var(--md-on-surface)', marginLeft: 8,
            }}/>
          {q && <IconBtn name="close" onClick={() => setQ('')}/>}
        </div>
      </div>
      <div style={{ flex:1, overflow:'auto', background:'var(--md-surface)' }}>
        {!norm && (
          <div style={{ padding: '16px 24px', color:'var(--md-on-surface-variant)' }}>
            <div style={{ fontSize: 13, marginBottom: 8 }}>Search across all projects, tasks, notes, and timeline updates.</div>
          </div>
        )}
        {norm && matches.length === 0 && (
          <EmptyState glyph="search_off" title={`No matches for "${q}"`}/>
        )}
        {matches.length > 0 && (
          <div style={{ padding: '8px 16px 120px', display:'flex', flexDirection:'column', gap: 8 }}>
            {matches.map(({project, task}) => (
              <button key={task.id} onClick={() => navigate('task-detail', {projectId: project.id, taskId: task.id})} style={{
                background:'var(--md-surface-container-low)', color:'var(--md-on-surface)',
                borderRadius: 16, border: 0, padding: 14, textAlign:'left', cursor:'pointer',
                fontFamily:'inherit',
              }}>
                <div style={{ fontSize: 11, color:'var(--md-on-surface-variant)', letterSpacing:'.08em', textTransform:'uppercase' }}>
                  {project.emoji} {project.name}
                </div>
                <div style={{ fontSize: 16, color:'var(--md-on-surface)', marginTop: 4, fontWeight: 500 }}>
                  {task.title}
                </div>
                <div style={{ display:'flex', alignItems:'center', gap:8, marginTop:8 }}>
                  <StatusPill status={task.status} dense/>
                  <span style={{ fontSize:12, color:'var(--md-on-surface-variant)' }}>{task.percent}%</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

// ─── Settings screen ────────────────────────────────────────
function SettingsScreen({ ctx }) {
  const { t, setTweak, mut, back } = ctx;

  return (
    <>
      <TopBar title="Settings" back={back}/>
      <div style={{ flex:1, overflow:'auto', background:'var(--md-surface)' }}>
        <SectionH>Appearance</SectionH>
        <SettingRow label="Theme" value={
          {light:'Light', dark:'Dark', system:'Follow system'}[t.mode]
        } onClick={() => {
          const order = ['light','dark','system'];
          setTweak('mode', order[(order.indexOf(t.mode)+1) % 3]);
        }} icon="brightness_6"/>

        <SectionH>Theme color</SectionH>
        <div style={{ padding:'4px 24px 12px', display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap: 12 }}>
          {Object.entries(PALETTES).map(([k, p]) => (
            <button key={k} onClick={() => setTweak('palette', k)} style={{
              background:'transparent', border:0, padding:0, cursor:'pointer',
              display:'flex', flexDirection:'column', alignItems:'center', gap:8, fontFamily:'inherit',
            }}>
              <div style={{
                width: 56, height: 56, borderRadius: 14, background: p.seed,
                boxShadow: t.palette === k ? '0 0 0 3px var(--md-surface), 0 0 0 5px var(--md-primary)' : 'inset 0 0 0 1px var(--md-outline-variant)',
                display:'flex', alignItems:'center', justifyContent:'center', color:'#fff',
              }}>
                {t.palette === k && <Icon name="check" size={24} fill={1}/>}
              </div>
              <span style={{ fontSize: 12, color:'var(--md-on-surface-variant)' }}>{p.label}</span>
            </button>
          ))}
        </div>

        <SectionH>Timeline layout</SectionH>
        <div style={{ padding:'4px 16px 12px', display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap: 10 }}>
          {[
            {id:'horizontal', label:'Horizontal', glyph:'view_week'},
            {id:'vertical',   label:'Vertical',   glyph:'view_list'},
            {id:'cards',      label:'Cards',      glyph:'view_agenda'},
          ].map(o => (
            <button key={o.id} onClick={() => setTweak('timelineStyle', o.id)} style={{
              background: t.timelineStyle === o.id ? 'var(--md-secondary-container)' : 'var(--md-surface-container-low)',
              color: t.timelineStyle === o.id ? 'var(--md-on-secondary-container)' : 'var(--md-on-surface)',
              border: 0, borderRadius: 14, padding: '14px 8px',
              display:'flex', flexDirection:'column', alignItems:'center', gap:6,
              fontFamily:'inherit', cursor:'pointer',
            }}>
              <Icon name={o.glyph} size={24} fill={t.timelineStyle===o.id?1:0}/>
              <span style={{ fontSize: 12 }}>{o.label}</span>
            </button>
          ))}
        </div>

        <SectionH>Data</SectionH>
        <SettingRow label="Storage" value="On this device · localStorage" icon="storage"/>
        <SettingRow label="Reset to demo data" icon="restart_alt" onClick={() => {
          if (confirm('Reset all data to demo content?')) mut.reset();
        }}/>

        <SectionH>About</SectionH>
        <SettingRow label="Version" value="0.1.0 · sylfilicell" icon="info"/>

        <div style={{ height: 120 }}/>
      </div>
    </>
  );
}

function SettingRow({ label, value, icon, onClick }) {
  return (
    <button onClick={onClick} disabled={!onClick} style={{
      width:'100%', background:'transparent', border:0, padding:'12px 24px',
      display:'flex', alignItems:'center', gap: 16, textAlign:'left',
      fontFamily:'inherit', cursor: onClick?'pointer':'default',
    }}>
      <div style={{
        width: 40, height: 40, borderRadius: 12, background:'var(--md-surface-container-high)',
        display:'flex', alignItems:'center', justifyContent:'center', color:'var(--md-on-surface-variant)',
      }}>
        <Icon name={icon} size={20}/>
      </div>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontSize:15, color:'var(--md-on-surface)' }}>{label}</div>
        {value && <div style={{ fontSize:13, color:'var(--md-on-surface-variant)', marginTop:2 }}>{value}</div>}
      </div>
      {onClick && <Icon name="chevron_right" size={20} style={{color:'var(--md-on-surface-variant)'}}/>}
    </button>
  );
}

// ─── New project sheet ──────────────────────────────────────
function NewProjectSheet({ ctx }) {
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('📁');
  const [tone, setTone] = useState('primary');
  const emojis = ['📁','🪴','📚','📦','💡','🎨','🛠️','✈️','🏡','🎸','🧪','💼'];

  return (
    <div style={{ padding:'16px 24px 24px' }}>
      <div style={{ display:'flex', gap: 8, flexWrap:'wrap', marginBottom: 8 }}>
        {emojis.map(e => (
          <button key={e} onClick={() => setEmoji(e)} style={{
            width: 44, height: 44, borderRadius: 12, fontSize: 22,
            background: emoji === e ? 'var(--md-secondary-container)' : 'var(--md-surface-container-high)',
            border: 0, cursor:'pointer',
          }}>{e}</button>
        ))}
      </div>
      <TextField label="Project name" value={name} onChange={setName} placeholder="e.g. Apartment move"/>
      <div style={{ marginTop: 8, fontSize: 12, color:'var(--md-on-surface-variant)', letterSpacing:'.08em', textTransform:'uppercase' }}>
        Accent
      </div>
      <div style={{ display:'flex', gap: 8, marginTop: 8 }}>
        {[['primary','Primary'],['secondary','Secondary'],['tertiary','Tertiary']].map(([k, l]) => (
          <Chip key={k} selected={tone===k} onClick={() => setTone(k)}>{l}</Chip>
        ))}
      </div>
      <div style={{ display:'flex', gap: 8, justifyContent:'flex-end', marginTop: 24 }}>
        <Btn kind="text" onClick={() => ctx.setSheet(null)}>Cancel</Btn>
        <Btn kind="filled" disabled={!name.trim()} onClick={() => {
          ctx.mut.addProject({ name: name.trim(), emoji, tone });
          ctx.setSheet(null);
        }}>Create</Btn>
      </div>
    </div>
  );
}

// ─── New task sheet ─────────────────────────────────────────
function NewTaskSheet({ ctx, projectId }) {
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState('todo');

  return (
    <div style={{ padding:'16px 24px 24px' }}>
      <TextField label="Title" value={title} onChange={setTitle} placeholder="What needs to happen?"/>
      <TextField label="Notes (optional)" value={notes} onChange={setNotes} multiline rows={3}/>
      <div style={{ marginTop: 8, fontSize: 12, color:'var(--md-on-surface-variant)', letterSpacing:'.08em', textTransform:'uppercase' }}>
        Starting status
      </div>
      <div style={{ display:'flex', gap: 8, marginTop: 8, flexWrap:'wrap' }}>
        {Object.entries(STATUS_META).map(([k, m]) => (
          <Chip key={k} selected={status===k} onClick={() => setStatus(k)}>{m.label}</Chip>
        ))}
      </div>
      <div style={{ display:'flex', gap: 8, justifyContent:'flex-end', marginTop: 24 }}>
        <Btn kind="text" onClick={() => ctx.setSheet(null)}>Cancel</Btn>
        <Btn kind="filled" disabled={!title.trim()} onClick={() => {
          ctx.mut.addTask(projectId, {
            title: title.trim(), notes, status,
            percent: status === 'done' ? 100 : 0,
          });
          ctx.setSheet(null);
        }}>Create</Btn>
      </div>
    </div>
  );
}

Object.assign(window, {
  ProjectsScreen, TaskListScreen, TimelineHistoryScreen, SearchScreen, SettingsScreen,
  NewProjectSheet, NewTaskSheet, EmptyState,
});
