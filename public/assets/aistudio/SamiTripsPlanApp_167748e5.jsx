import { useMemo, useState } from 'react';

const money = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(Number.isFinite(n) ? n : 0);
const num = (n, digits = 1) => Number(n || 0).toFixed(digits);

export default function App() {
  const [packages, setPackages] = useState(2);
  const [packPrice, setPackPrice] = useState(150);
  const [videosPerPack, setVideosPerPack] = useState(8);
  const [minutesPerVideo, setMinutesPerVideo] = useState(66);
  const [revisionHoursMonth, setRevisionHoursMonth] = useState(2);
  const [mentorSessions, setMentorSessions] = useState(1);
  const [mentorPrice, setMentorPrice] = useState(100);
  const [mentorHours, setMentorHours] = useState(2.5);
  const [collabs, setCollabs] = useState(2);
  const [collabPrice, setCollabPrice] = useState(100);
  const [collabHours, setCollabHours] = useState(6);
  const [travelHours, setTravelHours] = useState(1);
  const [youtubeVideos, setYoutubeVideos] = useState(2);
  const [youtubeHours, setYoutubeHours] = useState(12);
  const [igPerWeek, setIgPerWeek] = useState(2);
  const [minutesPerIg, setMinutesPerIg] = useState(45);
  const [facebookClips, setFacebookClips] = useState(30);
  const [minutesPerFb, setMinutesPerFb] = useState(12);
  const [tiktokPerWeek, setTiktokPerWeek] = useState(2);
  const [minutesPerTiktok, setMinutesPerTiktok] = useState(15);
  const [communityHours, setCommunityHours] = useState(0.5);
  const [salesHours, setSalesHours] = useState(4);
  const [adminHours, setAdminHours] = useState(1);
  const [capacity, setCapacity] = useState(25);
  const weeks = 4.33;

  const calc = useMemo(() => {
    const videos = packages * videosPerPack;
    const editingMonth = videos * (minutesPerVideo / 60) + revisionHoursMonth;
    const editingWeek = editingMonth / weeks;
    const mentorWeek = mentorSessions * mentorHours / weeks;
    const collabWeek = collabs * (collabHours + travelHours) / weeks;
    const youtubeWeek = youtubeVideos * youtubeHours / weeks;
    const igWeek = igPerWeek * minutesPerIg / 60;
    const fbWeek = facebookClips * minutesPerFb / 60 / weeks;
    const tiktokWeek = tiktokPerWeek * minutesPerTiktok / 60;
    const contentWeek = youtubeWeek + igWeek + fbWeek + tiktokWeek + communityHours;
    const servicesWeek = editingWeek + mentorWeek + collabWeek;
    const totalWeek = servicesWeek + contentWeek + salesHours + adminHours;
    const revenue = packages * packPrice + mentorSessions * mentorPrice + collabs * collabPrice;
    return { videos, editingMonth, editingWeek, mentorWeek, collabWeek, youtubeWeek, igWeek, fbWeek, tiktokWeek, contentWeek, servicesWeek, totalWeek, revenue, buffer: capacity - totalWeek, fbPerWeek: facebookClips / weeks, igPerMonth: igPerWeek * weeks, tiktokPerMonth: tiktokPerWeek * weeks };
  }, [packages, packPrice, videosPerPack, minutesPerVideo, revisionHoursMonth, mentorSessions, mentorPrice, mentorHours, collabs, collabPrice, collabHours, travelHours, youtubeVideos, youtubeHours, igPerWeek, minutesPerIg, facebookClips, minutesPerFb, tiktokPerWeek, minutesPerTiktok, communityHours, salesHours, adminHours, capacity]);

  const input = (label, value, set, min = 0, max = 100, step = 1, suffix = '') => (
    <label className="field">
      <span>{label}</span>
      <div className="input-wrap"><input type="number" min={min} max={max} step={step} value={value} onChange={(e) => set(Math.min(max, Math.max(min, Number(e.target.value) || 0)))} /><small>{suffix}</small></div>
    </label>
  );

  const bar = (label, hours, color) => (
    <div className="bar-row" key={label}>
      <div className="bar-label"><span>{label}</span><b>{num(hours)} h/sem</b></div>
      <div className="track"><div className="fill" style={{ width: `${Math.max(0, Math.min(100, capacity > 0 ? hours / capacity * 100 : 0))}%`, background: color }} /></div>
    </div>
  );

  return (
    <main className="app-shell">
      <style>{styles}</style>
      <header className="topbar">
        <div>
          <div className="eyebrow">PLAN OPERATIVO · 30 DÍAS</div>
          <h1>SAMI <span>TRIPS</span></h1>
          <p>Plan de ventas, entrega de servicios y creación de contenido.</p>
        </div>
        <div className="status-pill">MODELO EDITABLE</div>
      </header>

      <section className="hero-grid">
        <article className="hero-card revenue-card">
          <span className="eyebrow">INGRESO BRUTO MENSUAL OBJETIVO</span>
          <strong>{money(calc.revenue)}</strong>
          <p>Antes de transporte, producción, impuestos y otros gastos.</p>
        </article>
        <article className="hero-card">
          <span className="eyebrow">VIDEOS PARA CLIENTES</span>
          <strong>{calc.videos}</strong>
          <p>{num(calc.videos / weeks, 1)} videos por semana en promedio.</p>
        </article>
        <article className="hero-card">
          <span className="eyebrow">CARGA SEMANAL ESTIMADA</span>
          <strong>{num(calc.totalWeek)} <em>h</em></strong>
          <p>De {capacity} horas disponibles.</p>
        </article>
        <article className={`hero-card ${calc.buffer >= 0 ? 'buffer-card' : 'warning-card'}`}>
          <span className="eyebrow">MARGEN DISPONIBLE</span>
          <strong>{num(calc.buffer)} <em>h</em></strong>
          <p>{calc.buffer >= 0 ? 'Para imprevistos, revisiones o viajes.' : 'El plan supera tu capacidad semanal.'}</p>
        </article>
      </section>

      <section className="section">
        <div className="section-heading"><div><span className="eyebrow">01 / OBJETIVOS COMERCIALES</span><h2>Qué vender cada mes</h2></div><p>Modifica los valores y observa cómo cambian los ingresos.</p></div>
        <div className="sales-grid">
          <article className="panel sales-panel green-accent">
            <div className="panel-top"><span className="number">01</span><span className="tag">SERVICIO</span></div>
            <h3>Paquetes de edición</h3><p className="big-price">{money(packPrice)} <small>por paquete</small></p>
            <div className="mini-summary"><b>{packages} paquetes</b><span>× {videosPerPack} videos = {calc.videos} videos/mes</span></div>
            <div className="fields-grid">
              {input('Paquetes al mes', packages, setPackages, 0, 20)}
              {input('Precio del paquete', packPrice, setPackPrice, 0, 5000, 5, 'USD')}
              {input('Videos por paquete', videosPerPack, setVideosPerPack, 1, 30)}
              {input('Minutos por video', minutesPerVideo, setMinutesPerVideo, 15, 300, 5, 'min')}
              {input('Revisiones / control mensual', revisionHoursMonth, setRevisionHoursMonth, 0, 30, 0.5, 'h')}
            </div>
            <p className="note">Supuesto: el cliente entrega el material; edición estándar, subtítulos, música, color y una ronda de ajustes. No incluye grabación.</p>
          </article>
          <article className="panel sales-panel blue-accent">
            <div className="panel-top"><span className="number">02</span><span className="tag">SERVICIO</span></div>
            <h3>Mentorías individuales</h3><p className="big-price">{money(mentorPrice)} <small>por sesión</small></p>
            <div className="mini-summary"><b>{mentorSessions} mentoría(s)</b><span>Diagnóstico + sesión + plan y seguimiento</span></div>
            <div className="fields-grid">
              {input('Sesiones al mes', mentorSessions, setMentorSessions, 0, 20)}
              {input('Precio por sesión', mentorPrice, setMentorPrice, 0, 5000, 5, 'USD')}
              {input('Horas totales por sesión', mentorHours, setMentorHours, 0.5, 12, 0.5, 'h')}
            </div>
            <p className="note">Base: 90 minutos de reunión + preparación + documento y seguimiento. El tiempo se promedia entre 4,33 semanas.</p>
          </article>
          <article className="panel sales-panel gold-accent">
            <div className="panel-top"><span className="number">03</span><span className="tag">COLABORACIONES</span></div>
            <h3>Colaboraciones con marcas</h3><p className="big-price">{money(collabPrice)} <small>por colaboración</small></p>
            <div className="mini-summary"><b>{collabs} colaboraciones</b><span>Producción, publicación y presencia de marca</span></div>
            <div className="fields-grid">
              {input('Colaboraciones al mes', collabs, setCollabs, 0, 20)}
              {input('Precio por colaboración', collabPrice, setCollabPrice, 0, 10000, 5, 'USD')}
              {input('Producción por colaboración', collabHours, setCollabHours, 0.5, 40, 0.5, 'h')}
              {input('Traslado por colaboración', travelHours, setTravelHours, 0, 40, 0.5, 'h')}
            </div>
            <p className="note">Base: planificación, coordinación, grabación, edición, publicación y reporte. Ajusta el traslado según el destino real.</p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-heading"><div><span className="eyebrow">02 / CARGA DE TRABAJO</span><h2>Cuánto tiempo representa</h2></div><p>Promedio semanal calculado a partir de tus objetivos mensuales.</p></div>
        <div className="work-grid">
          <article className="panel">
            <h3>Trabajo para clientes</h3>
            {bar('Editar paquetes de video', calc.editingWeek, '#258b65')}
            {bar('Preparar y dar mentorías', calc.mentorWeek, '#4b8fca')}
            {bar('Producir colaboraciones', calc.collabWeek, '#c29345')}
            <div className="subtotal"><span>Total servicios</span><b>{num(calc.servicesWeek)} h/sem</b></div>
          </article>
          <article className="panel">
            <h3>Crear contenido para Sami Trips</h3>
            {bar('YouTube: grabar + editar', calc.youtubeWeek, '#a18a57')}
            {bar('Instagram: publicaciones', calc.igWeek, '#b16a86')}
            {bar('Facebook: recortes', calc.fbWeek, '#4b8fca')}
            {bar('TikTok: republicar', calc.tiktokWeek, '#777777')}
            {bar('Comunidad y métricas', communityHours, '#8a9b65')}
            <div className="subtotal"><span>Total Sami Trips</span><b>{num(calc.contentWeek)} h/sem</b></div>
          </article>
        </div>
        <article className="panel total-panel">
          <div><span className="eyebrow">DISTRIBUCIÓN SEMANAL</span><h3>La semana completa</h3><p>Incluye prospección, entregas, contenido y administración.</p></div>
          <div className="total-bars">
            {bar('Buscar dinero: contactar, propuestas y seguimiento', salesHours, '#d7b25e')}
            {bar('Trabajar servicios y colaboraciones', calc.servicesWeek, '#258b65')}
            {bar('Crear y distribuir Sami Trips', calc.contentWeek, '#4b8fca')}
            {bar('Administración y organización', adminHours, '#8b8270')}
          </div>
          <div className="note-box"><b>Objetivo de prospección semanal:</b> contacta 10 prospectos nuevos (negocios y marcas) y realiza 5 seguimientos. Registra nombre, contacto, fecha y próximo paso.</div>
          <div className="capacity-line"><span>Capacidad semanal</span><b>{num(calc.totalWeek)} h usadas / {capacity} h disponibles</b></div>
          <div className="capacity-track"><div className={`capacity-fill ${calc.buffer < 0 ? 'over' : ''}`} style={{ width: `${Math.min(100, Math.max(0, calc.totalWeek / Math.max(1, capacity) * 100))}%` }} /></div>
          {calc.buffer < 0 && <p className="alert">Reduce entregables, aumenta el tiempo disponible o mueve tareas. No planifiques por encima de tu capacidad.</p>}
          <div className="fields-grid capacity-input">{input('Horas disponibles por semana', capacity, setCapacity, 5, 60, 1, 'h')}{input('Horas de prospección por semana', salesHours, setSalesHours, 0, 20, 0.5, 'h')}{input('Administración por semana', adminHours, setAdminHours, 0, 10, 0.5, 'h')}{input('Comunidad y métricas por semana', communityHours, setCommunityHours, 0, 10, 0.25, 'h')}</div>
        </article>
      </section>

      <section className="section">
        <div className="section-heading"><div><span className="eyebrow">03 / CALENDARIO DE CONTENIDO</span><h2>Qué debes publicar</h2></div><p>El contenido de cada plataforma debe reutilizar el material madre, no producirse desde cero.</p></div>
        <div className="deliverables-grid">
          <article className="deliverable"><span className="platform">YOUTUBE</span><strong>{youtubeVideos}</strong><b>videos al mes</b><p>Un video cada dos semanas. Cada uno contempla aproximadamente {num(youtubeHours)} horas entre preparación, grabación y edición.</p><div className="fields-grid">{input('Videos al mes', youtubeVideos, setYoutubeVideos, 0, 12)}{input('Horas por video completo', youtubeHours, setYoutubeHours, 1, 80, 0.5, 'h')}</div></article>
          <article className="deliverable"><span className="platform">INSTAGRAM</span><strong>{num(calc.igPerMonth, 0)}</strong><b>publicaciones al mes</b><p>Dos publicaciones por semana. Las colaboraciones pueden contar dentro de esta frecuencia.</p><div className="fields-grid">{input('Publicaciones por semana', igPerWeek, setIgPerWeek, 0, 14)}{input('Tiempo por publicación', minutesPerIg, setMinutesPerIg, 5, 180, 5, 'min')}</div></article>
          <article className="deliverable"><span className="platform">FACEBOOK</span><strong>{facebookClips}</strong><b>recortes al mes</b><p>Alrededor de {num(calc.fbPerWeek, 1)} recortes por semana. Se extraen de los videos largos y del material de viaje.</p><div className="fields-grid">{input('Recortes al mes', facebookClips, setFacebookClips, 0, 100)}{input('Tiempo por recorte', minutesPerFb, setMinutesPerFb, 3, 90, 1, 'min')}</div></article>
          <article className="deliverable"><span className="platform">TIKTOK</span><strong>{num(calc.tiktokPerMonth, 0)}</strong><b>republicaciones al mes</b><p>Reutiliza los videos verticales de Instagram; ajusta portada, texto y descripción, sin reeditar desde cero.</p><div className="fields-grid">{input('Republicaciones por semana', tiktokPerWeek, setTiktokPerWeek, 0, 14)}{input('Tiempo por republicación', minutesPerTiktok, setMinutesPerTiktok, 3, 90, 1, 'min')}</div></article>
        </div>
      </section>

      <section className="section">
        <div className="section-heading"><div><span className="eyebrow">04 / RITMO SEMANAL</span><h2>Calendario sugerido</h2></div><p>Bloques orientativos; las semanas con grabación o mentoría pueden variar.</p></div>
        <div className="week-grid">
          <div className="day"><b>LUNES</b><p>Prospección y mensajes comerciales.</p><p>Edición de videos para clientes.</p><p>Primer lote de recortes de Facebook.</p></div>
          <div className="day"><b>MARTES</b><p>Edición de un video de YouTube.</p><p>Continuar paquete de cliente.</p><p>Seguimiento a prospectos.</p></div>
          <div className="day"><b>MIÉRCOLES</b><p>Prospección y seguimiento.</p><p>Edición de clientes.</p><p>Publicación de Instagram y TikTok.</p></div>
          <div className="day"><b>JUEVES</b><p>Bloque de colaboración: coordinación, grabación o edición.</p><p>Propuestas y seguimiento a marcas.</p></div>
          <div className="day"><b>VIERNES</b><p>Edición de YouTube y videos para clientes.</p><p>Segundo lote de recortes para Facebook.</p><p>Revisión de entregas.</p></div>
          <div className="day"><b>SÁBADO</b><p>Grabación de Sami Trips o salida de producción.</p><p>Publicación de Instagram y TikTok.</p><p>Mentoría en la semana que corresponda.</p></div>
        </div>
        <div className="note-box"><b>Cómo se distribuye lo que no ocurre cada semana:</b> dos colaboraciones al mes equivalen a una cada dos semanas; una mentoría mensual se concentra en una sola semana. YouTube se publica cada dos semanas. El promedio semanal sirve para reservar capacidad, pero el calendario real debe mover horas en las semanas de grabación.</div>
      </section>

      <section className="section">
        <div className="section-heading"><div><span className="eyebrow">05 / PRODUCCIÓN Y CONTROL</span><h2>Reglas para no saturarte</h2></div></div>
        <div className="rules-grid">
          <div className="rule"><b>01 · Edición por lotes</b><p>Con dos paquetes al mes debes entregar 16 videos: aproximadamente cuatro por semana. Reserva un bloque fijo de edición y trabaja por lotes, no saltes entre videos constantemente.</p></div>
          <div className="rule"><b>02 · Un material, varias plataformas</b><p>Los dos videos de YouTube alimentan recortes de Facebook. Los videos verticales de Instagram se republican en TikTok. Evita producir cada plataforma por separado.</p></div>
          <div className="rule"><b>03 · Colaboraciones con límites</b><p>Los tiempos de colaboración incluyen coordinación, grabación, edición y publicación. Añade los desplazamientos reales si la marca queda lejos; no asumas que viajar es gratis en tiempo o dinero.</p></div>
          <div className="rule"><b>04 · Protección del flujo de caja</b><p>Cobra anticipos para reservar grabaciones o iniciar paquetes. No aceptes intercambios como sustituto de dinero cuando necesitas ingresos para gastos básicos.</p></div>
        </div>
      </section>

      <footer className="footer"><span>SAMI TRIPS · PLAN OPERATIVO</span><span>Revisa los números cada domingo y ajusta los tiempos con datos reales.</span></footer>
    </main>
  );
}

