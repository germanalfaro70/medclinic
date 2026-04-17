import { useState } from "react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const C = {
  bg:          "#080c14",
  surface:     "#0e1520",
  card:        "#131a28",
  border:      "#1e2d45",
  borderLight: "#253550",
  accent:      "#3b82f6",
  accentGlow:  "rgba(59,130,246,0.15)",
  accentSoft:  "rgba(59,130,246,0.1)",
  green:       "#10d98a",
  greenSoft:   "rgba(16,217,138,0.1)",
  red:         "#f85c5c",
  redSoft:     "rgba(248,92,92,0.1)",
  yellow:      "#fbbf24",
  yellowSoft:  "rgba(251,191,36,0.1)",
  purple:      "#a78bfa",
  purpleSoft:  "rgba(167,139,250,0.1)",
  teal:        "#2dd4bf",
  text:        "#e2e8f5",
  textMuted:   "#64748b",
  textDim:     "#334155",
};

// ─── USERS / ROLES ────────────────────────────────────────────────────────────
const USERS = [
  { id: 1, name: "Dr. Martín Rodríguez", role: "medico",         email: "medico@demo.com",  pass: "1234", avatar: "🩺", color: C.teal   },
  { id: 2, name: "Ana Torres",           role: "administrativo", email: "admin@demo.com",   pass: "1234", avatar: "📋", color: C.yellow },
  { id: 3, name: "Carlos Vega",          role: "administrador",  email: "root@demo.com",    pass: "1234", avatar: "⚙️", color: C.accent },
];

const ROLE_LABELS = {
  medico:        "Médico",
  administrativo:"Administrativo",
  administrador: "Administrador",
};

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const INITIAL_TURNOS = [
  { id:1,  hora:"08:30", fecha:"Hoy",    paciente:"García, María",   medico:"Dr. Rodríguez",  especialidad:"Clínica",       estado:"atendido",  consultorio:"A1", dni:"28.456.789", tel:"11-4567-8901", obra:"OSDE" },
  { id:2,  hora:"09:00", fecha:"Hoy",    paciente:"López, Juan",     medico:"Dr. Rodríguez",  especialidad:"Clínica",       estado:"pendiente", consultorio:"A1", dni:"32.123.456", tel:"11-5678-9012", obra:"Swiss Medical" },
  { id:3,  hora:"09:30", fecha:"Hoy",    paciente:"Martínez, Ana",   medico:"Dr. Rodríguez",  especialidad:"Clínica",       estado:"pendiente", consultorio:"A1", dni:"41.789.123", tel:"11-6789-0123", obra:"Galeno" },
  { id:4,  hora:"10:00", fecha:"Hoy",    paciente:"Pérez, Carlos",   medico:"Dra. Fernández", especialidad:"Cardiología",   estado:"suspendido",consultorio:"B2", dni:"25.321.654", tel:"11-7890-1234", obra:"PAMI" },
  { id:5,  hora:"10:30", fecha:"Hoy",    paciente:"Sánchez, Laura",  medico:"Dra. Torres",    especialidad:"Traumatología", estado:"pendiente", consultorio:"D4", dni:"38.654.987", tel:"11-8901-2345", obra:"OSDE" },
  { id:6,  hora:"11:00", fecha:"Hoy",    paciente:"Díaz, Roberto",   medico:"Dra. Fernández", especialidad:"Cardiología",   estado:"atendido",  consultorio:"B2", dni:"29.111.222", tel:"11-9012-3456", obra:"Medicus" },
  { id:7,  hora:"08:00", fecha:"Mañana", paciente:"Ruiz, Elena",     medico:"Dr. Rodríguez",  especialidad:"Clínica",       estado:"pendiente", consultorio:"A1", dni:"35.222.333", tel:"11-0123-4567", obra:"Swiss Medical" },
  { id:8,  hora:"09:00", fecha:"Mañana", paciente:"Moreno, Diego",   medico:"Dra. Torres",    especialidad:"Traumatología", estado:"pendiente", consultorio:"D4", dni:"40.333.444", tel:"11-1234-5678", obra:"Galeno" },
];

const INITIAL_NOTIFS = [
  { id:1, tipo:"alerta",  titulo:"Turno cancelado",          cuerpo:"López, Juan canceló su turno de las 09:00",      leida:false, ts:"hace 5 min",  rol:["administrativo","administrador","medico"] },
  { id:2, tipo:"info",    titulo:"Nuevo paciente registrado",cuerpo:"Se registró Ruiz, Elena para mañana 08:00",       leida:false, ts:"hace 18 min", rol:["administrativo","administrador"] },
  { id:3, tipo:"success", titulo:"Turno confirmado",         cuerpo:"García, María confirmó asistencia",               leida:true,  ts:"hace 1h",     rol:["administrativo","administrador","medico"] },
  { id:4, tipo:"alerta",  titulo:"Consultorio B2 sin médico",cuerpo:"Dra. Fernández reportó ausencia para mañana",    leida:false, ts:"hace 4h",     rol:["administrativo","administrador"] },
];

const PACIENTES = [
  { id:1, nombre:"García, María",  dni:"28.456.789", edad:42, obra:"OSDE",         tel:"11-4567-8901", medico:"Dr. Rodríguez", historia:["HTA en tratamiento","Diabetes tipo 2"] },
  { id:2, nombre:"López, Juan",    dni:"32.123.456", edad:58, obra:"Swiss Medical", tel:"11-5678-9012", medico:"Dr. Rodríguez", historia:["Cardiopatía isquémica"] },
  { id:3, nombre:"Martínez, Ana",  dni:"41.789.123", edad:7,  obra:"Galeno",        tel:"11-6789-0123", medico:"Dr. Gómez",     historia:["Asma bronquial","Rinitis alérgica"] },
  { id:4, nombre:"Pérez, Carlos",  dni:"25.321.654", edad:65, obra:"PAMI",          tel:"11-7890-1234", medico:"Dr. Rodríguez", historia:["HTA","Hipotiroidismo"] },
  { id:5, nombre:"Sánchez, Laura", dni:"38.654.987", edad:31, obra:"OSDE",          tel:"11-8901-2345", medico:"Dra. Torres",   historia:["Lumbalgia crónica"] },
];

