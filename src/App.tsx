import { useEffect, useMemo, useState } from 'react';

const money = (n: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Number.isFinite(n) ? n : 0);

const num = (n: number, digits = 1) => Number(n || 0).toFixed(digits);

const STORAGE_KEY = 'sami-trips-plan-v1';

interface PlanState {
  packages: number;
  packPrice: number;
  videosPerPack: number;
  minutesPerVideo: number;
  revisionHoursMonth: number;
  mentorSessions: number;
  mentorPrice: number;
  mentorHours: number;
  collabs: number;
  collabPrice: number;
  collabHours: number;
  travelHours: number;
  youtubeVideos: number;
  youtubeHours: number;
  igPerWeek: number;
  minutesPerIg: number;
  facebookClips: number;
  minutesPerFb: number;
  tiktokPerWeek: number;
  minutesPerTiktok: number;
  communityHours: number;
  salesHours: number;
  adminHours: number;
  capacity: number;
  editingHoursWeek: number;
}

const DEFAULT_STATE: PlanState = {
  packages: 2,
  packPrice: 150,
  videosPerPack: 8,
  minutesPerVideo: 67.5,
  revisionHoursMonth: 2,
  mentorSessions: 1,
  mentorPrice: 100,
  mentorHours: 2.5,
  collabs: 2,
  collabPrice: 100,
  collabHours: 6,
  travelHours: 1,
  youtubeVideos: 2,
  youtubeHours: 12,
  igPerWeek: 2,
  minutesPerIg: 45,
  facebookClips: 30,
  minutesPerFb: 12,
  tiktokPerWeek: 2,
  minutesPerTiktok: 15,
  communityHours: 0.5,
  salesHours: 4,
  adminHours: 1,
  capacity: 25,
  editingHoursWeek: 9,
};