const styles = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#f5efd8;background:#242219;font-synthesis:none}*{box-sizing:border-box}body{margin:0;background:#242219}.app-shell{max-width:1320px;margin:0 auto;padding:34px 28px 48px}.topbar{display:flex;justify-content:space-between;align-items:flex-start;gap:24px;padding:14px 0 32px;border-bottom:1px solid #514b3b}.eyebrow{font-size:11px;font-weight:700;letter-spacing:1.8px;color:#c9b985}.topbar h1{font-family:Manrope,sans-serif;font-size:42px;letter-spacing:2px;margin:7px 0 2px;font-weight:800}.topbar h1 span{color:#d6bf7d}.topbar p,.section-heading p{color:#c1baa5;margin:5px 0 0}.status-pill,.tag{border:1px solid #74694c;color:#e8d9a7;border-radius:100px;padding:7px 11px;font-size:10px;letter-spacing:1px;font-weight:700}.hero-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:13px;margin:24px 0 42px}.hero-card{border:1px solid #514b3b;background:#302d24;border-radius:15px;padding:20px;min-height:132px}.hero-card strong{display:block;font:800 32px Manrope,sans-serif;margin:12px 0 4px}.hero-card strong em{font-size:16px;font-style:normal;color:#c9b985}.hero-card p{margin:0;color:#bfb8a5;font-size:12px}.revenue-card{background:#34382b;border-color:#68734f}.revenue-card strong{color:#c9d59d;font-size:36px}.buffer-card strong{color:#b5cf9a}.warning-card{border-color:#9a594a;background:#3a2b26}.warning-card strong{color:#f0a18a}.section{margin:40px 0}.section-heading{display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:17px}.section-heading h2{font:700 25px Manrope,sans-serif;margin:7px 0 0}.section-heading p{font-size:12px;max-width:460px;text-align:right}.sales-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.panel,.deliverable,.day,.rule{background:#302d24;border:1px solid #514b3b;border-radius:15px;padding:20px}.sales-panel{border-top:3px solid #258b65}.blue-accent{border-top-color:#4b8fca}.gold-accent{border-top-color:#c29345}.panel-top{display:flex;justify-content:space-between;align-items:center}.number{font:700 12px Manrope;color:#c9b985}.panel h3,.deliverable h3{font:700 18px Manrope;margin:12px 0 6px}.big-price{font:800 27px Manrope;margin:7px 0;color:#d7c58e}.big-price small{font:500 12px 'DM Sans';color:#bdb59f}.mini-summary{display:flex;flex-direction:column;gap:3px;margin:12px 0 16px;padding:10px 12px;border-radius:9px;background:#25241e;color:#d9d0b7;font-size:12px}.mini-summary span{color:#aaa38f}.fields-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:12px}.field{display:flex;flex-direction:column;gap:6px;color:#bdb59f;font-size:11px}.input-wrap{display:flex;align-items:center;background:#24231d;border:1px solid #5a5444;border-radius:8px;padding:0 9px}.input-wrap input{width:100%;min-width:0;background:transparent;border:0;color:#f5efd8;padding:9px 0;font:600 13px 'DM Sans';outline:none}.input-wrap small{font-size:10px;color:#9b927c;white-space:nowrap}.note{font-size:11px;line-height:1.55;color:#a9a18d;margin:14px 0 0}.work-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}.panel h3{margin-top:0}.bar-row{margin:17px 0}.bar-label{display:flex;justify-content:space-between;gap:10px;margin-bottom:7px;color:#e6dec8;font-size:12px}.bar-label b{white-space:nowrap;color:#cfc4a5}.track,.capacity-track{height:9px;border-radius:10px;background:#4b473c;overflow:hidden}.fill,.capacity-fill{height:100%;border-radius:10px;transition:width .2s}.subtotal{display:flex;justify-content:space-between;border-top:1px solid #514b3b;padding-top:13px;margin-top:18px;color:#c9b985;font-size:12px}.total-panel{margin-top:14px;display:grid;grid-template-columns:0.75fr 1.25fr;gap:28px;align-items:center}.total-panel h3{margin:8px 0 4px}.total-panel p{color:#aaa38f;font-size:12px}.total-bars .bar-row{margin:12px 0}.capacity-line{display:flex;justify-content:space-between;gap:12px;margin:14px 0 8px;font-size:12px;color:#c9b985}.capacity-fill{background:#7caa70}.capacity-fill.over{background:#c56e56}.capacity-input{grid-column:1/-1;margin-top:18px}.alert{color:#f0a18a!important}.deliverables-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:13px}.deliverable{padding:17px}.platform{display:inline-block;font-size:10px;font-weight:700;letter-spacing:1.5px;color:#d6bf7d}.deliverable strong{display:block;font:800 30px Manrope;margin:13px 0 0}.deliverable>b{font-size:12px;color:#d9d0b7}.deliverable p{font-size:11px;line-height:1.55;color:#aaa38f;min-height:53px}.deliverable .fields-grid{grid-template-columns:1fr}.week-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.day b{font-size:11px;letter-spacing:1.5px;color:#d8c58d}.day p{font-size:12px;line-height:1.45;color:#d9d0b7;margin:12px 0 0;padding-left:10px;border-left:2px solid #6d654e}.note-box{background:#353329;border:1px solid #73674a;border-radius:12px;padding:15px 17px;margin-top:14px;font-size:12px;line-height:1.6;color:#c7bea6}.note-box b{color:#eee2bc}.rules-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}.rule b{color:#d8c58d;font-size:13px}.rule p{color:#c2baa5;font-size:12px;line-height:1.6;margin-bottom:0}.footer{border-top:1px solid #514b3b;padding-top:20px;margin-top:40px;display:flex;justify-content:space-between;gap:16px;color:#918973;font-size:10px;letter-spacing:.6px}.footer span:last-child{letter-spacing:0;text-align:right}@media(max-width:950px){.hero-grid{grid-template-columns:repeat(2,1fr)}.sales-grid{grid-template-columns:1fr}.deliverables-grid{grid-template-columns:repeat(2,1fr)}.total-panel{grid-template-columns:1fr}}@media(max-width:620px){.app-shell{padding:22px 14px 36px}.topbar{display:block}.status-pill{display:inline-block;margin-top:15px}.topbar h1{font-size:34px}.hero-grid{grid-template-columns:repeat(2,1fr);gap:8px}.hero-card{padding:14px;min-height:120px}.hero-card strong{font-size:26px}.section-heading{display:block}.section-heading p{text-align:left;margin-top:8px}.work-grid,.deliverables-grid,.week-grid,.rules-grid{grid-template-columns:1fr}.fields-grid{grid-template-columns:1fr 1fr}.footer{display:block}.footer span{display:block;margin:6px 0}.footer span:last-child{text-align:left}}
`;