const STATS_WEEK = [
  {day:"Lun",atendidas:18,suspendidas:2},{day:"Mar",atendidas:22,suspendidas:4},
  {day:"Mié",atendidas:15,suspendidas:1},{day:"Jue",atendidas:20,suspendidas:3},
  {day:"Vie",atendidas:25,suspendidas:5},{day:"Sáb",atendidas:10,suspendidas:2},
  {day:"Dom",atendidas:0, suspendidas:0},
];

const STATS_SPEC = [
  {name:"Clínica",value:35},{name:"Cardiología",value:20},
  {name:"Pediatría",value:18},{name:"Traumatología",value:15},{name:"Otros",value:12},
];

// ─── ROLE MENU ────────────────────────────────────────────────────────────────
const ROLE_MENU = {
  administrador:  ["dashboard","agenda","turnos","pacientes","notificaciones","reportes"],
  medico:         ["agenda","turnos","pacientes","notificaciones"],
  administrativo: ["agenda","turnos","pacientes","notificaciones"],
};

const NAV_ITEMS = [
  { id:"dashboard",      label:"Dashboard",         icon:"◉" },
  { id:"agenda",         label:"Agenda",            icon:"▦" },
  { id:"turnos",         label:"Gestión de Turnos", icon:"⊞" },
  { id:"pacientes",      label:"Pacientes",         icon:"◎" },
  { id:"notificaciones", label:"Notificaciones",    icon:"◈" },
  { id:"reportes",       label:"Reportes",          icon:"◬" },
];

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────
function Badge({ estado }) {
  const map = {
    atendido:  { bg:C.greenSoft,  color:C.green,  label:"Atendido" },
    suspendido:{ bg:C.redSoft,    color:C.red,    label:"Suspendido" },
    pendiente: { bg:C.yellowSoft, color:C.yellow, label:"Pendiente" },
  };
  const s = map[estado] || map.pendiente;
  return (
    <span style={{ padding:"3px 10px", borderRadius:20, fontSize:11, fontWeight:700,
      background:s.bg, color:s.color, whiteSpace:"nowrap", letterSpacing:0.3 }}>
      {s.label}
    </span>
  );
}

function NotifIcon({ tipo }) {
  const icons  = { alerta:"⚠", info:"ℹ", success:"✓" };
  const colors = { alerta:C.yellow, info:C.accent, success:C.green };
  const bgs    = { alerta:C.yellowSoft, info:C.accentSoft, success:C.greenSoft };
  return (
    <div style={{ width:34, height:34, borderRadius:10,
      background:bgs[tipo]||C.accentSoft, display:"flex", alignItems:"center",
      justifyContent:"center", color:colors[tipo]||C.accent, fontSize:16,
      fontWeight:700, flexShrink:0 }}>
      {icons[tipo]||"ℹ"}
    </div>
  );
}

function BarChart({ data }) {
  const max = Math.max(...data.map(d => d.atendidas + d.suspendidas), 1);
  return (
    <div style={{ display:"flex", alignItems:"flex-end", gap:6, height:100 }}>
      {data.map((d,i) => (
        <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
          <div style={{ width:"100%", display:"flex", flexDirection:"column", justifyContent:"flex-end", height:78, gap:2 }}>
            <div style={{ width:"100%", height:`${(d.suspendidas/max)*78}px`, background:C.red, borderRadius:"3px 3px 0 0", opacity:0.8 }}/>
            <div style={{ width:"100%", height:`${(d.atendidas/max)*78}px`,   background:C.accent, borderRadius:"3px 3px 0 0" }}/>
          </div>
          <span style={{ fontSize:10, color:C.textMuted }}>{d.day}</span>
        </div>
      ))}
    </div>
  );
}