function loadInitialState(): PlanState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PlanState>;
    const merged: PlanState = { ...DEFAULT_STATE };
    (Object.keys(DEFAULT_STATE) as Array<keyof PlanState>).forEach((key) => {
      const val = parsed[key];
      if (typeof val === 'number' && Number.isFinite(val)) {
        merged[key] = val;
      }
    });
    if (merged.minutesPerVideo === 66) {
      merged.minutesPerVideo = DEFAULT_STATE.minutesPerVideo;
    }
    return merged;
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [initial] = useState<PlanState>(() => loadInitialState());

  const [packages, setPackages] = useState(initial.packages);
  const [packPrice, setPackPrice] = useState(initial.packPrice);
  const [videosPerPack, setVideosPerPack] = useState(initial.videosPerPack);
  const [minutesPerVideo, setMinutesPerVideo] = useState(initial.minutesPerVideo);
  const [revisionHoursMonth, setRevisionHoursMonth] = useState(initial.revisionHoursMonth);
  const [mentorSessions, setMentorSessions] = useState(initial.mentorSessions);
  const [mentorPrice, setMentorPrice] = useState(initial.mentorPrice);
  const [mentorHours, setMentorHours] = useState(initial.mentorHours);
  const [collabs, setCollabs] = useState(initial.collabs);
  const [collabPrice, setCollabPrice] = useState(initial.collabPrice);
  const [collabHours, setCollabHours] = useState(initial.collabHours);
  const [travelHours, setTravelHours] = useState(initial.travelHours);
  const [youtubeVideos, setYoutubeVideos] = useState(initial.youtubeVideos);
  const [youtubeHours, setYoutubeHours] = useState(initial.youtubeHours);
  const [igPerWeek, setIgPerWeek] = useState(initial.igPerWeek);
  const [minutesPerIg, setMinutesPerIg] = useState(initial.minutesPerIg);
  const [facebookClips, setFacebookClips] = useState(initial.facebookClips);
  const [minutesPerFb, setMinutesPerFb] = useState(initial.minutesPerFb);
  const [tiktokPerWeek, setTiktokPerWeek] = useState(initial.tiktokPerWeek);
  const [minutesPerTiktok, setMinutesPerTiktok] = useState(initial.minutesPerTiktok);
  const [communityHours, setCommunityHours] = useState(initial.communityHours);
  const [salesHours, setSalesHours] = useState(initial.salesHours);
  const [adminHours, setAdminHours] = useState(initial.adminHours);
  const [capacity, setCapacity] = useState(initial.capacity);
  const [editingHoursWeek] = useState(initial.editingHoursWeek);
  const weeks = 4.33;

  useEffect(() => {
    try {
      const state: PlanState = {
        packages,
        packPrice,
        videosPerPack,
        minutesPerVideo,
        revisionHoursMonth,
        mentorSessions,
        mentorPrice,
        mentorHours,
        collabs,
        collabPrice,
        collabHours,
        travelHours,
        youtubeVideos,
        youtubeHours,
        igPerWeek,
        minutesPerIg,
        facebookClips,
        minutesPerFb,
        tiktokPerWeek,
        minutesPerTiktok,
        communityHours,
        salesHours,
        adminHours,
        capacity,
        editingHoursWeek,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota or private mode errors
    }
  }, [
    packages,
    packPrice,
    videosPerPack,
    minutesPerVideo,
    revisionHoursMonth,
    mentorSessions,
    mentorPrice,
    mentorHours,
    collabs,
    collabPrice,
    collabHours,
    travelHours,
    youtubeVideos,
    youtubeHours,
    igPerWeek,
    minutesPerIg,
    facebookClips,
    minutesPerFb,
    tiktokPerWeek,
    minutesPerTiktok,
    communityHours,
    salesHours,
    adminHours,
    capacity,
    editingHoursWeek,
  ]);

  const calc = useMemo(() => {
    const videos = packages * videosPerPack;
    const editingMonth = videos * (minutesPerVideo / 60) + revisionHoursMonth;
    const editingWeekAvg = editingMonth / weeks;
    const editingWeek = packages > 0 ? editingHoursWeek : 0;
    const mentorWeek = (mentorSessions * mentorHours) / weeks;
    const collabWeek = (collabs * (collabHours + travelHours)) / weeks;
    const youtubeWeek = (youtubeVideos * youtubeHours) / weeks;
    const igWeek = (igPerWeek * minutesPerIg) / 60;
    const fbWeek = (facebookClips * minutesPerFb) / 60 / weeks;
    const tiktokWeek = (tiktokPerWeek * minutesPerTiktok) / 60;
    const contentWeek = youtubeWeek + igWeek + fbWeek + tiktokWeek + communityHours;
    const servicesWeek = editingWeek + mentorWeek + collabWeek;
    const totalWeek = servicesWeek + contentWeek + salesHours + adminHours;
    const revenue = packages * packPrice + mentorSessions * mentorPrice + collabs * collabPrice;
    return {
      videos,
      editingMonth,
      editingWeekAvg,
      editingWeek,
      mentorWeek,
      collabWeek,
      youtubeWeek,
      igWeek,
      fbWeek,
      tiktokWeek,
      contentWeek,
      servicesWeek,
      totalWeek,
      revenue,
      buffer: capacity - totalWeek,
      fbPerWeek: facebookClips / weeks,
      igPerMonth: igPerWeek * weeks,
      tiktokPerMonth: tiktokPerWeek * weeks,
    };
  }, [
    packages,
    packPrice,
    videosPerPack,
    minutesPerVideo,
    revisionHoursMonth,
    mentorSessions,
    mentorPrice,
    mentorHours,
    collabs,
    collabPrice,
    collabHours,
    travelHours,
    youtubeVideos,
    youtubeHours,
    igPerWeek,
    minutesPerIg,
    facebookClips,
    minutesPerFb,
    tiktokPerWeek,
    minutesPerTiktok,
    communityHours,
    salesHours,
    adminHours,
    capacity,
    editingHoursWeek,
  ]);

  const input = (
    label: string,
    value: number,
    set: (val: number) => void,
    min = 0,
    max = 100,
    step = 1,
    suffix = '',
  ) => (
    <label className="field">
      <span>{label}</span>
      <div className="input-wrap">
        <input
          type="number"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => set(Math.min(max, Math.max(min, Number(e.target.value) || 0)))}
        />
        <small>{suffix}</small>
      </div>
    </label>
  );

  const bar = (label: string, hours: number, color: string) => (
    <div className="bar-row" key={label}>
      <div className="bar-label">
        <span>{label}</span>
        <b>{num(hours)} h/sem</b>
      </div>
      <div className="track">
        <div
          className="fill"
          style={{
            width: `${Math.max(0, Math.min(100, capacity > 0 ? (hours / capacity) * 100 : 0))}%`,
            background: color,
          }}
        />
      </div>
    </div>
  );

  return (
    <main className="app-shell">
      <header className="topbar">
        <div>
          <div className="eyebrow">PLAN OPERATIVO · 30 DÍAS</div>
          <h1>
            SAMI <span>TRIPS</span>
          </h1>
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
          <strong>
            {num(calc.totalWeek)} <em>h</em>
          </strong>
          <p>De {capacity} horas disponibles.</p>
        </article>
        <article className={`hero-card ${calc.buffer >= 0 ? 'buffer-card' : 'warning-card'}`}>
          <span className="eyebrow">MARGEN DISPONIBLE</span>
          <strong>
            {num(calc.buffer)} <em>h</em>
          </strong>
          <p>{calc.buffer >= 0 ? 'Para imprevistos, revisiones o viajes.' : 'El plan supera tu capacidad semanal.'}</p>
        </article>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">01 / OBJETIVOS COMERCIALES</span>
            <h2>Qué vender cada mes</h2>
          </div>
          <p>Modifica los valores y observa cómo cambian los ingresos.</p>
        </div>
        <div className="sales-grid">
          <article className="panel sales-panel green-accent">
            <div className="panel-top">
              <span className="number">01</span>
              <span className="tag">SERVICIO</span>
            </div>
            <h3>Paquetes de edición</h3>
            <p className="big-price">
              {money(packPrice)} <small>por paquete</small>
            </p>
            <div className="mini-summary">
              <b>{packages} paquetes</b>
              <span>
                × {videosPerPack} videos = {calc.videos} videos/mes · {num((videosPerPack * minutesPerVideo) / 60)} h/paq
              </span>
            </div>
            <div className="fields-grid">
              {input('Paquetes al mes', packages, setPackages, 0, 20)}
              {input('Precio del paquete', packPrice, setPackPrice, 0, 5000, 5, 'USD')}
              {input('Videos por paquete', videosPerPack, setVideosPerPack, 1, 30)}
              {input('Minutos por video', minutesPerVideo, setMinutesPerVideo, 15, 300, 0.5, 'min')}
              {input('Revisiones / control mensual', revisionHoursMonth, setRevisionHoursMonth, 0, 30, 0.5, 'h')}
            </div>
            <p className="note">
              Supuesto: el cliente entrega el material; edición estándar, subtítulos, música, color y una ronda de
              ajustes. No incluye grabación.
            </p>
          </article>
          <article className="panel sales-panel blue-accent">
            <div className="panel-top">
              <span className="number">02</span>
              <span className="tag">SERVICIO</span>
            </div>
            <h3>Mentorías individuales</h3>
            <p className="big-price">
              {money(mentorPrice)} <small>por sesión</small>
            </p>
            <div className="mini-summary">
              <b>{mentorSessions} mentoría(s)</b>
              <span>Diagnóstico + sesión + plan y seguimiento</span>
            </div>
            <div className="fields-grid">
              {input('Sesiones al mes', mentorSessions, setMentorSessions, 0, 20)}
              {input('Precio por sesión', mentorPrice, setMentorPrice, 0, 5000, 5, 'USD')}
              {input('Horas totales por sesión', mentorHours, setMentorHours, 0.5, 12, 0.5, 'h')}
            </div>
            <p className="note">
              Base: 90 minutos de reunión + preparación + documento y seguimiento. El tiempo se promedia entre 4,33
              semanas.
            </p>
          </article>
          <article className="panel sales-panel gold-accent">
            <div className="panel-top">
              <span className="number">03</span>
              <span className="tag">COLABORACIONES</span>
            </div>
            <h3>Colaboraciones con marcas</h3>
            <p className="big-price">
              {money(collabPrice)} <small>por colaboración</small>
            </p>
            <div className="mini-summary">
              <b>{collabs} colaboraciones</b>
              <span>Producción, publicación y presencia de marca</span>
            </div>
            <div className="fields-grid">
              {input('Colaboraciones al mes', collabs, setCollabs, 0, 20)}
              {input('Precio por colaboración', collabPrice, setCollabPrice, 0, 10000, 5, 'USD')}
              {input('Producción por colaboración', collabHours, setCollabHours, 0.5, 40, 0.5, 'h')}
              {input('Traslado por colaboración', travelHours, setTravelHours, 0, 40, 0.5, 'h')}
            </div>
            <p className="note">
              Base: planificación, coordinación, grabación, edición, publicación y reporte. Ajusta el traslado según el
              destino real.
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">02 / CARGA DE TRABAJO</span>
            <h2>Cuánto tiempo representa</h2>
          </div>
          <p>Promedio semanal calculado a partir de tus objetivos mensuales.</p>
        </div>
        <div className="work-grid">
          <article className="panel">
            <h3>Trabajo para clientes</h3>
            {bar('Editar paquetes de video', calc.editingWeek, '#258b65')}
            {bar('Preparar y dar mentorías', calc.mentorWeek, '#4b8fca')}
            {bar('Producir colaboraciones', calc.collabWeek, '#c29345')}
            <div className="subtotal">
              <span>Total servicios</span>
              <b>{num(calc.servicesWeek)} h/sem</b>
            </div>
            <p className="note">
              Bloque semanal de edición fijado en {num(calc.editingWeek)} h/sem (promedio mensual según sección 01:{' '}
              {num(calc.editingWeekAvg)} h/sem · {num(calc.editingMonth)} h/mes).
            </p>
          </article>
          <article className="panel">
            <h3>Crear contenido para Sami Trips</h3>
            {bar('YouTube: grabar + editar', calc.youtubeWeek, '#a18a57')}
            {bar('Instagram: publicaciones', calc.igWeek, '#b16a86')}
            {bar('Facebook: recortes', calc.fbWeek, '#4b8fca')}
            {bar('TikTok: republicar', calc.tiktokWeek, '#777777')}
            {bar('Comunidad y métricas', communityHours, '#8a9b65')}
            <div className="subtotal">
              <span>Total Sami Trips</span>
              <b>{num(calc.contentWeek)} h/sem</b>
            </div>
          </article>
        </div>
        <article className="panel total-panel">
          <div>
            <span className="eyebrow">DISTRIBUCIÓN SEMANAL</span>
            <h3>La semana completa</h3>
            <p>Incluye prospección, entregas, contenido y administración.</p>
          </div>
          <div className="total-bars">
            {bar('Buscar dinero: contactar, propuestas y seguimiento', salesHours, '#d7b25e')}
            {bar('Trabajar servicios y colaboraciones', calc.servicesWeek, '#258b65')}
            {bar('Crear y distribuir Sami Trips', calc.contentWeek, '#4b8fca')}
            {bar('Administración y organización', adminHours, '#8b8270')}
          </div>
          <div className="note-box">
            <b>Objetivo de prospección semanal:</b> contacta 10 prospectos nuevos (negocios y marcas) y realiza 5
            seguimientos. Registra nombre, contacto, fecha y próximo paso.
          </div>
          <div className="capacity-line">
            <span>Capacidad semanal</span>
            <b>
              {num(calc.totalWeek)} h usadas / {capacity} h disponibles
            </b>
          </div>
          <div className="capacity-track">
            <div
              className={`capacity-fill ${calc.buffer < 0 ? 'over' : ''}`}
              style={{ width: `${Math.min(100, Math.max(0, (calc.totalWeek / Math.max(1, capacity)) * 100))}%` }}
            />
          </div>
          {calc.buffer < 0 && (
            <p className="alert">
              Reduce entregables, aumenta el tiempo disponible o mueve tareas. No planifiques por encima de tu capacidad.
            </p>
          )}
          <div className="fields-grid capacity-input">
            {input('Horas disponibles por semana', capacity, setCapacity, 5, 60, 1, 'h')}
            {input('Horas de prospección por semana', salesHours, setSalesHours, 0, 20, 0.5, 'h')}
            {input('Administración por semana', adminHours, setAdminHours, 0, 10, 0.5, 'h')}
            {input('Comunidad y métricas por semana', communityHours, setCommunityHours, 0, 10, 0.25, 'h')}
          </div>
        </article>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">03 / CALENDARIO DE CONTENIDO</span>
            <h2>Qué debes publicar</h2>
          </div>
          <p>El contenido de cada plataforma debe reutilizar el material madre, no producirse desde cero.</p>
        </div>
        <div className="deliverables-grid">
          <article className="deliverable">
            <span className="platform">YOUTUBE</span>
            <strong>{youtubeVideos}</strong>
            <b>videos al mes</b>
            <p>
              Un video cada dos semanas. Cada uno contempla aproximadamente {num(youtubeHours)} horas entre preparación,
              grabación y edición.
            </p>
            <div className="fields-grid">
              {input('Videos al mes', youtubeVideos, setYoutubeVideos, 0, 12)}
              {input('Horas por video completo', youtubeHours, setYoutubeHours, 1, 80, 0.5, 'h')}
            </div>
          </article>
          <article className="deliverable">
            <span className="platform">INSTAGRAM</span>
            <strong>{num(calc.igPerMonth, 0)}</strong>
            <b>publicaciones al mes</b>
            <p>Dos publicaciones por semana. Las colaboraciones pueden contar dentro de esta frecuencia.</p>
            <div className="fields-grid">
              {input('Publicaciones por semana', igPerWeek, setIgPerWeek, 0, 14)}
              {input('Tiempo por publicación', minutesPerIg, setMinutesPerIg, 5, 180, 5, 'min')}
            </div>
          </article>
          <article className="deliverable">
            <span className="platform">FACEBOOK</span>
            <strong>{facebookClips}</strong>
            <b>recortes al mes</b>
            <p>
              Alrededor de {num(calc.fbPerWeek, 1)} recortes por semana. Se extraen de los videos largos y del material
              de viaje.
            </p>
            <div className="fields-grid">
              {input('Recortes al mes', facebookClips, setFacebookClips, 0, 100)}
              {input('Tiempo por recorte', minutesPerFb, setMinutesPerFb, 3, 90, 1, 'min')}
            </div>
          </article>
          <article className="deliverable">
            <span className="platform">TIKTOK</span>
            <strong>{num(calc.tiktokPerMonth, 0)}</strong>
            <b>republicaciones al mes</b>
            <p>
              Reutiliza los videos verticales de Instagram; ajusta portada, texto y descripción, sin reeditar desde
              cero.
            </p>
            <div className="fields-grid">
              {input('Republicaciones por semana', tiktokPerWeek, setTiktokPerWeek, 0, 14)}
              {input('Tiempo por republicación', minutesPerTiktok, setMinutesPerTiktok, 3, 90, 1, 'min')}
            </div>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">04 / RITMO SEMANAL</span>
            <h2>Calendario sugerido</h2>
          </div>
          <p>Bloques orientativos; las semanas con grabación o mentoría pueden variar.</p>
        </div>
        <div className="week-grid">
          <div className="day">
            <b>LUNES</b>
            <p>Prospección y mensajes comerciales.</p>
            <p>Edición de videos para clientes.</p>
            <p>Primer lote de recortes de Facebook.</p>
          </div>
          <div className="day">
            <b>MARTES</b>
            <p>Edición de un video de YouTube.</p>
            <p>Continuar paquete de cliente.</p>
            <p>Seguimiento a prospectos.</p>
          </div>
          <div className="day">
            <b>MIÉRCOLES</b>
            <p>Prospección y seguimiento.</p>
            <p>Edición de clientes.</p>
            <p>Publicación de Instagram y TikTok.</p>
          </div>
          <div className="day">
            <b>JUEVES</b>
            <p>Bloque de colaboración: coordinación, grabación o edición.</p>
            <p>Propuestas y seguimiento a marcas.</p>
          </div>
          <div className="day">
            <b>VIERNES</b>
            <p>Edición de YouTube y videos para clientes.</p>
            <p>Segundo lote de recortes para Facebook.</p>
            <p>Revisión de entregas.</p>
          </div>
          <div className="day">
            <b>SÁBADO</b>
            <p>Grabación de Sami Trips o salida de producción.</p>
            <p>Publicación de Instagram y TikTok.</p>
            <p>Mentoría en la semana que corresponda.</p>
          </div>
        </div>
        <div className="note-box">
          <b>Cómo se distribuye lo que no ocurre cada semana:</b> dos colaboraciones al mes equivalen a una cada dos
          semanas; una mentoría mensual se concentra en una sola semana. YouTube se publica cada dos semanas. El promedio
          semanal sirve para reservar capacidad, pero el calendario real debe mover horas en las semanas de grabación.
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">05 / PRODUCCIÓN Y CONTROL</span>
            <h2>Reglas para no saturarte</h2>
          </div>
        </div>
        <div className="rules-grid">
          <div className="rule">
            <b>01 · Edición por lotes</b>
            <p>
              Con dos paquetes al mes debes entregar 16 videos: aproximadamente cuatro por semana. Reserva un bloque
              fijo de edición y trabaja por lotes, no saltes entre videos constantemente.
            </p>
          </div>
          <div className="rule">
            <b>02 · Un material, varias plataformas</b>
            <p>
              Los dos videos de YouTube alimentan recortes de Facebook. Los videos verticales de Instagram se republican
              en TikTok. Evita producir cada plataforma por separado.
            </p>
          </div>
          <div className="rule">
            <b>03 · Colaboraciones con límites</b>
            <p>
              Los tiempos de colaboración incluyen coordinación, grabación, edición y publicación. Añade los
              desplazamientos reales si la marca queda lejos; no asumas que viajar es gratis en tiempo o dinero.
            </p>
          </div>
          <div className="rule">
            <b>04 · Protección del flujo de caja</b>
            <p>
              Cobra anticipos para reservar grabaciones o iniciar paquetes. No aceptes intercambios como sustituto de
              dinero cuando necesitas ingresos para gastos básicos.
            </p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <span>SAMI TRIPS · PLAN OPERATIVO</span>
        <span>Revisa los números cada domingo y ajusta los tiempos con datos reales.</span>
      </footer>
    </main>
  );
}
