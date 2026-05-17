// detail.jsx — TaskDetailScreen with 3 timeline layouts, attachments, notes, sheets.

// ─── Task detail screen ─────────────────────────────────────
function TaskDetailScreen({ ctx }) {
  const { back, setSheet, projectFor, taskFor, top, mut, t } = ctx;
  const project = projectFor(top.params.projectId);
  const task = taskFor(top.params.projectId, top.params.taskId);
  const [scrolled, setScrolled] = useState(false);
  const [editingTitle, setEditingTitle] = useState(false);

  if (!project || !task) return null;

  const updateTask = (patch) => mut.updateTask(project.id, task.id, patch);

  return (
    <>
      <TopBar
        title={project.emoji + ' ' + project.name} back={back} scrolled={scrolled}
        actions={<>
          <IconBtn name="edit" onClick={() => setEditingTitle(v => !v)} selected={editingTitle}/>
          <IconBtn name="more_vert" onClick={() => ctx.setMenu({ items: [
            { label:'Duplicate task', icon:'content_copy', onClick: () => {
                ctx.mut.addTask(project.id, {
                  title: task.title + ' (copy)', notes: task.notes, status: 'todo', percent: 0,
                });
              } },
            { divider:true },
            { label:'Delete task', icon:'delete', danger:true, onClick: () => {
                if (confirm(`Delete task "${task.title}"?`)) {
                  ctx.mut.deleteTask(project.id, task.id); back();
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
        {/* Title block */}
        <div style={{ padding: '4px 24px 16px' }}>
          {editingTitle ? (
            <textarea
              value={task.title}
              onChange={e => updateTask({ title: e.target.value })}
              onBlur={() => setEditingTitle(false)}
              autoFocus rows={2}
              style={{
                width:'100%', background:'var(--md-surface-container-low)',
                color:'var(--md-on-surface)', border:0, borderRadius: 12, padding: 12,
                fontSize: 26, fontWeight: 400, fontFamily:"Roboto, system-ui",
                resize:'none', outline:'none', letterSpacing:'-0.005em',
              }}/>
          ) : (
            <h1 style={{
              margin: 0, fontSize: 28, lineHeight: 1.2, fontWeight: 400,
              color:'var(--md-on-surface)', letterSpacing:'-0.005em',
              fontFamily:"Roboto, system-ui",
            }}>{task.title}</h1>
          )}
        </div>

        {/* Status & percent */}
        <div style={{ padding: '0 16px' }}>
          <div style={{
            background:'var(--md-surface-container-low)', borderRadius: 20, padding: 20,
          }}>
            <div style={{
              fontSize: 11, fontWeight:600, letterSpacing:'.1em', textTransform:'uppercase',
              color:'var(--md-on-surface-variant)', marginBottom: 12,
            }}>Status</div>
            <div style={{ display:'flex', gap: 8, flexWrap:'wrap', marginBottom: 20 }}>
              {Object.entries(STATUS_META).map(([k, m]) => (
                <Chip key={k} selected={task.status === k}
                  onClick={() => updateTask({
                    status: k,
                    percent: k === 'done' ? 100 : k === 'todo' ? 0 : task.percent,
                  })}
                >{m.label}</Chip>
              ))}
            </div>

            <div style={{
              fontSize: 11, fontWeight:600, letterSpacing:'.1em', textTransform:'uppercase',
              color:'var(--md-on-surface-variant)', marginBottom: 8,
              display:'flex', justifyContent:'space-between',
            }}>
              <span>Completion</span>
              <span style={{ fontVariantNumeric:'tabular-nums' }}>{task.percent}%</span>
            </div>
            <PercentSlider
              value={task.percent}
              onChange={(v) => updateTask({ percent: v, status: v === 100 ? 'done' : task.status === 'todo' && v > 0 ? 'doing' : task.status })}
            />
            <div style={{
              display:'flex', justifyContent:'space-between', marginTop: 8,
              fontSize: 11, color:'var(--md-on-surface-variant)',
            }}>
              <span>0</span><span>25</span><span>50</span><span>75</span><span>100</span>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <SectionH action={
          <Btn kind="text" icon="add"
               onClick={() => ctx.setSheet({kind:'log-update', projectId: project.id, taskId: task.id})}>
            Log update
          </Btn>
        }>
          Progress timeline · {task.timeline.length}
        </SectionH>
        <div style={{ padding: '0 16px' }}>
          {task.timeline.length === 0 ? (
            <div style={{
              background:'var(--md-surface-container-low)', borderRadius: 20,
              padding: 32, textAlign:'center', color:'var(--md-on-surface-variant)',
            }}>
              <Icon name="timeline" size={40} style={{opacity:.4}}/>
              <div style={{ fontSize: 14, marginTop: 8 }}>No updates yet</div>
              <div style={{ fontSize: 12, marginTop: 4, opacity:.7 }}>Tap "Log update" to record progress.</div>
            </div>
          ) : (
            <Timeline
              style={t.timelineStyle}
              entries={task.timeline}
              onDelete={(eid) => ctx.mut.deleteTimelineEntry(project.id, task.id, eid)}
            />
          )}
        </div>

        {/* Attachments */}
        <SectionH action={
          <Btn kind="text" icon="add"
               onClick={() => ctx.setSheet({kind:'attach', projectId: project.id, taskId: task.id})}>
            Add
          </Btn>
        }>
          Attachments · {task.attachments.length}
        </SectionH>
        <div style={{ padding: '0 16px' }}>
          {task.attachments.length === 0 ? (
            <div style={{
              padding: '12px 0', fontSize: 13, color:'var(--md-on-surface-variant)',
            }}>No files attached. Add images, PDFs, audio memos, or links.</div>
          ) : (
            <Attachments items={task.attachments}
                         onDelete={(aid) => ctx.mut.deleteAttachment(project.id, task.id, aid)}/>
          )}
        </div>

        {/* Notes */}
        <SectionH>Notes</SectionH>
        <div style={{ padding: '0 16px 120px' }}>
          <NotesEditor value={task.notes || ''} onChange={(notes) => updateTask({notes})}/>
        </div>
      </div>
      <FAB icon="add_chart" label="Log update" extended
           onClick={() => ctx.setSheet({kind:'log-update', projectId: project.id, taskId: task.id})}/>
    </>
  );
}

// ─── Percent slider (M3 styled) ──────────────────────────────
function PercentSlider({ value, onChange }) {
  const ref = useRef(null);
  const onPointer = (clientX) => {
    const r = ref.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
    onChange(Math.round(x * 100));
  };
  const drag = useRef(false);
  return (
    <div ref={ref}
      onMouseDown={e => { drag.current = true; onPointer(e.clientX); }}
      onMouseMove={e => { if (drag.current) onPointer(e.clientX); }}
      onMouseUp={() => { drag.current = false; }}
      onMouseLeave={() => { drag.current = false; }}
      onTouchStart={e => onPointer(e.touches[0].clientX)}
      onTouchMove={e => onPointer(e.touches[0].clientX)}
      style={{
        position:'relative', height: 40, cursor:'pointer', userSelect:'none',
        display:'flex', alignItems:'center',
      }}>
      <div style={{
        position:'absolute', left: 0, right: 0, top: 18,
        height: 4, borderRadius: 2, background:'var(--md-surface-container-highest)',
      }}/>
      <div style={{
        position:'absolute', left: 0, top: 18,
        height: 4, borderRadius: 2,
        width: `calc(${value}% - 8px)`,
        background:'var(--md-primary)',
      }}/>
      <div style={{
        position:'absolute', left: `calc(${value}% - 2px)`, top: 14,
        width: 4, height: 12, borderRadius: 2, background:'var(--md-primary)',
      }}/>
      {/* knob */}
      <div style={{
        position:'absolute', left: `calc(${value}% - 11px)`, top: 9,
        width: 22, height: 22, borderRadius: 99, background:'var(--md-primary)',
        boxShadow:'0 0 0 6px color-mix(in srgb, var(--md-primary) 18%, transparent)',
      }}/>
    </div>
  );
}

// ─── Timeline (3 layouts) ────────────────────────────────────
function Timeline({ style, entries, onDelete }) {
  if (style === 'horizontal') return <TimelineHorizontal entries={entries} onDelete={onDelete}/>;
  if (style === 'cards')      return <TimelineCards entries={entries} onDelete={onDelete}/>;
  return <TimelineVertical entries={entries} onDelete={onDelete}/>;
}

function statusColor(status) {
  return {
    todo:'var(--md-outline)',
    doing:'var(--md-primary)',
    blocked:'var(--md-error)',
    done:'var(--md-tertiary)',
  }[status] || 'var(--md-primary)';
}

// Horizontal: dots on a line at the top, cards stack below (current selection by tap).
function TimelineHorizontal({ entries, onDelete }) {
  const sorted = [...entries].sort((a,b) => a.ts - b.ts);
  const [sel, setSel] = useState(sorted.length - 1);
  const e = sorted[sel];

  // distribute along x by chronological order (not ts-proportional, to keep it readable)
  const n = sorted.length;
  const xs = sorted.map((_, i) => n === 1 ? 0.5 : i / (n - 1));

  return (
    <div style={{
      background:'var(--md-surface-container-low)', borderRadius: 20, padding: 20,
    }}>
      {/* axis */}
      <div style={{ position:'relative', height: 92, margin:'4px 8px 0' }}>
        {/* progress line under all dots */}
        <div style={{
          position:'absolute', left: 0, right: 0, top: 14, height: 2,
          background:'var(--md-outline-variant)',
        }}/>
        {/* progress fill 0..sel */}
        {n > 1 && (
          <div style={{
            position:'absolute', left: 0, top: 14, height: 2,
            width: `${xs[sel] * 100}%`,
            background:'var(--md-primary)',
          }}/>
        )}
        {/* dots */}
        {sorted.map((en, i) => {
          const active = i === sel;
          const c = statusColor(en.status);
          return (
            <button key={en.id} onClick={() => setSel(i)} style={{
              position:'absolute', left: `${xs[i] * 100}%`, top: 0,
              transform:'translateX(-50%)', background:'transparent', border:0,
              padding: 0, cursor:'pointer', display:'flex', flexDirection:'column', alignItems:'center', gap: 6,
              fontFamily:'inherit',
            }}>
              <div style={{
                width: active ? 18 : 12, height: active ? 18 : 12, borderRadius: 99,
                background: c, marginTop: active ? 6 : 9,
                boxShadow: active ? `0 0 0 6px color-mix(in srgb, ${c} 22%, transparent)` : 'none',
                transition: 'all .15s',
              }}/>
              <div style={{
                fontSize: 10, color: active ? 'var(--md-on-surface)' : 'var(--md-on-surface-variant)',
                fontWeight: active ? 600 : 400, whiteSpace:'nowrap', fontVariantNumeric:'tabular-nums',
              }}>{new Date(en.ts).toLocaleDateString('en-US', {month:'short', day:'numeric'})}</div>
              <div style={{
                fontSize: 11, color: active ? 'var(--md-on-surface)' : 'var(--md-on-surface-variant)',
                fontWeight: active ? 600 : 500, fontVariantNumeric:'tabular-nums',
              }}>{en.percent}%</div>
            </button>
          );
        })}
      </div>

      {/* selected entry card */}
      <div style={{
        marginTop: 12, background:'var(--md-surface-container-high)', borderRadius: 16, padding: 14,
      }}>
        <TimelineEntryBody e={e} onDelete={onDelete}/>
      </div>
    </div>
  );
}

function TimelineVertical({ entries, onDelete }) {
  const sorted = [...entries].sort((a,b) => b.ts - a.ts);
  return (
    <div style={{
      background:'var(--md-surface-container-low)', borderRadius: 20, padding: '8px 20px 12px',
    }}>
      <div style={{ position:'relative', paddingLeft: 24 }}>
        <div style={{
          position:'absolute', left: 11, top: 18, bottom: 18, width: 2,
          background:'var(--md-outline-variant)',
        }}/>
        {sorted.map((e, i) => (
          <div key={e.id} style={{ padding:'12px 0', position:'relative' }}>
            <div style={{
              position:'absolute', left:-19, top: 18,
              width: 14, height: 14, borderRadius: 99,
              background:'var(--md-surface-container-low)',
              boxShadow:`inset 0 0 0 3px ${statusColor(e.status)}`,
            }}/>
            <TimelineEntryBody e={e} onDelete={onDelete}/>
          </div>
        ))}
      </div>
    </div>
  );
}

function TimelineCards({ entries, onDelete }) {
  const sorted = [...entries].sort((a,b) => b.ts - a.ts);
  return (
    <div style={{ display:'flex', flexDirection:'column', gap: 10 }}>
      {sorted.map(e => (
        <div key={e.id} style={{
          background:'var(--md-surface-container-low)', borderRadius: 16, padding: 14,
          borderLeft: `4px solid ${statusColor(e.status)}`,
        }}>
          <TimelineEntryBody e={e} onDelete={onDelete}/>
        </div>
      ))}
    </div>
  );
}

function TimelineEntryBody({ e, onDelete }) {
  const m = moodOf(e.mood);
  return (
    <>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <div style={{ display:'flex', alignItems:'center', gap: 10 }}>
          <StatusPill status={e.status} dense/>
          <span style={{
            display:'inline-flex', alignItems:'center', gap: 4,
            fontSize: 12, color:'var(--md-on-surface-variant)',
          }}>
            <Icon name={m.glyph} size={14}/> {m.label}
          </span>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap: 4 }}>
          <span style={{
            fontSize: 12, color:'var(--md-on-surface-variant)', fontVariantNumeric:'tabular-nums',
          }}>{fmtRel(e.ts)}</span>
          {onDelete && (
            <button onClick={() => onDelete(e.id)} style={{
              background:'transparent', border:0, padding: 4, marginLeft:2, cursor:'pointer',
              color:'var(--md-on-surface-variant)', display:'inline-flex',
            }}>
              <Icon name="close" size={16}/>
            </button>
          )}
        </div>
      </div>
      {e.note && (
        <div style={{
          marginTop: 8, fontSize: 14, color:'var(--md-on-surface)', lineHeight: 1.5,
        }}>{e.note}</div>
      )}
      {e.image && <ImagePlaceholder seed={e.id} small/>}
      <div style={{
        marginTop: 8, display:'flex', alignItems:'center', gap: 10,
      }}>
        <div style={{ flex:1 }}>
          <PercentBar value={e.percent} height={6} color={statusColor(e.status)}/>
        </div>
        <span style={{
          fontSize: 12, color:'var(--md-on-surface-variant)', fontVariantNumeric:'tabular-nums', minWidth: 32, textAlign:'right',
        }}>{e.percent}%</span>
      </div>
    </>
  );
}

// ─── Attachments ─────────────────────────────────────────────
function Attachments({ items, onDelete }) {
  const images = items.filter(a => a.kind === 'image');
  const others = items.filter(a => a.kind !== 'image');

  return (
    <div>
      {images.length > 0 && (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap: 6, marginBottom: 12 }}>
          {images.map(a => (
            <div key={a.id} style={{ position:'relative', aspectRatio:'1' }}>
              <ImagePlaceholder seed={a.id} label={a.name}/>
              <button onClick={() => onDelete(a.id)} style={{
                position:'absolute', top: 6, right: 6,
                width: 24, height: 24, borderRadius: 99,
                background:'rgba(0,0,0,.55)', color:'#fff', border: 0, cursor:'pointer',
                display:'flex', alignItems:'center', justifyContent:'center',
              }}>
                <Icon name="close" size={14}/>
              </button>
            </div>
          ))}
        </div>
      )}
      <div style={{ display:'flex', flexDirection:'column', gap: 6 }}>
        {others.map(a => <AttachmentRow key={a.id} att={a} onDelete={() => onDelete(a.id)}/>)}
      </div>
    </div>
  );
}

function AttachmentRow({ att, onDelete }) {
  const meta = {
    pdf:   { icon:'picture_as_pdf', tone:'var(--md-error)' },
    file:  { icon:'description',    tone:'var(--md-on-surface-variant)' },
    audio: { icon:'graphic_eq',     tone:'var(--md-primary)' },
    link:  { icon:'link',           tone:'var(--md-tertiary)' },
  }[att.kind] || { icon:'description', tone:'var(--md-on-surface-variant)' };

  return (
    <div style={{
      display:'flex', alignItems:'center', gap: 12,
      background:'var(--md-surface-container-low)', borderRadius: 12, padding: '10px 14px',
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: 10, flexShrink: 0,
        background:'var(--md-surface-container-high)',
        display:'flex', alignItems:'center', justifyContent:'center',
        color: meta.tone,
      }}>
        <Icon name={meta.icon} size={20}/>
      </div>
      <div style={{ flex:1, minWidth: 0 }}>
        <div style={{
          fontSize: 14, color:'var(--md-on-surface)',
          whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis',
        }}>{att.name}</div>
        <div style={{ fontSize: 12, color:'var(--md-on-surface-variant)' }}>
          {att.kind.toUpperCase()}{att.size ? ` · ${att.size}` : ''}{att.url ? ` · ${att.url.replace(/^https?:\/\//,'')}` : ''}
        </div>
      </div>
      {att.kind === 'audio' && (
        <IconBtn name="play_arrow" fill={1} tone="primary"/>
      )}
      <IconBtn name="close" onClick={onDelete}/>
    </div>
  );
}

// striped placeholder used for image attachments / images in timeline
function ImagePlaceholder({ seed='', label, small=false }) {
  // pick a hue from seed
  const hue = Math.abs([...seed].reduce((a,c) => (a*31 + c.charCodeAt(0))|0, 7)) % 360;
  return (
    <div style={{
      width:'100%', aspectRatio: small ? '16/7' : '1',
      borderRadius: 8, overflow:'hidden', position:'relative', marginTop: small ? 8 : 0,
      background: `repeating-linear-gradient(45deg,
        oklch(0.86 0.04 ${hue}) 0 8px,
        oklch(0.92 0.02 ${hue}) 8px 16px)`,
      display:'flex', alignItems:'flex-end', justifyContent:'center',
      color:'oklch(0.3 0.06 ' + hue + ')',
      fontFamily:'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 10,
      padding: 6,
    }}>
      {label && (
        <span style={{
          background:'rgba(255,255,255,.85)', padding:'2px 6px', borderRadius: 4,
          whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis', maxWidth:'95%',
        }}>{label}</span>
      )}
    </div>
  );
}

// ─── Notes editor ────────────────────────────────────────────
function NotesEditor({ value, onChange }) {
  const [editing, setEditing] = useState(false);
  if (!editing && !value) {
    return (
      <button onClick={() => setEditing(true)} style={{
        width:'100%', textAlign:'left', background:'var(--md-surface-container-low)',
        border:0, borderRadius: 16, padding: 16, cursor:'pointer', fontFamily:'inherit',
        color:'var(--md-on-surface-variant)', fontSize: 14,
        display:'flex', alignItems:'center', gap: 10,
      }}>
        <Icon name="edit_note" size={20}/>Add notes…
      </button>
    );
  }
  if (editing) {
    return (
      <textarea
        autoFocus value={value} rows={6}
        onChange={e => onChange(e.target.value)}
        onBlur={() => setEditing(false)}
        style={{
          width:'100%', boxSizing:'border-box',
          background:'var(--md-surface-container-low)', color:'var(--md-on-surface)',
          border: 0, borderRadius: 16, padding: 16, fontSize: 14, lineHeight: 1.5,
          fontFamily:'inherit', resize:'vertical', outline:'none', minHeight: 140,
        }}/>
    );
  }
  return (
    <div onClick={() => setEditing(true)} style={{
      background:'var(--md-surface-container-low)', borderRadius: 16, padding: 16,
      fontSize: 14, lineHeight: 1.5, color:'var(--md-on-surface)', whiteSpace:'pre-wrap',
      cursor:'text',
    }}>{value}</div>
  );
}

// ─── Log-update sheet ────────────────────────────────────────
function LogUpdateSheet({ ctx, projectId, taskId }) {
  const task = ctx.taskFor(projectId, taskId);
  const [percent, setPercent] = useState(task?.percent ?? 0);
  const [status, setStatus] = useState(task?.status ?? 'doing');
  const [mood, setMood] = useState('focused');
  const [note, setNote] = useState('');
  const [withImage, setWithImage] = useState(false);

  return (
    <div style={{ padding:'8px 24px 32px' }}>
      <div style={{ fontSize: 11, fontWeight:600, letterSpacing:'.1em', textTransform:'uppercase',
        color:'var(--md-on-surface-variant)', marginTop: 8, marginBottom: 8 }}>Status</div>
      <div style={{ display:'flex', gap: 8, flexWrap:'wrap' }}>
        {Object.entries(STATUS_META).map(([k, m]) => (
          <Chip key={k} selected={status===k} onClick={() => setStatus(k)}>{m.label}</Chip>
        ))}
      </div>

      <div style={{ fontSize: 11, fontWeight:600, letterSpacing:'.1em', textTransform:'uppercase',
        color:'var(--md-on-surface-variant)', marginTop: 20, marginBottom: 8,
        display:'flex', justifyContent:'space-between' }}>
        <span>Completion</span>
        <span style={{ fontVariantNumeric:'tabular-nums' }}>{percent}%</span>
      </div>
      <PercentSlider value={percent} onChange={setPercent}/>

      <div style={{ fontSize: 11, fontWeight:600, letterSpacing:'.1em', textTransform:'uppercase',
        color:'var(--md-on-surface-variant)', marginTop: 20, marginBottom: 8 }}>How does it feel?</div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap: 8 }}>
        {MOODS.map(m => (
          <button key={m.id} onClick={() => setMood(m.id)} style={{
            background: mood === m.id ? 'var(--md-secondary-container)' : 'var(--md-surface-container-high)',
            color: mood === m.id ? 'var(--md-on-secondary-container)' : 'var(--md-on-surface-variant)',
            border: 0, borderRadius: 12, padding: '10px 8px', fontFamily:'inherit', cursor:'pointer',
            display:'flex', flexDirection:'column', alignItems:'center', gap: 4, fontSize: 12,
          }}>
            <Icon name={m.glyph} size={20} fill={mood===m.id?1:0}/>
            {m.label}
          </button>
        ))}
      </div>

      <TextField label="What happened?" value={note} onChange={setNote} multiline rows={3}/>

      <button onClick={() => setWithImage(v => !v)} style={{
        background: withImage ? 'var(--md-secondary-container)' : 'transparent',
        color: withImage ? 'var(--md-on-secondary-container)' : 'var(--md-on-surface-variant)',
        border:0, borderRadius: 12, padding: '10px 14px', cursor:'pointer',
        display:'inline-flex', alignItems:'center', gap: 8, fontFamily:'inherit', fontSize: 14,
        boxShadow:'inset 0 0 0 1px var(--md-outline-variant)',
      }}>
        <Icon name={withImage ? 'check' : 'add_a_photo'} size={18}/>
        {withImage ? 'Photo attached' : 'Attach photo'}
      </button>

      <div style={{ display:'flex', gap: 8, justifyContent:'flex-end', marginTop: 24 }}>
        <Btn kind="text" onClick={() => ctx.setSheet(null)}>Cancel</Btn>
        <Btn kind="filled" onClick={() => {
          ctx.mut.addTimelineEntry(projectId, taskId, {
            percent, status, mood, note: note.trim(), image: withImage,
          });
          ctx.setSheet(null);
        }}>Log update</Btn>
      </div>
    </div>
  );
}

// ─── Attach sheet ────────────────────────────────────────────
function AttachSheet({ ctx, projectId, taskId }) {
  const kinds = [
    { id:'image', label:'Photo or screenshot', glyph:'image', sample:'photo.jpg', size:'1.8 MB' },
    { id:'pdf',   label:'PDF',                  glyph:'picture_as_pdf', sample:'document.pdf', size:'420 KB' },
    { id:'file',  label:'Other file',           glyph:'description', sample:'spreadsheet.csv', size:'14 KB' },
    { id:'audio', label:'Voice memo',           glyph:'mic', sample:'memo.m4a', size:'1:24' },
    { id:'link',  label:'Web link',             glyph:'link', sample:'reference.local', size:null },
  ];

  return (
    <div style={{ padding:'8px 12px 24px' }}>
      <div style={{ padding: '4px 12px 12px', fontSize: 13, color:'var(--md-on-surface-variant)' }}>
        Add a reference to this task. Files stay on this device.
      </div>
      <div style={{ display:'flex', flexDirection:'column' }}>
        {kinds.map(k => (
          <button key={k.id} onClick={() => {
            ctx.mut.addAttachment(projectId, taskId, {
              kind: k.id, name: k.sample, size: k.size,
              url: k.id === 'link' ? 'https://' + k.sample : undefined,
            });
            ctx.setSheet(null);
          }} style={{
            display:'flex', alignItems:'center', gap: 16,
            padding: '14px 16px', background:'transparent', border: 0, cursor:'pointer',
            fontFamily:'inherit', textAlign:'left',
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background:'var(--md-secondary-container)',
              color:'var(--md-on-secondary-container)',
              display:'flex', alignItems:'center', justifyContent:'center',
            }}>
              <Icon name={k.glyph} size={22} fill={1}/>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, color:'var(--md-on-surface)' }}>{k.label}</div>
              <div style={{ fontSize: 12, color:'var(--md-on-surface-variant)' }}>
                Adds a sample {k.id} for demo
              </div>
            </div>
            <Icon name="chevron_right" size={20} style={{color:'var(--md-on-surface-variant)'}}/>
          </button>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, {
  TaskDetailScreen,
  LogUpdateSheet, AttachSheet,
});
