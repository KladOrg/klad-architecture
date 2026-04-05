'use client'
import { useRef, useState, useEffect } from 'react'

const P   = '#8b5cf6'
const P2  = '#6d28d9'
const B   = '#3b82f6'
const G   = '#10b981'
const R   = '#ef4444'
const O   = '#f59e0b'
const DIM = '#1e1e35'
const CARD = '#0d0d1f'

function useInView() {
  const ref = useRef<HTMLDivElement>(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true) }, { threshold: 0.1 })
    ob.observe(el); return () => ob.disconnect()
  }, [])
  return { ref, vis }
}

function Label({ children, color = P }: { children: React.ReactNode; color?: string }) {
  return <div style={{ display:'inline-flex', alignItems:'center', gap:6, background:`${color}18`, border:`1px solid ${color}40`, borderRadius:20, padding:'4px 14px', fontSize:12, fontWeight:600, color, letterSpacing:1, textTransform:'uppercase', marginBottom:16 }}>{children}</div>
}

function Card({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return <div style={{ background:CARD, border:`1px solid ${DIM}`, borderRadius:16, padding:'1.5rem', ...style }}>{children}</div>
}

/* ── Pure CSS Problem diagram — no state, no layout shift ── */
function ProblemDiagram() {
  return (
    <div style={{ padding:'1rem 0', overflowX:'auto' }}>
      <div style={{ display:'flex', alignItems:'center', gap:'0.75rem', minWidth:380, justifyContent:'center' }}>

        {/* User */}
        <div style={{ textAlign:'center', width:64, flexShrink:0 }}>
          <div style={{ fontSize:32 }}>👤</div>
          <div style={{ fontSize:11, color:'#555', marginTop:4 }}>David</div>
          <div style={{ marginTop:8, background:'#12121e', border:`1px solid ${DIM}`, borderRadius:6, padding:'4px 8px', fontSize:10, color:'#aaa', animation:'msgPulse 3s ease-in-out infinite' }}>
            Hey, status?
          </div>
        </div>

        {/* Arrow → queue, animated dot */}
        <div style={{ position:'relative', height:2, width:44, background:`${R}50`, flexShrink:0 }}>
          <div style={{ position:'absolute', top:-3, left:0, width:8, height:8, borderRadius:'50%', background:R, animation:'dotMove 2s ease-in-out infinite', willChange:'transform' }} />
          <div style={{ position:'absolute', right:-5, top:-3, borderTop:'3px solid transparent', borderBottom:'3px solid transparent', borderLeft:`6px solid ${R}50` }} />
        </div>

        {/* Queue blocked */}
        <div style={{ textAlign:'center', flexShrink:0 }}>
          <div style={{ border:`1.5px solid ${R}70`, borderRadius:8, padding:'7px 12px', background:`${R}10`, fontSize:10, fontWeight:700, color:R, whiteSpace:'nowrap' }}>
            🔴 BLOCKED
          </div>
          <div style={{ fontSize:9, color:R, marginTop:4, animation:'blink 2s ease-in-out infinite' }}>~10 min wait</div>
        </div>

        {/* Arrow → container */}
        <div style={{ position:'relative', height:2, width:44, background:'#2a2a40', flexShrink:0 }}>
          <div style={{ position:'absolute', right:-5, top:-3, borderTop:'3px solid transparent', borderBottom:'3px solid transparent', borderLeft:'6px solid #2a2a40' }} />
        </div>

        {/* Container — busy */}
        <div style={{ border:`1.5px solid ${O}60`, borderRadius:10, padding:'0.75rem 1rem', background:`${O}08`, flexShrink:0 }}>
          <div style={{ position:'relative', overflow:'hidden', height:2, background:`${O}30`, borderRadius:1, marginBottom:8 }}>
            <div style={{ position:'absolute', top:0, left:0, width:'40%', height:'100%', background:O, animation:'scanBar 2.5s ease-in-out infinite', willChange:'transform' }} />
          </div>
          <div style={{ fontSize:18 }}>📦</div>
          <div style={{ fontSize:12, fontWeight:700, color:O, marginTop:2 }}>Klåd&apos;s Container</div>
          <div style={{ fontSize:10, color:'#666', marginTop:2 }}>🔨 Building app...</div>
        </div>
      </div>
    </div>
  )
}

/* ── Coordinator + Workers diagram ── */
function SolutionDiagram() {
  return (
    <div style={{ padding:'1rem 0', overflowX:'auto' }}>
      <div style={{ display:'flex', alignItems:'flex-start', gap:'0.75rem', minWidth:480, justifyContent:'center' }}>

        {/* User */}
        <div style={{ textAlign:'center', width:60, flexShrink:0, paddingTop:32 }}>
          <div style={{ fontSize:28 }}>👤</div>
          <div style={{ fontSize:11, color:'#555', marginTop:4 }}>David</div>
          <div style={{ marginTop:8, background:'#12121e', border:`1px solid ${DIM}`, borderRadius:6, padding:'4px 8px', fontSize:10, color:'#aaa' }}>Hey, status?</div>
          <div style={{ marginTop:6, background:'#12121e', border:`1px solid ${DIM}`, borderRadius:6, padding:'4px 8px', fontSize:10, color:'#aaa' }}>Build the app</div>
        </div>

        {/* Arrow → Coordinator */}
        <div style={{ position:'relative', height:2, width:36, background:`${G}60`, flexShrink:0, marginTop:48 }}>
          <div style={{ position:'absolute', top:-3, left:0, width:8, height:8, borderRadius:'50%', background:G, boxShadow:`0 0 6px ${G}`, animation:'dotMove 1.2s ease-in-out infinite', willChange:'transform' }} />
          <div style={{ position:'absolute', right:-5, top:-3, borderTop:'3px solid transparent', borderBottom:'3px solid transparent', borderLeft:`6px solid ${G}60` }} />
        </div>

        {/* Coordinator */}
        <div style={{ border:`1.5px solid ${G}70`, borderRadius:12, padding:'0.75rem', background:`${G}07`, flexShrink:0, minWidth:120 }}>
          <div style={{ fontSize:9, color:G, textTransform:'uppercase', letterSpacing:1, marginBottom:6, fontWeight:700 }}>🎛️ Coordinator</div>
          <div style={{ fontSize:10, color:'#888', marginBottom:4 }}>Always-on · classifies</div>
          <div style={{ fontSize:10, color:'#888', marginBottom:4 }}>routes · collects</div>
          <div style={{ fontSize:10, color:G, fontWeight:700 }}>single writer ✓</div>
        </div>

        {/* Arrow → Workers */}
        <div style={{ position:'relative', height:2, width:36, background:`${O}60`, flexShrink:0, marginTop:48 }}>
          <div style={{ position:'absolute', top:-3, left:0, width:8, height:8, borderRadius:'50%', background:O, animation:'dotMove 2s ease-in-out infinite 0.3s', willChange:'transform' }} />
          <div style={{ position:'absolute', right:-5, top:-3, borderTop:'3px solid transparent', borderBottom:'3px solid transparent', borderLeft:`6px solid ${O}60` }} />
        </div>

        {/* Workers stack */}
        <div style={{ display:'flex', flexDirection:'column', gap:6, flexShrink:0 }}>
          {[
            { label:'Worker A', task:'🔨 Build app', c:O },
            { label:'Worker B', task:'🚀 Deploy', c:B },
            { label:'Worker C', task:'🔍 Research', c:P },
          ].map((w, i) => (
            <div key={w.label} style={{ border:`1px solid ${w.c}50`, borderRadius:8, padding:'0.4rem 0.7rem', background:`${w.c}08` }}>
              <div style={{ position:'relative', overflow:'hidden', height:2, background:`${w.c}30`, borderRadius:1, marginBottom:4 }}>
                <div style={{ position:'absolute', top:0, left:0, width:'50%', height:'100%', background:w.c, animation:`scanBar ${2 + i * 0.4}s ease-in-out infinite`, willChange:'transform' }} />
              </div>
              <div style={{ fontSize:10, fontWeight:700, color:w.c }}>{w.label}</div>
              <div style={{ fontSize:9, color:'#555', marginTop:1 }}>{w.task}</div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

function MultiTenantDiagram() {
  return (
    <div style={{ border:`1px solid #2a2a45`, borderRadius:16, padding:'1.5rem', background:'#080815' }}>
      <div style={{ fontSize:11, color:'#555', textTransform:'uppercase', letterSpacing:1, marginBottom:'1.25rem' }}>🖥️ Host Mac — two isolated stacks</div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(210px, 1fr))', gap:'1rem' }}>
        {[
          { name:"David's Klåd",     bot:'@klad_bot',    db:'/nanoclaw/store/…db',    port:'3000 · 10254', color:P },
          { name:"Coworker's Klåd",  bot:'@cw_klad_bot', db:'/nanoclaw-cw/store/…db', port:'3001 · 10255', color:B },
        ].map(inst => (
          <div key={inst.name} style={{ border:`1.5px solid ${inst.color}40`, borderRadius:12, padding:'1rem', background:`${inst.color}06` }}>
            <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:'0.75rem' }}>
              <span style={{ fontSize:16 }}>🤖</span>
              <span style={{ fontWeight:700, color:inst.color, fontSize:12 }}>{inst.name}</span>
            </div>
            {[['Bot', inst.bot], ['DB', inst.db], ['Port', inst.port]].map(([k,v]) => (
              <div key={k} style={{ display:'flex', gap:8, fontSize:11, marginBottom:4 }}>
                <span style={{ color:'#555', minWidth:34 }}>{k}</span>
                <span style={{ color:'#888', fontFamily:"'JetBrains Mono', monospace", fontSize:10 }}>{v}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ borderTop:`1px solid #1e1e30`, marginTop:'1rem', paddingTop:'1rem', display:'flex', gap:8, flexWrap:'wrap', alignItems:'center' }}>
        <span style={{ fontSize:11, color:'#555' }}>Shared (read-only):</span>
        {['Docker Engine','Container Image','skills/','knowledge/','config/models.yml'].map(t => (
          <span key={t} style={{ background:'#12121e', border:'1px solid #2a2a40', borderRadius:4, padding:'2px 8px', fontSize:10, color:'#555', fontFamily:"'JetBrains Mono', monospace" }}>{t}</span>
        ))}
      </div>
    </div>
  )
}

function SecurityLayers() {
  const layers = [
    { icon:'🔑', t:'Separate credentials', d:"Each instance has its own bot token and API key. No sharing.", c:P },
    { icon:'💾', t:'Isolated databases',   d:'Two separate SQLite files on different paths. No cross-reads.', c:B },
    { icon:'📁', t:'Separate file mounts', d:'Each container only sees its own /workspace/group folder.', c:G },
    { icon:'📦', t:'Container sandboxing', d:'Every agent run is a fresh Docker container with --rm.', c:O },
    { icon:'🔒', t:'Read-only source',     d:'Project source is mounted read-only. No code modification.', c:'#e879f9' },
    { icon:'🚧', t:'Mount allowlist',      d:'Extra mounts validated against an external host-side allowlist.', c:R },
  ]
  return (
    <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(260px, 1fr))', gap:'1rem' }}>
      {layers.map(l => (
        <Card key={l.t} style={{ display:'flex', gap:'0.75rem', padding:'1rem' }}>
          <div style={{ fontSize:22, flexShrink:0 }}>{l.icon}</div>
          <div>
            <div style={{ fontWeight:700, fontSize:13, color:l.c, marginBottom:4 }}>{l.t}</div>
            <div style={{ fontSize:12, color:'#666', lineHeight:1.5 }}>{l.d}</div>
          </div>
        </Card>
      ))}
    </div>
  )
}

function SetupSteps() {
  const steps = [
    { n:'01', t:'Clone the project',          code:'cp -r ~/nanoclaw ~/nanoclaw-coworker', c:P },
    { n:'02', t:'Register a new Telegram bot', code:'Message @BotFather → /newbot', c:B },
    { n:'03', t:'Fill in .env',               code:'TELEGRAM_BOT_TOKEN=…\nASSISTANT_NAME=Klåd', c:G },
    { n:'04', t:'Start the instance',         code:'docker compose -f docker-compose.coworker.yml up -d', c:O },
  ]
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
      {steps.map((s,i) => (
        <div key={i} style={{ display:'flex', gap:'1rem', alignItems:'flex-start' }}>
          <div style={{ width:36, height:36, borderRadius:8, background:`${s.c}20`, border:`1px solid ${s.c}40`, display:'flex', alignItems:'center', justifyContent:'center', fontWeight:800, fontSize:11, color:s.c, flexShrink:0, fontFamily:"'JetBrains Mono', monospace" }}>{s.n}</div>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ fontWeight:600, fontSize:14, marginBottom:6 }}>{s.t}</div>
            <div style={{ background:'#08080f', border:`1px solid ${DIM}`, borderRadius:8, padding:'0.5rem 0.75rem', fontFamily:"'JetBrains Mono', monospace", fontSize:11, color:'#888', whiteSpace:'pre', overflowX:'auto' }}>{s.code}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

function Nav() {
  return (
    <nav style={{ position:'fixed', top:0, left:0, right:0, zIndex:100, background:'rgba(5,5,16,0.92)', backdropFilter:'blur(12px)', borderBottom:'1px solid #1a1a30' }}>
      <div style={{ maxWidth:1100, margin:'0 auto', display:'flex', alignItems:'center', justifyContent:'space-between', height:52, padding:'0 1.5rem' }}>
        <div style={{ fontWeight:800, fontSize:16, background:`linear-gradient(135deg, ${P}, ${B})`, WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', flexShrink:0 }}>Klåd Architecture</div>
        <div className="nav-links" style={{ display:'flex', gap:'1.25rem' }}>
          {[['Problem','#problem'],['Always On','#alwayson'],['Multi-Tenant','#multitenant'],['Security','#security'],['Setup','#setup']].map(([l,h]) => (
            <a key={h} href={h} style={{ fontSize:12, color:'#666', textDecoration:'none' }}
              onMouseEnter={e=>(e.currentTarget.style.color='#ccc')}
              onMouseLeave={e=>(e.currentTarget.style.color='#666')}>{l}</a>
          ))}
        </div>
      </div>
    </nav>
  )
}

function Sec({ id, children, tinted }: { id?: string; children: React.ReactNode; tinted?: boolean }) {
  const { ref, vis } = useInView()
  return (
    <div id={id} style={{ background: tinted ? 'linear-gradient(180deg,transparent,#080812 25%,#080812 75%,transparent)' : undefined }}>
      <div ref={ref} style={{ maxWidth:1100, margin:'0 auto', padding:'5rem 1.5rem', opacity: vis ? 1 : 0, transform: vis ? 'none' : 'translateY(16px)', transition:'opacity 0.6s ease, transform 0.6s ease', willChange:'opacity, transform' }}>
        {children}
      </div>
    </div>
  )
}

export default function Page() {
  return (
    <>
      <style>{`
        @keyframes dotMove  { 0%{transform:translateX(0);opacity:0} 15%{opacity:1} 85%{opacity:1} 100%{transform:translateX(36px);opacity:0} }
        @keyframes scanBar  { 0%{transform:translateX(-100%)} 100%{transform:translateX(250%)} }
        @keyframes msgPulse { 0%,100%{opacity:0.6} 50%{opacity:1} }
        @keyframes blink    { 0%,100%{opacity:1} 50%{opacity:0.35} }
        @keyframes orb1     { 0%,100%{transform:translate(0,0)} 50%{transform:translate(40px,-25px)} }
        @keyframes orb2     { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-30px,35px)} }
        @keyframes heroIn   { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        h2.st { font-size:clamp(1.8rem,4vw,2.8rem); font-weight:800; line-height:1.15; margin:0 0 0.75rem; }
        p.ss  { font-size:1rem; color:#666; line-height:1.7; max-width:580px; margin-bottom:2rem; }
        @media(max-width:600px){ .nav-links{display:none!important} p.ss{margin-bottom:1.25rem} }
      `}</style>

      <Nav />

      {/* Hero */}
      <div style={{ position:'relative', minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden', paddingTop:52 }}>
        <div style={{ position:'absolute', inset:0, pointerEvents:'none', overflow:'hidden' }}>
          <div style={{ position:'absolute', top:'20%', left:'10%', width:320, height:320, borderRadius:'50%', background:`radial-gradient(circle,${P}25 0%,transparent 70%)`, animation:'orb1 14s ease-in-out infinite', filter:'blur(50px)', willChange:'transform' }} />
          <div style={{ position:'absolute', bottom:'15%', right:'8%', width:380, height:380, borderRadius:'50%', background:`radial-gradient(circle,${B}18 0%,transparent 70%)`, animation:'orb2 18s ease-in-out infinite', filter:'blur(60px)', willChange:'transform' }} />
        </div>

        <div style={{ textAlign:'center', padding:'2rem 1.5rem', animation:'heroIn 0.9s ease both', position:'relative', maxWidth:680, width:'100%' }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:6, background:`${P}15`, border:`1px solid ${P}40`, borderRadius:20, padding:'5px 16px', fontSize:11, fontWeight:600, color:P, letterSpacing:1, textTransform:'uppercase', marginBottom:24 }}>⚡ Architecture Overview</div>
          <h1 style={{ fontSize:'clamp(2.2rem,6vw,4.5rem)', fontWeight:900, lineHeight:1.08, margin:'0 0 1.25rem', letterSpacing:-2 }}>
            <span style={{ background:'linear-gradient(135deg,#fff 0%,#aaa 100%)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>Always on.</span><br />
            <span style={{ background:`linear-gradient(135deg,${P} 0%,${B} 100%)`, WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>Always secure.</span>
          </h1>
          <p style={{ fontSize:'clamp(0.95rem,2vw,1.1rem)', color:'#666', maxWidth:500, margin:'0 auto 2rem', lineHeight:1.7 }}>
            How Klåd stays responsive while working, scales to multiple users, and keeps every tenant completely isolated.
          </p>
          <div style={{ display:'flex', gap:'0.75rem', justifyContent:'center', flexWrap:'wrap' }}>
            <a href="#problem" style={{ background:`linear-gradient(135deg,${P},${P2})`, color:'#fff', padding:'0.7rem 1.75rem', borderRadius:10, fontWeight:700, fontSize:14, textDecoration:'none', boxShadow:`0 0 24px ${P}38` }}>See how it works →</a>
            <a href="#setup"   style={{ background:'transparent', color:'#888', padding:'0.7rem 1.75rem', borderRadius:10, fontWeight:600, fontSize:14, textDecoration:'none', border:'1px solid #2a2a45' }}>Setup guide</a>
          </div>
          <div style={{ display:'flex', gap:'0.75rem', justifyContent:'center', flexWrap:'wrap', marginTop:'2.5rem' }}>
            {[[G,'⚡','Instant responses','even mid-build'],[P,'🔒','Full isolation','per tenant'],[B,'♾️','Unlimited scale','add any user']].map(([c,icon,t,s]) => (
              <div key={String(t)} style={{ background:CARD, border:`1px solid ${DIM}`, borderRadius:12, padding:'0.875rem 1.25rem', textAlign:'center', minWidth:110 }}>
                <div style={{ fontSize:22, marginBottom:4 }}>{icon}</div>
                <div style={{ fontWeight:700, fontSize:13, color:c as string }}>{t}</div>
                <div style={{ fontSize:10, color:'#555', marginTop:2 }}>{s}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Problem */}
      <Sec id="problem">
        <Label color={R}>The Problem</Label>
        <h2 className="st">One container = one bottleneck</h2>
        <p className="ss">When Klåd is building or deploying, the group queue blocks. New messages wait up to 15 minutes. You can&apos;t get a status update or change direction mid-task.</p>
        <Card>
          <ProblemDiagram />
          <div style={{ borderTop:`1px solid ${DIM}`, marginTop:'1rem', paddingTop:'1rem', display:'flex', gap:'1.5rem', flexWrap:'wrap' }}>
            <div style={{ display:'flex', alignItems:'center', gap:6 }}><div style={{ width:7, height:7, borderRadius:'50%', background:R, flexShrink:0 }} /><span style={{ fontSize:12, color:'#666' }}>Messages blocked up to 10–15 minutes</span></div>
            <div style={{ display:'flex', alignItems:'center', gap:6 }}><div style={{ width:7, height:7, borderRadius:'50%', background:O, flexShrink:0 }} /><span style={{ fontSize:12, color:'#666' }}>Build continues uninterruptibly</span></div>
          </div>
        </Card>
      </Sec>

      {/* Solution */}
      <Sec id="alwayson" tinted>
        <Label color={G}>Always Responsive</Label>
        <h2 className="st">Coordinator + Workers.</h2>
        <p className="ss">A long-lived <strong style={{ color:G }}>Coordinator</strong> per group handles all messages instantly, classifies them, and spawns parallel <strong style={{ color:O }}>Worker</strong> containers for heavy tasks. Workers run in isolation. Only the Coordinator writes to memory.</p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))', gap:'1.25rem', marginBottom:'1.25rem' }}>
          <Card><SolutionDiagram /></Card>
          <div style={{ display:'flex', flexDirection:'column', gap:'0.75rem' }}>
            {[
              { icon:'🎛️', t:'Coordinator (always-on)',  d:'Long-lived container per group. Responds to messages instantly, classifies tasks, manages the worker registry, collects results.',  c:G },
              { icon:'📦', t:'Workers (parallel)',        d:'Ephemeral, isolated containers. Each gets its own scratch folder and a read-only task brief. Run in parallel for independent tasks.', c:O },
              { icon:'✍️', t:'Single writer principle',   d:'Only the Coordinator writes to group memory. Workers write to their scratch folder only. No conflicts, no corrupted state.',         c:P },
            ].map(item => (
              <Card key={item.t} style={{ display:'flex', gap:'0.75rem', padding:'1rem' }}>
                <div style={{ fontSize:20, flexShrink:0 }}>{item.icon}</div>
                <div>
                  <div style={{ fontWeight:700, fontSize:13, color:item.c, marginBottom:3 }}>{item.t}</div>
                  <div style={{ fontSize:12, color:'#666', lineHeight:1.5 }}>{item.d}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
        <Card style={{ background:'#08080f', display:'flex', gap:'0.75rem', alignItems:'flex-start', flexWrap:'wrap' }}>
          <div style={{ fontSize:18 }}>⚡</div>
          <div style={{ flex:1, minWidth:200 }}>
            <div style={{ fontWeight:700, fontSize:12, color:G, marginBottom:6 }}>Quick fix — no code change. Add to .env and restart:</div>
            <div style={{ fontFamily:"'JetBrains Mono', monospace", fontSize:12, color:'#888', lineHeight:1.9 }}>
              <span style={{ color:G }}>MAX_CONCURRENT_CONTAINERS</span>=<span style={{ color:O }}>10</span><br />
              <span style={{ color:G }}>IDLE_TIMEOUT</span>=<span style={{ color:O }}>300000</span>
            </div>
          </div>
        </Card>
      </Sec>

      {/* Multi-tenant */}
      <Sec id="multitenant">
        <Label color={B}>Multi-Tenant</Label>
        <h2 className="st">One machine, many users.</h2>
        <p className="ss">Each user gets their own fully isolated Klåd instance — separate bot, database, and memory. Neither instance knows the other exists.</p>
        <MultiTenantDiagram />
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(175px, 1fr))', gap:'0.75rem', marginTop:'1.25rem' }}>
          {[['Separate bot tokens',P],['Separate databases',B],['Separate memory',G],['Separate ports',O]].map(([t,c]) => (
            <div key={String(t)} style={{ background:CARD, border:`1px solid ${DIM}`, borderRadius:10, padding:'0.875rem', fontWeight:700, fontSize:12, color:c as string }}>{t}</div>
          ))}
        </div>
      </Sec>

      {/* Security */}
      <Sec id="security" tinted>
        <Label color={R}>Security</Label>
        <h2 className="st">Six layers of isolation.</h2>
        <p className="ss">Every boundary is enforced at the container level — not just by convention.</p>
        <SecurityLayers />
      </Sec>

      {/* Setup */}
      <Sec id="setup">
        <Label color={P}>Setup</Label>
        <h2 className="st">Add a user in 4 steps.</h2>
        <p className="ss">Full scripts are in the repo. Here&apos;s the outline:</p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(300px, 1fr))', gap:'2rem', alignItems:'start' }}>
          <SetupSteps />
          <Card style={{ background:'#08080f' }}>
            <div style={{ fontSize:12, color:'#555', marginBottom:'1rem', textTransform:'uppercase', letterSpacing:1 }}>Repo</div>
            <div style={{ fontFamily:"'JetBrains Mono', monospace", fontSize:12, color:'#888', lineHeight:2 }}>
              <div><span style={{ color:'#444' }}>📁</span> <span style={{ color:P }}>1-always-responsive/</span></div>
              <div style={{ paddingLeft:20, color:'#555', fontSize:11 }}>DESIGN.md · patches/ · quick-fix.env</div>
              <div style={{ marginTop:6 }}><span style={{ color:'#444' }}>📁</span> <span style={{ color:B }}>2-multi-tenant/</span></div>
              <div style={{ paddingLeft:20, color:'#555', fontSize:11 }}>DESIGN.md · docker-compose.yml · setup.sh</div>
            </div>
            <a href="https://github.com/KladOrg/nanoclaw-improvements" target="_blank" rel="noopener noreferrer"
              style={{ display:'inline-flex', alignItems:'center', gap:6, marginTop:'1.25rem', background:`${P}18`, border:`1px solid ${P}40`, borderRadius:8, padding:'8px 14px', color:P, fontSize:12, fontWeight:600, textDecoration:'none' }}>
              View on GitHub →
            </a>
          </Card>
        </div>
      </Sec>

      <footer style={{ borderTop:'1px solid #1a1a30', padding:'1.5rem', textAlign:'center', color:'#444', fontSize:12 }}>
        Built by Klåd · {new Date().getFullYear()} · <span style={{ fontFamily:"'JetBrains Mono', monospace", color:'#555' }}>v1.0.5</span>
      </footer>
    </>
  )
}