function DonutChart({ data }) {
  const total = data.reduce((s,d)=>s+d.value, 0);
  const colors = [C.accent, C.green, C.yellow, C.purple, C.red];
  const r=44, cx=54, cy=54, sw=14;
  const circ = 2*Math.PI*r;
  let cum = 0;
  return (
    <div style={{ display:"flex", gap:14, alignItems:"center" }}>
      <svg width={108} height={108}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.border} strokeWidth={sw}/>
        {data.map((d,i) => {
          const pct = d.value/total;
          const offset = circ*(1-pct);
          const rot = cum*360;
          cum += pct;
          return <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={colors[i]} strokeWidth={sw} strokeDasharray={circ} strokeDashoffset={offset} transform={`rotate(${rot-90} ${cx} ${cy})`}/>;
        })}
        <text x={cx} y={cy-5} textAnchor="middle" fill={C.text} fontSize={17} fontWeight="700">{total}</text>
        <text x={cx} y={cy+10} textAnchor="middle" fill={C.textMuted} fontSize={9}>turnos</text>
      </svg>
      <div style={{ display:"flex", flexDirection:"column", gap:5 }}>
        {data.map((d,i) => (
          <div key={i} style={{ display:"flex", alignItems:"center", gap:7 }}>
            <div style={{ width:7, height:7, borderRadius:2, background:colors[i], flexShrink:0 }}/>
            <span style={{ fontSize:11, color:C.textMuted }}>{d.name}</span>
            <span style={{ fontSize:11, color:C.text, marginLeft:"auto", paddingLeft:10 }}>{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── LOGIN ────────────────────────────────────────────────────────────────────
function Login({ onLogin }) {
  const [email, setEmail]     = useState("");
  const [pass, setPass]       = useState("");
  const [err, setErr]         = useState("");
  const [loading, setLoading] = useState(false);

  const handle = () => {
    setErr(""); setLoading(true);
    setTimeout(() => {
      const user = USERS.find(u => u.email === email.trim() && u.pass === pass);
      if (user) onLogin(user);
      else { setErr("Credenciales incorrectas. Revisá email y contraseña."); setLoading(false); }
    }, 700);
  };

  const inp = { width:"100%", background:C.surface, border:`1px solid ${C.border}`, borderRadius:10,
    padding:"11px 14px", color:C.text, fontSize:13, outline:"none", boxSizing:"border-box" };

  return (
    <div style={{ minHeight:"100vh", background:C.bg, display:"flex", alignItems:"center",
      justifyContent:"center", fontFamily:"'DM Sans','Segoe UI',sans-serif", padding:20 }}>
      <div style={{ width:"100%", maxWidth:430 }}>

        <div style={{ textAlign:"center", marginBottom:36 }}>
          <div style={{ width:64, height:64, borderRadius:18, background:C.accent,
            display:"inline-flex", alignItems:"center", justifyContent:"center", fontSize:30,
            marginBottom:14, boxShadow:`0 0 40px ${C.accentGlow}` }}>🏥</div>
          <div style={{ fontSize:26, fontWeight:800, color:C.text, letterSpacing:-0.5 }}>MedClinic</div>
          <div style={{ fontSize:13, color:C.textMuted, marginTop:4 }}>Sistema de gestión de consultorios</div>
        </div>

        <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:18, padding:32 }}>
          <div style={{ fontSize:17, fontWeight:700, color:C.text, marginBottom:22 }}>Iniciar sesión</div>

          <div style={{ marginBottom:14 }}>
            <label style={{ fontSize:11, color:C.textMuted, fontWeight:600, display:"block", marginBottom:7, textTransform:"uppercase", letterSpacing:0.5 }}>Correo electrónico</label>
            <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="usuario@demo.com" style={inp}/>
          </div>

          <div style={{ marginBottom:20 }}>
            <label style={{ fontSize:11, color:C.textMuted, fontWeight:600, display:"block", marginBottom:7, textTransform:"uppercase", letterSpacing:0.5 }}>Contraseña</label>
            <input type="password" value={pass} onChange={e=>setPass(e.target.value)}
              placeholder="••••••" onKeyDown={e=>e.key==="Enter"&&handle()} style={inp}/>
          </div>

          {err && (
            <div style={{ background:C.redSoft, border:`1px solid ${C.red}`, borderRadius:8,
              padding:"9px 14px", fontSize:12, color:C.red, marginBottom:14 }}>{err}</div>
          )}

          <button onClick={handle} disabled={loading} style={{
            width:"100%", padding:"12px", borderRadius:11, border:"none",
            background: loading ? C.textDim : C.accent,
            color:"#fff", fontWeight:700, fontSize:14, cursor: loading?"not-allowed":"pointer",
          }}>{loading ? "Ingresando..." : "Ingresar →"}</button>

          {/* Demo accounts */}
          <div style={{ marginTop:24, padding:"16px", background:C.surface, borderRadius:12, border:`1px solid ${C.border}` }}>
            <div style={{ fontSize:11, color:C.textMuted, fontWeight:600, marginBottom:10,
              textTransform:"uppercase", letterSpacing:0.5 }}>Cuentas de demo — contraseña: 1234</div>
            {USERS.map((u,i) => (
              <div key={u.id} onClick={()=>{ setEmail(u.email); setPass(u.pass); }}
                style={{ display:"flex", alignItems:"center", gap:8, padding:"8px 0", cursor:"pointer",
                  borderBottom: i<USERS.length-1?`1px solid ${C.border}`:"none" }}>
                <span style={{ fontSize:15 }}>{u.avatar}</span>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:12, color:C.text, fontWeight:600 }}>{u.name}</div>
                  <div style={{ fontSize:11, color:C.textMuted }}>{u.email}</div>
                </div>
                <div style={{ fontSize:10, padding:"2px 8px", borderRadius:10,
                  background:C.accentSoft, color:C.accent, fontWeight:600 }}>
                  {ROLE_LABELS[u.role]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function Dashboard({ turnos }) {
  const hoy        = turnos.filter(t=>t.fecha==="Hoy");
  const atendidos  = hoy.filter(t=>t.estado==="atendido").length;
  const suspendidos= hoy.filter(t=>t.estado==="suspendido").length;
  const pendientes = hoy.filter(t=>t.estado==="pendiente").length;

  const stats = [
    { label:"Atendidas hoy", value:atendidos,   icon:"✓", color:C.green,  soft:C.greenSoft },
    { label:"Pendientes",    value:pendientes,   icon:"◷", color:C.yellow, soft:C.yellowSoft },
    { label:"Suspendidas",   value:suspendidos,  icon:"✕", color:C.red,    soft:C.redSoft },
    { label:"Total del día", value:hoy.length,   icon:"≡", color:C.accent, soft:C.accentSoft },
  ];

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
      <div>
        <h2 style={{ fontSize:22, fontWeight:800, color:C.text, margin:0, letterSpacing:-0.5 }}>Dashboard</h2>
        <p style={{ color:C.textMuted, fontSize:13, margin:"4px 0 0" }}>Resumen del día — Jueves 16 Abr 2026</p>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12 }}>
        {stats.map((s,i) => (
          <div key={i} style={{ background:C.card, border:`1px solid ${C.border}`,
            borderRadius:14, padding:"18px 20px", display:"flex", alignItems:"center", gap:14 }}>
            <div style={{ width:42, height:42, borderRadius:12, background:s.soft, flexShrink:0,
              display:"flex", alignItems:"center", justifyContent:"center",
              fontSize:18, color:s.color, fontWeight:700 }}>{s.icon}</div>
            <div>
              <div style={{ fontSize:28, fontWeight:800, color:s.color, lineHeight:1 }}>{s.value}</div>
              <div style={{ fontSize:12, color:C.textMuted, marginTop:4 }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
        <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:14, padding:20 }}>
          <div style={{ fontWeight:700, color:C.text, marginBottom:14, fontSize:14 }}>Consultas — esta semana</div>
          <BarChart data={STATS_WEEK}/>
          <div style={{ display:"flex", gap:16, marginTop:12 }}>
            <span style={{ fontSize:11, color:C.accent, display:"flex", alignItems:"center", gap:5 }}>
              <span style={{ width:8, height:8, background:C.accent, borderRadius:2, display:"inline-block" }}/> Atendidas
            </span>
            <span style={{ fontSize:11, color:C.red, display:"flex", alignItems:"center", gap:5 }}>
              <span style={{ width:8, height:8, background:C.red, borderRadius:2, display:"inline-block" }}/> Suspendidas
            </span>
          </div>
        </div>
        <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:14, padding:20 }}>
          <div style={{ fontWeight:700, color:C.text, marginBottom:14, fontSize:14 }}>Por especialidad</div>
          <DonutChart data={STATS_SPEC}/>
        </div>
      </div>

      <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:14, padding:20 }}>
        <div style={{ fontWeight:700, color:C.text, marginBottom:14, fontSize:14 }}>Próximos turnos pendientes</div>
        {turnos.filter(t=>t.estado==="pendiente").slice(0,4).map(t => (
          <div key={t.id} style={{ display:"flex", alignItems:"center", gap:12,
            padding:"10px 14px", background:C.surface, borderRadius:10, marginBottom:8,
            border:`1px solid ${C.border}` }}>
            <span style={{ fontSize:13, fontWeight:800, color:C.accent, width:48 }}>{t.hora}</span>
            <span style={{ fontSize:13, color:C.text, flex:1 }}>{t.paciente}</span>
            <span style={{ fontSize:12, color:C.textMuted, flex:1 }}>{t.medico}</span>
            <span style={{ fontSize:11, color:C.textMuted }}>{t.fecha}</span>
            <Badge estado={t.estado}/>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── AGENDA ───────────────────────────────────────────────────────────────────
function Agenda({ turnos }) {
  const [dia, setDia] = useState("Hoy");
  const horas = ["08:00","08:30","09:00","09:30","10:00","10:30","11:00","11:30","12:00"];
  const filtrados = turnos.filter(t=>t.fecha===dia);

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
      <div>
        <h2 style={{ fontSize:22, fontWeight:800, color:C.text, margin:0, letterSpacing:-0.5 }}>Agenda</h2>
        <p style={{ color:C.textMuted, fontSize:13, margin:"4px 0 0" }}>Vista de turnos por día</p>
      </div>

      <div style={{ display:"flex", gap:8 }}>
        {["Hoy","Mañana"].map(d => (
          <button key={d} onClick={()=>setDia(d)} style={{
            padding:"8px 18px", borderRadius:8, cursor:"pointer",
            border:`1px solid ${dia===d?C.accent:C.border}`,
            background: dia===d?C.accentSoft:"transparent",
            color: dia===d?C.accent:C.textMuted,
            fontSize:13, fontWeight: dia===d?700:400,
          }}>{d}</button>
        ))}
      </div>

      <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:14, overflow:"hidden" }}>
        {horas.map((h,i) => {
          const t = filtrados.find(t=>t.hora===h);
          return (
            <div key={h} style={{ display:"flex", alignItems:"stretch",
              borderBottom: i<horas.length-1?`1px solid ${C.border}`:"none", minHeight:54 }}>
              <div style={{ width:70, padding:"0 16px", fontSize:12, fontWeight:700,
                color:C.textDim, flexShrink:0, borderRight:`1px solid ${C.border}`,
                display:"flex", alignItems:"center" }}>{h}</div>
              {t ? (
                <div style={{ flex:1, padding:"10px 16px", display:"flex", alignItems:"center", gap:12,
                  background: t.estado==="pendiente"?C.accentSoft:t.estado==="atendido"?C.greenSoft:C.redSoft }}>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:13, fontWeight:700, color:C.text }}>{t.paciente}</div>
                    <div style={{ fontSize:11, color:C.textMuted }}>{t.medico} · {t.especialidad} · Cons. {t.consultorio}</div>
                  </div>
                  <Badge estado={t.estado}/>
                </div>
              ) : (
                <div style={{ flex:1, padding:"10px 16px", display:"flex", alignItems:"center" }}>
                  <span style={{ fontSize:12, color:C.textDim }}>— Libre —</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── GESTIÓN DE TURNOS ────────────────────────────────────────────────────────
function GestionTurnos({ turnos, setTurnos, user, addNotif }) {
  const [modal, setModal]   = useState(false);
  const [filtro, setFiltro] = useState("todos");
  const [form, setForm]     = useState({
    hora:"", fecha:"Hoy", paciente:"", medico:"",
    especialidad:"", consultorio:"", dni:"", tel:"", obra:"", estado:"pendiente"
  });

  const canEdit        = ["administrador","administrativo"].includes(user.role);
  const canChangeEstado= ["administrador","administrativo","medico"].includes(user.role);
  const filtrados      = filtro==="todos" ? turnos : turnos.filter(t=>t.estado===filtro);

  const handleEstado = (id, nuevoEstado) => {
    const t = turnos.find(t=>t.id===id);
    setTurnos(prev => prev.map(t=>t.id===id?{...t,estado:nuevoEstado}:t));
    addNotif({ tipo: nuevoEstado==="suspendido"?"alerta":"success",
      titulo:`Turno ${nuevoEstado}`, cuerpo:`${t?.paciente} — ${t?.hora}` });
  };

  const handleNuevo = () => {
    if (!form.paciente || !form.hora || !form.medico) return;
    setTurnos(prev => [...prev, {...form, id:Date.now()}]);
    addNotif({ tipo:"info", titulo:"Nuevo turno creado", cuerpo:`${form.paciente} — ${form.hora} (${form.fecha})` });
    setModal(false);
    setForm({ hora:"", fecha:"Hoy", paciente:"", medico:"", especialidad:"", consultorio:"", dni:"", tel:"", obra:"", estado:"pendiente" });
  };

  const handleEliminar = (id) => {
    const t = turnos.find(t=>t.id===id);
    setTurnos(prev=>prev.filter(t=>t.id!==id));
    addNotif({ tipo:"alerta", titulo:"Turno eliminado", cuerpo:`${t?.paciente} — ${t?.hora}` });
  };

  const inp = { width:"100%", background:C.surface, border:`1px solid ${C.border}`,
    borderRadius:9, padding:"9px 12px", color:C.text, fontSize:13, outline:"none", boxSizing:"border-box" };

  const CAMPOS = [
    ["Paciente","paciente","García, María"],["DNI","dni","28.456.789"],
    ["Teléfono","tel","11-0000-0000"],["Obra social","obra","OSDE"],
    ["Médico","medico","Dr. Rodríguez"],["Especialidad","especialidad","Clínica"],
    ["Consultorio","consultorio","A1"],["Hora","hora","09:00"],
  ];

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end" }}>
        <div>
          <h2 style={{ fontSize:22, fontWeight:800, color:C.text, margin:0, letterSpacing:-0.5 }}>Gestión de Turnos</h2>
          <p style={{ color:C.textMuted, fontSize:13, margin:"4px 0 0" }}>Administrá, creá y actualizá turnos</p>
        </div>
        {canEdit && (
          <button onClick={()=>setModal(true)} style={{ background:C.accent, color:"#fff",
            border:"none", borderRadius:10, padding:"10px 20px", fontWeight:700, fontSize:13, cursor:"pointer" }}>
            + Nuevo turno
          </button>
        )}
      </div>

      {/* Filtros */}
      <div style={{ display:"flex", gap:8, alignItems:"center" }}>
        {["todos","pendiente","atendido","suspendido"].map(f => (
          <button key={f} onClick={()=>setFiltro(f)} style={{
            padding:"8px 16px", borderRadius:8, cursor:"pointer",
            border:`1px solid ${filtro===f?C.accent:C.border}`,
            background: filtro===f?C.accentSoft:"transparent",
            color: filtro===f?C.accent:C.textMuted,
            fontSize:13, fontWeight: filtro===f?700:400,
          }}>
            {f==="todos"?"Todos":f.charAt(0).toUpperCase()+f.slice(1)+"s"}
          </button>
        ))}
        <span style={{ marginLeft:"auto", fontSize:12, color:C.textMuted }}>
          {filtrados.length} turno{filtrados.length!==1?"s":""}
        </span>
      </div>

      {/* Tabla */}
      <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:14, overflow:"hidden" }}>
        <div style={{ display:"grid", gridTemplateColumns:"60px 70px 1fr 1fr 110px 60px 110px 130px",
          padding:"11px 16px", background:C.surface, borderBottom:`1px solid ${C.border}` }}>
          {["Fecha","Hora","Paciente","Médico","Especialidad","Cons.","Estado","Acciones"].map(h => (
            <span key={h} style={{ fontSize:10, fontWeight:700, color:C.textMuted,
              textTransform:"uppercase", letterSpacing:0.5 }}>{h}</span>
          ))}
        </div>

        {filtrados.length===0 && (
          <div style={{ padding:30, textAlign:"center", color:C.textMuted, fontSize:13 }}>
            No hay turnos para mostrar
          </div>
        )}

        {filtrados.map((t,i) => (
          <div key={t.id} style={{ display:"grid",
            gridTemplateColumns:"60px 70px 1fr 1fr 110px 60px 110px 130px",
            padding:"12px 16px", alignItems:"center",
            borderBottom: i<filtrados.length-1?`1px solid ${C.border}`:"none",
            background: i%2===0?"transparent":"rgba(255,255,255,0.01)" }}>
            <span style={{ fontSize:11, color:C.textMuted }}>{t.fecha}</span>
            <span style={{ fontSize:13, fontWeight:800, color:C.accent }}>{t.hora}</span>
            <span style={{ fontSize:13, color:C.text }}>{t.paciente}</span>
            <span style={{ fontSize:12, color:C.textMuted }}>{t.medico}</span>
            <span style={{ fontSize:11, color:C.textMuted }}>{t.especialidad}</span>
            <span style={{ fontSize:11, color:C.textMuted }}>{t.consultorio}</span>
            <Badge estado={t.estado}/>
            <div style={{ display:"flex", gap:5 }}>
              {canChangeEstado && t.estado==="pendiente" && <>
                <button onClick={()=>handleEstado(t.id,"atendido")} title="Atendido"
                  style={{ fontSize:13, padding:"4px 8px", borderRadius:6, cursor:"pointer",
                    border:`1px solid ${C.green}`, background:C.greenSoft, color:C.green }}>✓</button>
                <button onClick={()=>handleEstado(t.id,"suspendido")} title="Suspender"
                  style={{ fontSize:13, padding:"4px 8px", borderRadius:6, cursor:"pointer",
                    border:`1px solid ${C.red}`, background:C.redSoft, color:C.red }}>✕</button>
              </>}
              {canChangeEstado && t.estado==="suspendido" && (
                <button onClick={()=>handleEstado(t.id,"pendiente")} title="Reactivar"
                  style={{ fontSize:11, padding:"4px 8px", borderRadius:6, cursor:"pointer",
                    border:`1px solid ${C.yellow}`, background:C.yellowSoft, color:C.yellow }}>↺</button>
              )}
              {canEdit && (
                <button onClick={()=>handleEliminar(t.id)} title="Eliminar"
                  style={{ fontSize:13, padding:"4px 8px", borderRadius:6, cursor:"pointer",
                    border:`1px solid ${C.border}`, background:"transparent", color:C.textMuted }}>🗑</button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {modal && (
        <div onClick={()=>setModal(false)} style={{ position:"fixed", inset:0,
          background:"rgba(0,0,0,0.75)", display:"flex", alignItems:"center",
          justifyContent:"center", zIndex:100 }}>
          <div onClick={e=>e.stopPropagation()} style={{ background:C.card,
            border:`1px solid ${C.border}`, borderRadius:18, padding:28,
            width:"100%", maxWidth:480, boxShadow:"0 25px 60px rgba(0,0,0,0.6)" }}>
            <div style={{ fontWeight:800, fontSize:18, color:C.text, marginBottom:20 }}>Nuevo turno</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:12 }}>
              {CAMPOS.map(([label,key,ph]) => (
                <div key={key}>
                  <label style={{ fontSize:11, color:C.textMuted, fontWeight:600,
                    display:"block", marginBottom:5, textTransform:"uppercase", letterSpacing:0.3 }}>{label}</label>
                  <input value={form[key]} onChange={e=>setForm(f=>({...f,[key]:e.target.value}))}
                    placeholder={ph} style={inp}/>
                </div>
              ))}
            </div>
            <div style={{ marginBottom:20 }}>
              <label style={{ fontSize:11, color:C.textMuted, fontWeight:600,
                display:"block", marginBottom:5, textTransform:"uppercase", letterSpacing:0.3 }}>Fecha</label>
              <select value={form.fecha} onChange={e=>setForm(f=>({...f,fecha:e.target.value}))} style={inp}>
                <option>Hoy</option>
                <option>Mañana</option>
              </select>
            </div>
            <div style={{ display:"flex", gap:10 }}>
              <button onClick={()=>setModal(false)} style={{ flex:1, padding:"11px", borderRadius:10,
                border:`1px solid ${C.border}`, background:"transparent", color:C.textMuted,
                cursor:"pointer", fontWeight:600 }}>Cancelar</button>
              <button onClick={handleNuevo} style={{ flex:1, padding:"11px", borderRadius:10,
                border:"none", background:C.accent, color:"#fff",
                cursor:"pointer", fontWeight:700, fontSize:14 }}>Crear turno</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── PACIENTES ────────────────────────────────────────────────────────────────
function Pacientes({ user }) {
  const [search, setSearch]     = useState("");
  const [selected, setSelected] = useState(null);

  const filtered = PACIENTES.filter(p =>
    p.nombre.toLowerCase().includes(search.toLowerCase()) || p.dni.includes(search)
  );

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end" }}>
        <div>
          <h2 style={{ fontSize:22, fontWeight:800, color:C.text, margin:0, letterSpacing:-0.5 }}>Pacientes</h2>
          <p style={{ color:C.textMuted, fontSize:13, margin:"4px 0 0" }}>Fichas y historial clínico</p>
        </div>
        {["administrador","administrativo"].includes(user.role) && (
          <button style={{ background:C.accent, color:"#fff", border:"none", borderRadius:10,
            padding:"10px 20px", fontWeight:700, fontSize:13, cursor:"pointer" }}>+ Nuevo paciente</button>
        )}
      </div>

      <input value={search} onChange={e=>setSearch(e.target.value)}
        placeholder="Buscar por nombre o DNI..."
        style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:10,
          padding:"11px 16px", color:C.text, fontSize:13, outline:"none",
          width:"100%", boxSizing:"border-box" }}/>

      <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
        {filtered.map(p => (
          <div key={p.id} onClick={()=>setSelected(selected?.id===p.id?null:p)}
            style={{ background:C.card, borderRadius:12, padding:"16px 18px", cursor:"pointer",
              border:`1px solid ${selected?.id===p.id?C.accent:C.border}`,
              transition:"border-color 0.15s" }}>
            <div style={{ display:"flex", alignItems:"center", gap:14 }}>
              <div style={{ width:42, height:42, borderRadius:12, background:C.accentSoft,
                display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>👤</div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:700, color:C.text, fontSize:15 }}>{p.nombre}</div>
                <div style={{ fontSize:12, color:C.textMuted, marginTop:2 }}>
                  DNI: {p.dni} · {p.edad} años · {p.obra}
                </div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ fontSize:12, color:C.textMuted }}>Médico</div>
                <div style={{ fontSize:13, color:C.accent, fontWeight:600 }}>{p.medico}</div>
              </div>
              <span style={{ fontSize:12, color:C.textMuted }}>{selected?.id===p.id?"▲":"▼"}</span>
            </div>

            {selected?.id===p.id && (
              <div style={{ marginTop:14, paddingTop:14, borderTop:`1px solid ${C.border}` }}>
                <div style={{ fontWeight:600, color:C.text, fontSize:13, marginBottom:8 }}>Historia clínica</div>
                {p.historia.map((h,i) => (
                  <div key={i} style={{ padding:"7px 12px", background:C.surface,
                    borderRadius:8, marginBottom:6, fontSize:12, color:C.textMuted,
                    border:`1px solid ${C.border}` }}>• {h}</div>
                ))}
                <div style={{ display:"flex", gap:16, marginTop:10 }}>
                  <span style={{ fontSize:12, color:C.textMuted }}>📞 {p.tel}</span>
                  <span style={{ fontSize:12, color:C.textMuted }}>· Obra: {p.obra}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── NOTIFICACIONES ───────────────────────────────────────────────────────────
function Notificaciones({ notifs, setNotifs, user }) {
  const visibles = notifs.filter(n=>n.rol.includes(user.role));
  const noLeidas = visibles.filter(n=>!n.leida).length;

  const marcarTodas = () =>
    setNotifs(prev=>prev.map(n=>n.rol.includes(user.role)?{...n,leida:true}:n));
  const marcarUna = (id) =>
    setNotifs(prev=>prev.map(n=>n.id===id?{...n,leida:true}:n));

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end" }}>
        <div>
          <h2 style={{ fontSize:22, fontWeight:800, color:C.text, margin:0, letterSpacing:-0.5 }}>Notificaciones</h2>
          <p style={{ color:C.textMuted, fontSize:13, margin:"4px 0 0" }}>
            {noLeidas>0 ? `${noLeidas} sin leer` : "Todo al día ✓"}
          </p>
        </div>
        {noLeidas>0 && (
          <button onClick={marcarTodas} style={{ background:"transparent",
            border:`1px solid ${C.border}`, borderRadius:9, padding:"8px 16px",
            color:C.textMuted, fontSize:12, cursor:"pointer" }}>
            Marcar todas como leídas
          </button>
        )}
      </div>

      {visibles.length===0 && (
        <div style={{ padding:40, textAlign:"center", color:C.textMuted, fontSize:14 }}>
          No hay notificaciones para este rol
        </div>
      )}

      <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
        {visibles.map(n => (
          <div key={n.id} onClick={()=>marcarUna(n.id)}
            style={{ background:n.leida?C.card:C.surface,
              border:`1px solid ${n.leida?C.border:C.borderLight}`,
              borderRadius:12, padding:"14px 16px",
              display:"flex", gap:12, alignItems:"flex-start", cursor:"pointer" }}>
            <NotifIcon tipo={n.tipo}/>
            <div style={{ flex:1 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                <div style={{ fontWeight:n.leida?500:700, color:C.text, fontSize:13 }}>{n.titulo}</div>
                <span style={{ fontSize:11, color:C.textMuted, flexShrink:0, marginLeft:10 }}>{n.ts}</span>
              </div>
              <div style={{ fontSize:12, color:C.textMuted, marginTop:3 }}>{n.cuerpo}</div>
            </div>
            {!n.leida && (
              <div style={{ width:8, height:8, borderRadius:"50%", background:C.accent,
                flexShrink:0, marginTop:4 }}/>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── REPORTES ─────────────────────────────────────────────────────────────────
function Reportes() {
  const items = [
    { icon:"📊", title:"Consultas mensuales",   desc:"Atendidas, suspendidas y canceladas por período", color:C.accent },
    { icon:"👨‍⚕️", title:"Actividad por médico",  desc:"Rendimiento y cantidad de turnos por profesional", color:C.purple },
    { icon:"📅", title:"Ocupación de agenda",   desc:"% de turnos usados vs disponibles",                color:C.green },
    { icon:"💊", title:"Diagnósticos frecuentes",desc:"Top patologías registradas en historia clínica",   color:C.yellow },
    { icon:"🏥", title:"Uso de consultorios",   desc:"Tiempo de uso efectivo por sala",                  color:C.red },
    { icon:"👥", title:"Nuevos pacientes",       desc:"Altas y recurrencia por período",                  color:C.teal },
  ];

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
      <div>
        <h2 style={{ fontSize:22, fontWeight:800, color:C.text, margin:0, letterSpacing:-0.5 }}>Reportes</h2>
        <p style={{ color:C.textMuted, fontSize:13, margin:"4px 0 0" }}>Exportá métricas e informes del consultorio</p>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:14 }}>
        {items.map((r,i) => (
          <div key={i} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:14, padding:20 }}>
            <div style={{ fontSize:26, marginBottom:10 }}>{r.icon}</div>
            <div style={{ fontWeight:700, color:C.text, marginBottom:6, fontSize:14 }}>{r.title}</div>
            <div style={{ fontSize:12, color:C.textMuted, marginBottom:16, lineHeight:1.5 }}>{r.desc}</div>
            <button style={{ padding:"8px 14px", borderRadius:8, border:"none",
              background:`${r.color}22`, color:r.color,
              fontSize:12, cursor:"pointer", fontWeight:700, width:"100%" }}>
              Exportar PDF
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── APP SHELL ────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser]     = useState(null);
  const [view, setView]     = useState("");
  const [turnos, setTurnos] = useState(INITIAL_TURNOS);
  const [notifs, setNotifs] = useState(INITIAL_NOTIFS);
  const [dropOpen, setDropOpen] = useState(false);

  const addNotif = (n) =>
    setNotifs(prev => [{
      id: Date.now(), leida:false, ts:"ahora",
      rol:["administrador","administrativo","medico"], ...n
    }, ...prev]);

  const handleLogin = (u) => {
    setUser(u);
    setView(ROLE_MENU[u.role][0]);
  };

  if (!user) return <Login onLogin={handleLogin}/>;

  const menu    = ROLE_MENU[user.role];
  const myNotifs= notifs.filter(n=>n.rol.includes(user.role));
  const unread  = myNotifs.filter(n=>!n.leida).length;

  const renderView = () => {
    switch(view) {
      case "dashboard":      return <Dashboard turnos={turnos}/>;
      case "agenda":         return <Agenda turnos={turnos}/>;
      case "turnos":         return <GestionTurnos turnos={turnos} setTurnos={setTurnos} user={user} addNotif={addNotif}/>;
      case "pacientes":      return <Pacientes user={user}/>;
      case "notificaciones": return <Notificaciones notifs={notifs} setNotifs={setNotifs} user={user}/>;
      case "reportes":       return <Reportes/>;
      default:               return <Dashboard turnos={turnos}/>;
    }
  };

  return (
    <div style={{ minHeight:"100vh", background:C.bg, color:C.text,
      fontFamily:"'DM Sans','Segoe UI',sans-serif", display:"flex" }}
      onClick={()=>dropOpen&&setDropOpen(false)}>

      {/* ── SIDEBAR ── */}
      <div style={{ width:230, background:C.surface, borderRight:`1px solid ${C.border}`,
        display:"flex", flexDirection:"column", flexShrink:0,
        position:"sticky", top:0, height:"100vh" }}>

        {/* Logo */}
        <div style={{ padding:"18px 18px 16px", borderBottom:`1px solid ${C.border}` }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:36, height:36, borderRadius:10, background:C.accent,
              display:"flex", alignItems:"center", justifyContent:"center", fontSize:18,
              boxShadow:`0 0 20px ${C.accentGlow}` }}>🏥</div>
            <div>
              <div style={{ fontWeight:800, fontSize:15, color:C.text, letterSpacing:-0.3 }}>MedClinic</div>
              <div style={{ fontSize:10, color:C.textMuted }}>Sistema de gestión</div>
            </div>
          </div>
        </div>

        {/* User chip */}
        <div style={{ padding:"12px 14px", borderBottom:`1px solid ${C.border}` }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, background:C.card,
            borderRadius:10, padding:"8px 10px", border:`1px solid ${C.border}` }}>
            <div style={{ width:32, height:32, borderRadius:9, background:`${user.color}22`,
              display:"flex", alignItems:"center", justifyContent:"center",
              fontSize:16, flexShrink:0 }}>{user.avatar}</div>
            <div style={{ overflow:"hidden" }}>
              <div style={{ fontSize:12, fontWeight:700, color:C.text,
                whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{user.name}</div>
              <div style={{ fontSize:10, color:user.color, fontWeight:600 }}>{ROLE_LABELS[user.role]}</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ padding:"10px 10px", flex:1, overflowY:"auto" }}>
          {NAV_ITEMS.filter(n=>menu.includes(n.id)).map(item => {
            const active = view===item.id;
            const isNotif = item.id==="notificaciones";
            return (
              <button key={item.id} onClick={()=>setView(item.id)} style={{
                width:"100%", display:"flex", alignItems:"center", gap:10,
                padding:"10px 12px", borderRadius:10, border:"none", cursor:"pointer",
                background: active?C.accentSoft:"transparent",
                color: active?C.accent:C.textMuted,
                fontSize:13, fontWeight: active?700:400,
                marginBottom:2, textAlign:"left",
              }}>
                <span style={{ fontSize:14 }}>{item.icon}</span>
                <span style={{ flex:1 }}>{item.label}</span>
                {isNotif && unread>0 && (
                  <span style={{ background:C.red, color:"#fff", borderRadius:20,
                    fontSize:10, fontWeight:700, padding:"1px 6px" }}>{unread}</span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div style={{ padding:"12px 10px", borderTop:`1px solid ${C.border}` }}>
          <button onClick={()=>{ setUser(null); setView(""); }} style={{
            width:"100%", padding:"9px 12px", borderRadius:10,
            border:`1px solid ${C.border}`, background:"transparent",
            color:C.textMuted, fontSize:12, cursor:"pointer", fontWeight:600,
          }}>← Cerrar sesión</button>
        </div>
      </div>

      {/* ── MAIN ── */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>

        {/* Topbar */}
        <div style={{ padding:"16px 28px", borderBottom:`1px solid ${C.border}`,
          display:"flex", justifyContent:"flex-end", background:C.surface, flexShrink:0 }}>
          <div style={{ position:"relative" }}>
            <button onClick={e=>{e.stopPropagation();setDropOpen(!dropOpen);}} style={{
              position:"relative", background:C.card, border:`1px solid ${C.border}`,
              borderRadius:10, padding:"8px 14px", color:C.text, cursor:"pointer",
              display:"flex", alignItems:"center", gap:8, fontSize:13,
            }}>
              ◈ Alertas
              {unread>0 && (
                <span style={{ background:C.red, color:"#fff", borderRadius:20,
                  fontSize:10, fontWeight:700, padding:"1px 7px" }}>{unread}</span>
              )}
            </button>

            {/* Dropdown */}
            {dropOpen && (
              <div onClick={e=>e.stopPropagation()} style={{
                position:"absolute", top:"calc(100% + 8px)", right:0, width:340,
                background:C.card, border:`1px solid ${C.border}`, borderRadius:14,
                boxShadow:"0 20px 50px rgba(0,0,0,0.5)", zIndex:50, maxHeight:400, overflowY:"auto",
              }}>
                <div style={{ padding:"14px 16px", borderBottom:`1px solid ${C.border}`,
                  fontWeight:700, color:C.text, fontSize:14 }}>Notificaciones recientes</div>
                {myNotifs.slice(0,5).map(n => (
                  <div key={n.id} onClick={()=>setNotifs(prev=>prev.map(x=>x.id===n.id?{...x,leida:true}:x))}
                    style={{ padding:"12px 16px", borderBottom:`1px solid ${C.border}`,
                      display:"flex", gap:10, cursor:"pointer",
                      background:n.leida?"transparent":C.surface }}>
                    <NotifIcon tipo={n.tipo}/>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ fontSize:12, fontWeight:700, color:C.text }}>{n.titulo}</div>
                      <div style={{ fontSize:11, color:C.textMuted, marginTop:2 }}>{n.cuerpo}</div>
                      <div style={{ fontSize:10, color:C.textDim, marginTop:2 }}>{n.ts}</div>
                    </div>
                    {!n.leida && <div style={{ width:7, height:7, borderRadius:"50%",
                      background:C.accent, flexShrink:0, marginTop:3 }}/>}
                  </div>
                ))}
                <div onClick={()=>{ setView("notificaciones"); setDropOpen(false); }}
                  style={{ padding:"12px 16px", textAlign:"center", fontSize:12,
                    color:C.accent, cursor:"pointer", fontWeight:600 }}>
                  Ver todas →
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div style={{ flex:1, padding:28, overflowY:"auto" }}>
          {renderView()}
        </div>
      </div>
    </div>
  );
}
