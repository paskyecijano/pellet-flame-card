/*
 * Pellet Flame Card for Home Assistant
 * Any pellet stove with a climate entity. Everything else is optional.
 * https://github.com/paskyecijano/pellet-flame-card - MIT License
 */
(() => {
  const VERSION = "0.12.0";
  const TAG = "pellet-flame-card";

  // ------------------------------------------------------------------ texts

  const TEXT = {
    en: {
      off: ["Off", "Ready to light."],
      start: ["Starting", "Checking that everything is fine."],
      clean: ["Cleaning", "Emptying the burner."],
      load: ["Loading pellets", "The first pellets are falling."],
      ignite: ["Lighting", "Waiting for the flame."],
      stab: ["Stabilizing", "The flame is growing."],
      heat: ["Heating", "{d} to go."],
      low: ["Low flame", "Warm enough, burning at minimum."],
      idle: ["Standby", "Warm enough, it lights again when needed."],
      stop: ["Shutting down", "Burning what is left and cooling."],
      alarm: ["Alarm", "The stove has stopped. Check it."],
      offline: ["Not connected", "The stove does not answer."],
      reached: "Target reached, it will slow down.", lowPellet: "Running low on pellets.",
      missing: "Entity not found", ask_on: "Turn on?", ask_off: "Turn off?",
      now: "Now", stove: "Stove", room: "Room", target: "Target temperature",
      power: "Power", powerMax: "Maximum power", fan: "Fan", auto: "Auto", autoOn: "Automatic", burning: "Burning at {p} %", notBurning: "Not burning",
      smoke: "Smoke", extractor: "Smoke fan", pellet: "Pellets", usage: "Usage",
      chart: "Last 24 hours", chartHint: "Coloured while the stove was on", noData: "No history yet",
      onoff: "Turn on or off", less: "Lower", more: "Raise",
    },
    es: {
      off: ["Apagada", "Lista para encender."],
      start: ["Encendiendo", "Revisa que todo está bien."],
      clean: ["Limpiando", "Vacía el quemador."],
      load: ["Cargando pellets", "Caen los primeros pellets."],
      ignite: ["Prendiendo", "Esperando la llama."],
      stab: ["Estabilizando", "La llama va cogiendo fuerza."],
      heat: ["Calentando", "Faltan {d}."],
      low: ["Al mínimo", "Ya está a gusto, baja al mínimo."],
      idle: ["En espera", "Ya está a gusto, volverá a encender."],
      stop: ["Apagándose", "Quema lo que queda y se enfría."],
      alarm: ["Alarma", "Se ha parado. Revísala."],
      offline: ["Sin conexión", "La estufa no responde."],
      reached: "Ya ha llegado, bajará la potencia.", lowPellet: "Queda poco pellet.",
      missing: "No encuentro la entidad", ask_on: "¿Encender?", ask_off: "¿Apagar?",
      now: "Ahora", stove: "Estufa", room: "Habitación", target: "Temperatura pedida",
      power: "Potencia", powerMax: "Potencia máxima", fan: "Ventilador", auto: "Auto", autoOn: "Automático", burning: "Ahora quema al {p} %", notBurning: "Ahora no está quemando",
      smoke: "Humos", extractor: "Extractor", pellet: "Pellet", usage: "Uso",
      chart: "Últimas 24 horas", chartHint: "En color, el rato con la estufa encendida", noData: "Todavía no hay historial",
      onoff: "Encender o apagar", less: "Bajar", more: "Subir",
    },
    fr: {
      off: ["Éteint", "Prêt à démarrer."],
      start: ["Démarrage", "Vérification en cours."],
      clean: ["Nettoyage", "Le brûleur se vide."],
      load: ["Chargement", "Les premiers granulés tombent."],
      ignite: ["Allumage", "En attente de la flamme."],
      stab: ["Stabilisation", "La flamme grandit."],
      heat: ["En chauffe", "Encore {d}."],
      low: ["Au minimum", "Il fait bon, puissance minimale."],
      idle: ["En veille", "Il fait bon, il se rallumera au besoin."],
      stop: ["Extinction", "Le poêle refroidit."],
      alarm: ["Alarme", "Le poêle s'est arrêté. Vérifiez-le."],
      offline: ["Déconnecté", "Le poêle ne répond pas."],
      reached: "Température atteinte, il va ralentir.", lowPellet: "Bientôt plus de granulés.",
      missing: "Entité introuvable", ask_on: "Allumer ?", ask_off: "Éteindre ?",
      now: "Actuel", stove: "Poêle", room: "Pièce", target: "Température demandée",
      power: "Puissance", powerMax: "Puissance maximale", fan: "Ventilateur", auto: "Auto", autoOn: "Automatique", burning: "Puissance actuelle {p} %", notBurning: "Ne brûle pas",
      smoke: "Fumées", extractor: "Extracteur", pellet: "Granulés", usage: "Usage",
      chart: "Dernières 24 heures", chartHint: "En couleur, poêle allumé", noData: "Pas encore d'historique",
      onoff: "Allumer ou éteindre", less: "Baisser", more: "Monter",
    },
    it: {
      off: ["Spenta", "Pronta per l'accensione."],
      start: ["Avvio", "Controllo che sia tutto a posto."],
      clean: ["Pulizia", "Svuota il braciere."],
      load: ["Carico pellet", "Cadono i primi pellet."],
      ignite: ["Accensione", "In attesa della fiamma."],
      stab: ["Stabilizzazione", "La fiamma sta crescendo."],
      heat: ["Riscaldamento", "Mancano {d}."],
      low: ["Al minimo", "Temperatura raggiunta, va al minimo."],
      idle: ["In attesa", "Temperatura raggiunta, si riaccenderà."],
      stop: ["Spegnimento", "Brucia il resto e si raffredda."],
      alarm: ["Allarme", "La stufa si è fermata. Controllala."],
      offline: ["Non connessa", "La stufa non risponde."],
      reached: "Temperatura raggiunta, rallenterà.", lowPellet: "Il pellet sta finendo.",
      missing: "Entità non trovata", ask_on: "Accendere?", ask_off: "Spegnere?",
      now: "Ora", stove: "Stufa", room: "Stanza", target: "Temperatura richiesta",
      power: "Potenza", powerMax: "Potenza massima", fan: "Ventola", auto: "Auto", autoOn: "Automatico", burning: "Ora brucia al {p} %", notBurning: "Ora non brucia",
      smoke: "Fumi", extractor: "Estrattore", pellet: "Pellet", usage: "Utilizzo",
      chart: "Ultime 24 ore", chartHint: "A colori, quando la stufa era accesa", noData: "Ancora nessuno storico",
      onoff: "Accendere o spegnere", less: "Abbassa", more: "Alza",
    },
    de: {
      off: ["Aus", "Bereit zum Anzünden."],
      start: ["Startet", "Prüft, ob alles in Ordnung ist."],
      clean: ["Reinigung", "Der Brenntopf wird geleert."],
      load: ["Lädt Pellets", "Die ersten Pellets fallen."],
      ignite: ["Zündet", "Wartet auf die Flamme."],
      stab: ["Stabilisiert", "Die Flamme wächst."],
      heat: ["Heizt", "Noch {d}."],
      low: ["Kleine Flamme", "Warm genug, brennt auf Minimum."],
      idle: ["Standby", "Warm genug, zündet bei Bedarf neu."],
      stop: ["Schaltet ab", "Brennt aus und kühlt ab."],
      alarm: ["Störung", "Der Ofen steht. Bitte prüfen."],
      offline: ["Nicht verbunden", "Der Ofen antwortet nicht."],
      reached: "Ziel erreicht, die Leistung sinkt.", lowPellet: "Pellets gehen zur Neige.",
      missing: "Entität nicht gefunden", ask_on: "Einschalten?", ask_off: "Ausschalten?",
      now: "Jetzt", stove: "Ofen", room: "Raum", target: "Zieltemperatur",
      power: "Leistung", powerMax: "Maximale Leistung", fan: "Gebläse", auto: "Auto", autoOn: "Automatik", burning: "Brennt mit {p} %", notBurning: "Brennt nicht",
      smoke: "Abgas", extractor: "Saugzug", pellet: "Pellets", usage: "Nutzung",
      chart: "Letzte 24 Stunden", chartHint: "Farbig, solange der Ofen an war", noData: "Noch kein Verlauf",
      onoff: "Ein- oder ausschalten", less: "Weniger", more: "Mehr",
    },
  };

  const LABELS = {
    en: {
      entity: "Stove (climate)", name: "Name", compact: "Small version", tap_action: "When tapping the small version",
      s_state: "Stove state", status_entity: "State (heating, lighting...)", alarm_entity: "Alarm", level_entity: "Current power (sensor)",
      s_controls: "Controls", power_entity: "Power setting", fan_entity: "Fan setting", fan_speed_entity: "Real fan output (moves the air)", confirm: "Ask twice before turning on or off",
      s_temps: "Temperatures", temperature_entity: "Stove temperature (default: the climate one)", temperature_name: "Its name", room_entity: "Room temperature", room_name: "Its name", min_temp: "Lowest on the dial", max_temp: "Highest on the dial",
      s_data: "Data and chart", smoke_entity: "Smoke temperature", extractor_entity: "Smoke fan", pellet_entity: "Pellet level", usage_entity: "Usage", extra_entities: "More sensors", show_controls: "Show power and fan", show_chart: "Show chart",
      s_look: "Look", model: "Stove", m_rounded: "Rounded", m_classic: "Classic", m_column: "Column", m_modern: "Modern", m_rustic: "Traditional", body_color: "Stove colour", animations: "Animations",
      s_more: 'Advanced', language: 'Language (default: the one of Home Assistant)', level_max: 'Highest value of the current power sensor', status_map: 'Meaning of your stove states', status_map_help: 'For example "Phase 4: heat". Phases: off, start, clean, load, ignite, stab, heat, low, idle, stop, alarm.', texts: 'Change any text', texts_help: 'For example "smoke: Flue". The full list is in the instructions.',
    },
    es: {
      entity: "Estufa (climate)", name: "Nombre", compact: "Versión pequeña", tap_action: "Al tocar la versión pequeña",
      s_state: "Estado de la estufa", status_entity: "Estado (calentando, encendiendo...)", alarm_entity: "Alarma", level_entity: "Potencia actual (sensor)",
      s_controls: "Mandos", power_entity: "Ajuste de potencia", fan_entity: "Ajuste del ventilador", fan_speed_entity: "Fuerza real del ventilador (mueve el aire)", confirm: "Pedir dos toques para encender o apagar",
      s_temps: "Temperaturas", temperature_entity: "Temperatura de la estufa (por defecto, la del climate)", temperature_name: "Su nombre", room_entity: "Temperatura de la habitación", room_name: "Su nombre", min_temp: "Mínimo de la rueda", max_temp: "Máximo de la rueda",
      s_data: "Datos y gráfica", smoke_entity: "Temperatura de humos", extractor_entity: "Extractor de humos", pellet_entity: "Nivel de pellet", usage_entity: "Uso", extra_entities: "Más sensores", show_controls: "Mostrar potencia y ventilador", show_chart: "Mostrar gráfica",
      s_look: "Aspecto", model: "Estufa", m_rounded: "Redondeada", m_classic: "Clásica", m_column: "Columna", m_modern: "Moderna", m_rustic: "Rústica", body_color: "Color de la estufa", animations: "Animaciones",
      s_more: 'Avanzado', language: 'Idioma (por defecto, el de Home Assistant)', level_max: 'Valor máximo del sensor de potencia actual', status_map: 'Qué significa cada estado de tu estufa', status_map_help: 'Por ejemplo "Fase 4: heat". Fases: off, start, clean, load, ignite, stab, heat, low, idle, stop, alarm.', texts: 'Cambiar cualquier texto', texts_help: 'Por ejemplo "smoke: Chimenea". La lista completa está en las instrucciones.',
    },
    fr: {
      entity: "Poêle (climate)", name: "Nom", compact: "Petite version", tap_action: "Au toucher de la petite version",
      s_state: "État du poêle", status_entity: "État (chauffe, allumage...)", alarm_entity: "Alarme", level_entity: "Puissance actuelle (capteur)",
      s_controls: "Commandes", power_entity: "Réglage de la puissance", fan_entity: "Réglage du ventilateur", fan_speed_entity: "Vitesse réelle du ventilateur (anime l'air)", confirm: "Demander deux fois pour allumer ou éteindre",
      s_temps: "Températures", temperature_entity: "Température du poêle (par défaut, celle du climate)", temperature_name: "Son nom", room_entity: "Température de la pièce", room_name: "Son nom", min_temp: "Minimum du cadran", max_temp: "Maximum du cadran",
      s_data: "Données et graphique", smoke_entity: "Température des fumées", extractor_entity: "Extracteur de fumées", pellet_entity: "Niveau de granulés", usage_entity: "Usage", extra_entities: "Autres capteurs", show_controls: "Afficher puissance et ventilateur", show_chart: "Afficher le graphique",
      s_look: "Apparence", model: "Poêle", m_rounded: "Arrondi", m_classic: "Classique", m_column: "Colonne", m_modern: "Moderne", m_rustic: "Rustique", body_color: "Couleur du poêle", animations: "Animations",
      s_more: 'Avancé', language: 'Langue (par défaut, celle de Home Assistant)', level_max: 'Valeur maximale du capteur de puissance actuelle', status_map: 'Signification des états de votre poêle', status_map_help: 'Par exemple "Phase 4: heat". Phases : off, start, clean, load, ignite, stab, heat, low, idle, stop, alarm.', texts: 'Changer un texte', texts_help: 'Par exemple "smoke: Conduit". La liste complète est dans les instructions.',
    },
    it: {
      entity: "Stufa (climate)", name: "Nome", compact: "Versione piccola", tap_action: "Al tocco della versione piccola",
      s_state: "Stato della stufa", status_entity: "Stato (riscaldamento, accensione...)", alarm_entity: "Allarme", level_entity: "Potenza attuale (sensore)",
      s_controls: "Comandi", power_entity: "Regolazione della potenza", fan_entity: "Regolazione della ventola", fan_speed_entity: "Velocità reale della ventola (muove l'aria)", confirm: "Chiedi due tocchi per accendere o spegnere",
      s_temps: "Temperature", temperature_entity: "Temperatura della stufa (predefinita: quella del climate)", temperature_name: "Il suo nome", room_entity: "Temperatura della stanza", room_name: "Il suo nome", min_temp: "Minimo della ghiera", max_temp: "Massimo della ghiera",
      s_data: "Dati e grafico", smoke_entity: "Temperatura dei fumi", extractor_entity: "Estrattore fumi", pellet_entity: "Livello del pellet", usage_entity: "Utilizzo", extra_entities: "Altri sensori", show_controls: "Mostra potenza e ventola", show_chart: "Mostra il grafico",
      s_look: "Aspetto", model: "Stufa", m_rounded: "Arrotondata", m_classic: "Classica", m_column: "Colonna", m_modern: "Moderna", m_rustic: "Rustica", body_color: "Colore della stufa", animations: "Animazioni",
      s_more: 'Avanzate', language: 'Lingua (predefinita: quella di Home Assistant)', level_max: 'Valore massimo del sensore di potenza attuale', status_map: 'Significato degli stati della tua stufa', status_map_help: 'Per esempio "Fase 4: heat". Fasi: off, start, clean, load, ignite, stab, heat, low, idle, stop, alarm.', texts: 'Cambia qualsiasi testo', texts_help: 'Per esempio "smoke: Canna fumaria". La lista completa è nelle istruzioni.',
    },
    de: {
      entity: "Ofen (climate)", name: "Name", compact: "Kleine Version", tap_action: "Beim Tippen auf die kleine Version",
      s_state: "Zustand des Ofens", status_entity: "Zustand (heizt, zündet...)", alarm_entity: "Störung", level_entity: "Aktuelle Leistung (Sensor)",
      s_controls: "Bedienung", power_entity: "Leistungseinstellung", fan_entity: "Gebläseeinstellung", fan_speed_entity: "Tatsächliche Gebläseleistung (bewegt die Luft)", confirm: "Ein- und Ausschalten bestätigen lassen",
      s_temps: "Temperaturen", temperature_entity: "Ofentemperatur (Standard: die von climate)", temperature_name: "Ihr Name", room_entity: "Raumtemperatur", room_name: "Ihr Name", min_temp: "Minimum der Skala", max_temp: "Maximum der Skala",
      s_data: "Daten und Diagramm", smoke_entity: "Abgastemperatur", extractor_entity: "Saugzuggebläse", pellet_entity: "Pelletstand", usage_entity: "Nutzung", extra_entities: "Weitere Sensoren", show_controls: "Leistung und Gebläse anzeigen", show_chart: "Diagramm anzeigen",
      s_look: "Aussehen", model: "Ofen", m_rounded: "Abgerundet", m_classic: "Klassisch", m_column: "Säule", m_modern: "Modern", m_rustic: "Rustikal", body_color: "Farbe des Ofens", animations: "Animationen",
      s_more: 'Erweitert', language: 'Sprache (Standard: die von Home Assistant)', level_max: 'Höchstwert des Sensors für die aktuelle Leistung', status_map: 'Bedeutung der Zustände deines Ofens', status_map_help: 'Zum Beispiel "Phase 4: heat". Phasen: off, start, clean, load, ignite, stab, heat, low, idle, stop, alarm.', texts: 'Beliebigen Text ändern', texts_help: 'Zum Beispiel "smoke: Kamin". Die vollständige Liste steht in der Anleitung.',
    },
  };

  const lang = (h, set) => {
    const l = String((h && (h.locale?.language || h.language)) || document.documentElement.lang || "en").slice(0, 2);
    return set[l] ? l : "en";
  };

  // ------------------------------------------------- states of other stoves

  // Words used by the integrations of several brands, for each phase of the card.
  const WORDS = {
    off: "off_timer off switched_off power_off turned_off apagada apagado eteint spento spenta aus ausgeschaltet",
    start: "check_up power_on cold_test ign_test test_fire splitlog_check start starting start_up startup check checking checking_up preheating turning_on init encendiendo allumage_en_cours avvio startet vorbereitung",
    clean: "cleaning_fire_pot cleaning_firepot fire_pot_cleaning cleanup clean_all clean cleaning cleaning_start brazier_cleaning limpiando nettoyage pulizia pulizia_braciere reinigung",
    load: "fueling feed_screw_loading loading load load_pellets pellet_loading loading_pellets cargando cargando_pellets chargement caricamento carico_pellet",
    ignite: "ignition_starting recoverignition recover_ignition ignition ignite igniting lighting waiting waiting_for_flame waiting_flame flame_start flame_light light encendido allumage accensione zundung zundet anheizen",
    stab: "heatup stabilization stabilisation stabilizing flame_present flame estabilizando stabilizzazione stabilisierung",
    heat: "burning clean_fire flame_on run_m anti_condensation splitlog splitlog_refuel splitlog_no_refuel heating heat on work working power burning run running normal calentando chauffe low_pellet lavoro in_funzione acceso accesa riscaldamento heizen heizt heizbetrieb betrieb",
    low: "burning_mod working_modulation work_modulation modulation modulating low minimum modulazione",
    idle: "ecomode eco_idle eco_mode waiting_start idle standby stand_by eco_stop eco eco_stop_standby anti_freeze frost_protection en_espera veille attesa in_attesa bereitschaft",
    stop: "cleaning_final final_clean shut_off cool_fluid fire_stop stopping stop shutdown shutting_down cooling cooling_down burn_off final_cleaning turning_off extinguishing apagandose extinction spegnimento raffreddamento pulizia_finale ausbrand abkuhlen abkuhlung",
    alarm: "allarm safety safety_alarm_wait block mem_alm mem_alarm hypercombustion door_open hatch_door_open exhaust_temp_high temp_too_high pellet_finished firewood_finished flue_probe_failure main_probe_failure alarm error fault failure blocked alarma alarme end_pellet no_pellet no_pellets out_of_pellets ignition_failed allarme storung fehler",
    offline: "unavailable not_connected disconnected offline",
  };
  const PHASES = {};
  for (const [phase, words] of Object.entries(WORDS)) for (const w of words.split(" ")) PHASES[w] = phase;
  const HVAC = { off: "off", preheating: "start", heating: "heat", idle: "idle" };
  const BURNING = ["ignite", "stab", "heat", "low", "stop"];
  const LIT = ["start", "clean", "load", "ignite", "stab", "heat", "low", "idle"];

  const norm = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase().replace(/[\s\-.]+/g, "_");
  const gone = (s) => s === undefined || s === null || ["unavailable", "unknown", ""].includes(String(s));
  const num = (v) => { const n = parseFloat(v); return Number.isFinite(n) ? n : null; };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const mix = (a, b, t) => a + (b - a) * t;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

  const rgb = (v, fallback) => {
    if (Array.isArray(v) && v.length === 3) return v.map(Number);
    const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(v ?? ""));
    return m ? m.slice(1).map((x) => parseInt(x, 16)) : fallback;
  };
  const css = (c) => `rgb(${c.map((x) => Math.round(x)).join(",")})`;
  const blend = (a, b, t) => a.map((v, i) => mix(v, b[i], t));

  const phaseOf = (state, attributes, map, codes) => {
    const custom = map && Object.entries(map).find(([k]) => norm(k) === norm(state));
    if (custom && TEXT.en[custom[1]]) return custom[1];
    const raw = codes ? num(attributes?.raw_state) : null;
    if (raw !== null && raw >= 50 && raw < 100) return "alarm"; // HottoH alarm codes
    // "Power 3", "start-1-hot", "turning-off-2": the same phase with a detail added.
    const n = norm(state).replace(/_+$/, ""), base = n.replace(/(_(hot|cold|high|\d+))+$/, "");
    if (/^power_\d+$/.test(n)) return "heat";
    return PHASES[n] || PHASES[base] || (/(^|_)(error|alarm|fault|failure)(_|$)/.test(n) && !/^(no|none)_/.test(n) ? "alarm" : null);
  };

  // ------------------------------------------------------- find the entities

  // Some integrations use the fan modes of the thermostat for the power of the stove, not for its fan.
  const POWER_AS_FAN = ["aguaiot", "duepi_evo", "open_firenet"];
  const fanIsPower = (hass, climate) => {
    const modes = hass.states[climate]?.attributes.fan_modes || [];
    return modes.length > 1 && (POWER_AS_FAN.includes(hass.entities?.[climate]?.platform) || modes.every((x) => /^(power|potencia|puissance|potenza|p)[ _-]?\d+$/i.test(x)));
  };

  const detect = (hass, climate) => {
    const device = hass.entities?.[climate]?.device_id;
    const ids = device ? Object.keys(hass.entities).filter((id) => hass.entities[id].device_id === device && hass.states[id]) : [];
    const find = (domains, re, not) => ids.find((id) => {
      const [domain, object] = id.split(".");
      return domains.includes(domain) && re.test(object) && !(not && not.test(object));
    });
    const smokeRe = /smoke|flue|exhaust|fumes|fumi|humos|fumee|abgas/;
    const found = {
      status_entity: find(["sensor"], /(_|^)(action|status|state|estado|accion|phase|etat|stato|fase|zustand)$/),
      alarm_entity: find(["binary_sensor"], /all?arm|error|problem|fault|storung/),
      level_entity: find(["sensor"], /power|potencia|puissance|potenza|leistung/, /energy|consum/),
      power_entity: find(["number", "select"], /power|potencia|puissance|potenza|leistung/),
      fan_entity: find(["select", "number", "fan"], /fan|ventil|ventola|geblase/, smokeRe),
      fan_speed_entity: find(["sensor"], /air_ex_1$|salida_de_aire_1$|air_exchanger_1$/),
      smoke_entity: ids.find((id) => id.startsWith("sensor.") && smokeRe.test(id) && hass.states[id].attributes.device_class === "temperature"),
      extractor_entity: ids.find((id) => id.startsWith("sensor.") && (/extract|draft/.test(id) || (smokeRe.test(id) && /fan|speed|vent/.test(id))) && hass.states[id].attributes.device_class !== "temperature"),
      pellet_entity: find(["sensor"], /pellet_(level|remaining)|autonomy|nivel_pellet/),
    };
    if (!found.power_entity && fanIsPower(hass, climate)) found.power_entity = climate;
    return Object.fromEntries(Object.entries(found).filter(([, v]) => v));
  };

  // ------------------------------------------------------------------ drawing

  // The stoves to choose from. Each one knows where its glass and its air outlet are, in % of the drawing.
  const slots = (n, x, y, step, colour) => Array.from({ length: n }, (_, i) => `<rect x="${x + i * step}" y="${y}" width="18" height="34" rx="9" fill="${colour}"/>`).join("");
  const AIR = 230; // room for the warm air over the stove, in units of 504 across it
  const MODELS = {
    rounded: { box: [-24, 0, 552, 860], glass_left: 21.74, glass_top: 25.8, glass_width: 56.5, glass_height: 39.5, vent_top: 13, radius: "8%",
      draw: ({ dark, deep }) => `<path d="M92 806H140L132 852H100ZM364 806H412L404 852H372Z" fill="#1d1b1d"/>
      <rect x="26" y="34" width="452" height="784" rx="64" fill="url(#body)"/>
      <rect x="18" y="14" width="468" height="44" rx="22" fill="#2a2729"/><rect x="40" y="20" width="424" height="6" rx="3" fill="#5a5558"/>
      ${slots(11, 108, 98, 27, deep)}
      <rect x="62" y="172" width="380" height="440" rx="44" fill="#1a181a"/><rect x="62" y="172" width="380" height="440" rx="44" fill="none" stroke="#4b474a" stroke-width="4"/>
      <rect x="96" y="222" width="312" height="340" rx="26" fill="#3b2a20"/><path d="M96 480H408V536Q408 562 382 562H122Q96 562 96 536Z" fill="#2a1e18"/>
      <path d="M186 562V544Q186 526 204 526H300Q318 526 318 544V562Z" fill="#5a5250"/>
      <rect x="420" y="352" width="12" height="88" rx="6" fill="#c9c4c0"/>
      <path d="M62 668H442" stroke="${deep}" stroke-width="4" stroke-linecap="round"/><rect x="212" y="700" width="80" height="14" rx="7" fill="${deep}"/>` },
    modern: { box: [0, 0, 504, 925], glass_left: 33.4, glass_top: 34.4, glass_width: 33.3, glass_height: 33.1, vent_top: 19, radius: "3%/2%",
      draw: ({ c, dark, light }) => { const slats = [0, 1, 2, 3].map((i) => `<rect x="98" y="${158 + i * 14}" width="308" height="6" rx="3" fill="#4a4748"/>`).join(""); return `
      <rect x="238" y="16" width="136" height="44" rx="6" fill="#1b1a1c"/><rect x="246" y="23" width="82" height="28" rx="3" fill="#0b0b0d"/>
      <circle cx="341" cy="37" r="5" fill="none" stroke="#8d898b" stroke-width="2"/><circle cx="359" cy="37" r="5" fill="none" stroke="#8d898b" stroke-width="2"/>
      <path d="M62 58H442L488 104H16Z" fill="#3a3739"/><rect x="14" y="100" width="476" height="38" rx="9" fill="#262426"/><rect x="14" y="100" width="476" height="5" rx="2" fill="#565255"/>
      <rect x="22" y="136" width="460" height="746" fill="#1d1b1d"/>
      <path d="M22 140H88V880H36Q22 880 22 866Z" fill="${c}"/><path d="M22 140H34V880Q22 878 22 866Z" fill="${light}"/><path d="M76 140H88V880H76Z" fill="${dark}"/>
      <path d="M416 140H482V866Q482 880 468 880H416Z" fill="${c}"/><path d="M470 140H482V866Q482 878 470 880Z" fill="${dark}"/><path d="M416 140H424V880H416Z" fill="${dark}"/>
      <rect x="90" y="148" width="324" height="62" rx="4" fill="#0f0e10"/>${slats}
      <rect x="102" y="224" width="300" height="640" rx="12" fill="#343133"/><rect x="102" y="224" width="300" height="7" rx="3" fill="#514d50"/>
      <rect x="158" y="308" width="188" height="326" rx="14" fill="#151315"/>
      <rect x="168" y="318" width="168" height="306" rx="6" fill="#a98647"/><path d="M168 318H252V624H168Z" fill="#b79352"/><path d="M252 318V624" stroke="#7b5f2c" stroke-width="2"/>
      <rect x="224" y="480" width="56" height="86" rx="28" fill="#2a2523"/><path d="M204 624V600Q204 588 218 588H286Q300 588 300 600V624Z" fill="#4a4543"/>
      <rect x="112" y="500" width="12" height="96" rx="6" fill="#0f0e10"/><path d="M176 720H328M176 742H328" stroke="#262426" stroke-width="6" stroke-linecap="round"/>
      <rect x="20" y="872" width="464" height="38" rx="9" fill="#262426"/>`; } },
    column: { box: [-20, 0, 440, 920], glass_left: 22.3, glass_top: 21.2, glass_width: 55.4, glass_height: 45.6, vent_top: 11, radius: "16%/9%",
      draw: ({ deep }) => `<rect x="46" y="868" width="308" height="34" rx="12" fill="#1d1b1d"/>
      <rect x="20" y="26" width="360" height="852" rx="96" fill="url(#body)"/>
      <path d="M40 78Q64 22 116 22H284Q336 22 360 78Q300 60 200 60T40 78Z" fill="#2a2729"/>
      ${slots(8, 97, 106, 27, deep)}
      <rect x="48" y="166" width="304" height="478" rx="66" fill="#1a181a" stroke="#4b474a" stroke-width="4"/>
      <rect x="78" y="195" width="244" height="420" rx="40" fill="#3b2a20"/><path d="M78 530H322V575Q322 615 282 615H118Q78 615 78 575Z" fill="#2a1e18"/>
      <path d="M146 615V594Q146 578 162 578H238Q254 578 254 594V615Z" fill="#5a5250"/>
      <rect x="332" y="370" width="10" height="84" rx="5" fill="#c9c4c0"/><circle cx="200" cy="742" r="17" fill="${deep}"/>` },
    classic: { box: [0, 0, 540, 900], glass_left: 17, glass_top: 19.3, glass_width: 66, glass_height: 41.4, vent_top: 11, radius: "3%/3%",
      draw: ({ deep }) => `<rect x="56" y="846" width="428" height="34" rx="4" fill="#1d1b1d"/>
      <rect x="20" y="22" width="500" height="830" rx="22" fill="url(#body)"/>
      <rect x="54" y="56" width="432" height="762" rx="12" fill="#1a181a" stroke="${deep}" stroke-width="3"/>
      ${[0, 1, 2].map((i) => `<rect x="92" y="${84 + i * 16}" width="356" height="7" rx="3.5" fill="#4b474a"/>`).join("")}
      <rect x="82" y="164" width="376" height="392" rx="14" fill="none" stroke="#4b474a" stroke-width="3"/>
      <rect x="92" y="174" width="356" height="372" rx="10" fill="#3b2a20"/><path d="M92 462H448V536Q448 546 438 546H102Q92 546 92 536Z" fill="#2a1e18"/>
      <path d="M204 546V526Q204 508 222 508H318Q336 508 336 526V546Z" fill="#5a5250"/>
      ${Array.from({ length: 9 }, (_, i) => `<rect x="${92 + i * 40.5}" y="604" width="32" height="176" rx="5" fill="url(#body)"/>`).join("")}
      <rect x="466" y="320" width="9" height="96" rx="4.5" fill="#c9c4c0"/>` },
    rustic: { box: [0, 0, 560, 860], glass_left: 27.5, glass_top: 24.4, glass_width: 45, glass_height: 39.5, vent_top: 13, radius: "50% 50% 4% 4%/37% 37% 3% 3%",
      draw: ({ c, dark, deep, light }) => `<path d="M84 740H164Q150 790 118 846H76Q100 796 84 740ZM476 740H396Q410 790 442 846H484Q460 796 476 740Z" fill="${deep}"/>
      <path d="M40 70H520L496 104H64Z" fill="${dark}"/><rect x="26" y="40" width="508" height="34" rx="8" fill="${c}"/><rect x="26" y="40" width="508" height="8" rx="4" fill="${light}"/>
      <rect x="66" y="102" width="428" height="612" fill="url(#body)"/><rect x="44" y="706" width="472" height="44" rx="8" fill="${c}"/><rect x="44" y="706" width="472" height="8" rx="4" fill="${light}"/>
      <path d="M90 130V690M470 130V690" stroke="${deep}" stroke-width="5" stroke-linecap="round"/>
      ${slots(11, 136, 122, 27, deep)}
      <path d="M126 578V336A154 154 0 0 1 434 336V578Q434 590 422 590H138Q126 590 126 578Z" fill="#1a181a" stroke="${deep}" stroke-width="6"/>
      <path d="M154 550V336A126 126 0 0 1 406 336V550Z" fill="#3b2a20"/><path d="M154 478H406V550H154Z" fill="#2a1e18"/>
      <path d="M222 550V530Q222 514 238 514H322Q338 514 338 530V550Z" fill="#5a5250"/>
      <circle cx="452" cy="420" r="12" fill="#c9a45c"/><rect x="150" y="626" width="260" height="58" rx="8" fill="none" stroke="${deep}" stroke-width="4"/><circle cx="280" cy="655" r="9" fill="#c9a45c"/>` },
  };
  const drawing = (model, color) => {
    const tone = (to, t) => css(blend(color, to, t)), c = css(color), dark = tone([0, 0, 0], 0.22), deep = tone([0, 0, 0], 0.45), light = tone([255, 255, 255], 0.4);
    return `<svg viewBox="${model.box.join(" ")}" aria-hidden="true">
      <defs><linearGradient id="body"><stop offset="0" stop-color="${dark}"/><stop offset=".1" stop-color="${c}"/><stop offset=".3" stop-color="${light}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>
      ${model.draw({ c, dark, deep, light })}</svg>`;
  };

  // -------------------------------------------------------------------- style

  const STYLE = `
  :host{display:block;height:100%}
  *{box-sizing:border-box;min-width:0}
  ha-card{display:grid;min-height:100%;overflow:hidden;container-type:inline-size;color:var(--primary-text-color,#1f1c1d);background:var(--ha-card-background,var(--card-background-color,#fff));font-family:var(--ha-font-family-body,inherit);font-size:16px;line-height:1.5}
  h2,p,dl,dd{margin:0}b,output,dd,.state{font-variant-numeric:tabular-nums}
  button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;padding:0;-webkit-tap-highlight-color:transparent}
  button:disabled,input:disabled{cursor:default}
  :focus-visible{outline:3px solid var(--fire);outline-offset:3px}
  [hidden]{display:none!important}
  .wrap{display:grid}
  .scene{--s:min(100cqw - 24px,540px);--p:20px;--row:92px;position:relative;isolation:isolate;overflow:hidden;background:var(--wall);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding-bottom:var(--p);user-select:none;-webkit-user-select:none}
  .floor{position:absolute;z-index:-3;inset:auto 0 0;height:calc(var(--p) + var(--row) + var(--s)*.12);background:linear-gradient(#0000004d,#00000080),var(--wall);border-top:7px solid #ffffff2e}
  .glow{position:absolute;z-index:-2;left:50%;bottom:calc(var(--p) + var(--row) - var(--s)*.35);width:calc(var(--s)*2.1);height:calc(var(--s)*1.7);transform:translateX(-50%);background:radial-gradient(closest-side,#ffb057b8,#ff7a2a57 45%,#ff7a2a00);opacity:0;pointer-events:none}
  header{align-self:stretch;display:flex;justify-content:space-between;align-items:flex-start;gap:16px;padding:18px 18px 0}
  .name{font-size:16px;font-weight:500;line-height:1.3}
  .state{font-weight:700;font-size:clamp(26px,7.4cqw,40px);line-height:1.08;margin-top:2px}
  .hint{margin-top:5px;font-size:15px}
  .power{flex:none;width:62px;height:62px;border-radius:50%;background:#fff;color:#1f1c1d;display:grid;place-items:center;box-shadow:0 5px 0 #00000038;transition:transform .12s,box-shadow .12s,background .3s,color .3s}
  .power:active{transform:translateY(4px);box-shadow:0 1px 0 #00000038}
  .power[aria-pressed=true]{background:var(--fire);color:#fff}
  .power span{display:none;font-weight:700;white-space:nowrap}
  .power.ask{width:auto;padding:0 20px;border-radius:31px;background:#fff;color:#1f1c1d;outline:3px solid var(--fire)}
  .power.ask svg{display:none}.power.ask span{display:block}
  .mini .power.ask{position:absolute;inset:10px 10px auto;width:auto;padding:0}
  .mini header:has(.ask)>div{visibility:hidden;padding-right:46px}
  .stage{position:relative;width:var(--s);aspect-ratio:400/418;container-type:inline-size;margin-top:26px}
  .ring{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .ring path{fill:none;stroke-linecap:round}
  .ring .todo{stroke:color-mix(in srgb,var(--fire) 45%,#ffd9b0)}
  .ring text{font-size:13px;fill:#fff;text-anchor:middle;dominant-baseline:central}
  .thumb{cursor:grab;touch-action:none;outline:none}
  .thumb .grab{fill:transparent!important;stroke:none!important}
  .thumb circle{fill:#fff;stroke:var(--fire);stroke-width:9}.thumb:focus-visible circle{stroke:#1f1c1d}
  .stove{position:absolute;left:50%;bottom:.7%;transform:translateX(-50%);pointer-events:none}
  .stove>img,.stove>svg{position:absolute;inset:0;width:100%;height:100%;display:block}
  .shadow{position:absolute;left:-4%;right:-4%;bottom:-1.2%;height:5%;border-radius:50%;background:radial-gradient(closest-side,#000000a6,#0000)}
  .fire,.shine{position:absolute}
  .fire,.shine{border-radius:3%/2%}
  .shine{background:linear-gradient(112deg,#ffffff2b 0 17%,#fff0 17.5% 30%,#ffffff14 30.5% 37%,#fff0 37.5%)}
  .spill{position:absolute;background:radial-gradient(closest-side,#ff8a3a80,#ff8a3a00);opacity:0}
  .fx{position:absolute;left:-30%;bottom:0;width:160%;height:var(--fx)}
  .side{position:absolute;top:89.5%;width:24%;text-align:center;line-height:1.15;pointer-events:none}
  .side span{display:block;font-size:max(13px,2.8cqw);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .side b{display:block;font-size:6.4cqw}
  .a{left:.5%}.b{right:.5%}
  .alarm .ring{animation:beat 1s ease-in-out infinite alternate}@keyframes beat{to{opacity:.35}}
  .offline .stove{opacity:.55}
  .panel{padding:22px 18px 26px;display:grid;gap:24px;align-content:start;width:100%;max-width:640px;margin:auto}
  .set{width:min(100% - 36px,400px);height:72px;margin-top:20px;display:grid;grid-template-columns:62px minmax(0,1fr) 62px;align-items:center;text-align:center}
  .set button{height:62px;border-radius:50%;background:#fff;color:#1f1c1d;font-size:30px;line-height:1;box-shadow:0 5px 0 #00000038;transition:transform .12s,box-shadow .12s}
  .set button:active{transform:translateY(4px);box-shadow:0 1px 0 #00000038}
  .set span{font-size:clamp(12px,4.1cqw,16px);white-space:nowrap}
  .set output{display:block;font-size:clamp(40px,14cqw,52px);font-weight:700;line-height:1}
  .row{min-height:26px;display:flex;justify-content:space-between;align-items:baseline;gap:12px}
  .row label,h2{font-size:18px;font-weight:700;line-height:1.3}.row output{font-size:17px;font-weight:700;text-align:end}
  .note{color:var(--secondary-text-color,#645d5b);font-size:15px}
  .ctl{display:flex;gap:14px;align-items:flex-end}
  .steps{flex:1;position:relative;cursor:pointer;touch-action:pan-y;display:flex;align-items:flex-end;gap:3px;height:56px;margin:8px 0 4px;border-radius:8px}
  .steps i{flex:1;border-radius:4px;background:var(--divider-color,#dcd6d1)}
  .steps i.max{background:color-mix(in srgb,var(--c) 38%,var(--divider-color,#dcd6d1))}
  .steps i.on{background:var(--c)}
  .steps input{position:absolute;inset:-4px 0;width:100%;height:calc(100% + 8px);margin:0;opacity:0;pointer-events:none}
  .steps:focus-within{outline:3px solid var(--fire);outline-offset:4px}
  .auto{height:48px;padding:0 18px;border-radius:24px;border:2px solid currentColor;font-weight:600;margin-bottom:4px}
  .auto[aria-pressed=true]{background:var(--primary-text-color,#1f1c1d);color:var(--card-background-color,#fff);border-color:transparent}
  .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(96px,1fr));gap:1px;background:var(--divider-color,#dcd6d1);border-block:1px solid var(--divider-color,#dcd6d1)}
  .stats button{text-align:start;padding:12px 8px 12px 10px;background:var(--ha-card-background,var(--card-background-color,#fff))}
  .stats span{display:block;color:var(--secondary-text-color,#645d5b);font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .stats b{display:block;font-size:19px;line-height:1.3;overflow-wrap:anywhere}
  .chart{display:block;width:100%;height:160px;margin-top:8px}
  .chart text{font-size:13px;fill:var(--primary-text-color,#1f1c1d);paint-order:stroke;stroke:var(--card-background-color,#fff);stroke-width:4px;stroke-linejoin:round}
  .miss{padding:20px}
  .mini{cursor:pointer}
  .mini .scene{--s:130px;--p:10px;--row:44px;height:100%;min-height:236px}
  .mini header{padding:10px 10px 0 12px;gap:6px}
  .mini .name,.mini .ring,.mini .side,.mini .set span{display:none}
  .mini .state{font-size:clamp(14px,9.2cqw,17px);line-height:1.15;margin:0}
  .mini .hint{font-size:13px;line-height:1.25;margin-top:2px}
  .mini .power{width:40px;height:40px;box-shadow:0 3px 0 #00000038}.mini .power svg{width:20px;height:20px}
  .mini .stage{flex:1;min-height:0;width:100%;aspect-ratio:auto;margin:8px 0 0;container-type:size}
  .mini .stove{width:auto!important;height:98%}.mini .stove.drawn{height:min(96%,43cqw/var(--r))}.mini:not(.with) .stove.drawn{height:min(98%,80cqw/var(--r))}
  .info{display:none}
  .mini .info:not([hidden]){position:absolute;right:10px;top:50%;width:calc(50% - 12px);max-width:120px;transform:translateY(-50%);display:grid;gap:12px}
  .info dt{font-size:12px;line-height:1.2;white-space:nowrap}
  .info dd{font-size:19px;font-weight:700;line-height:1.2}
  .info i{display:block;height:5px;border-radius:3px;margin-top:3px;background:linear-gradient(90deg,#fff var(--v),#ffffff8c var(--v) var(--t),#ffffff2e var(--t))}
  .info small{font-size:13px;font-weight:500}
  .info dd{white-space:nowrap}
  .info .long{font-size:16px;line-height:23px;letter-spacing:-.3px}.info .long small{font-size:12px;word-spacing:-2px;margin-left:4px}
  .mini.with .stove{left:27%}
  .mini .set{width:calc(100% - 20px);max-width:260px;height:44px;margin-top:8px;grid-template-columns:40px minmax(0,1fr) 40px}
  .mini .set button{width:40px;height:40px;font-size:22px;box-shadow:0 3px 0 #00000038}
  .mini .set output{font-size:clamp(16px,11.5cqw,26px)}
  @container (min-width:760px){
    .wrap.two{grid-template-columns:minmax(0,1.2fr) minmax(330px,1fr)}
    .two .scene{--s:min(54cqw - 48px,500px);--p:30px}
    .two header{padding:26px 28px 0}.two .panel{padding:28px 30px}
    .state{font-size:38px}
  }
  @media(prefers-reduced-motion:reduce){.alarm .ring{animation:none}*{transition:none!important}}`;

  const VERT = "attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
  const FRAG = `precision highp float;varying vec2 u;uniform float t,f,e,r;uniform vec3 k;
  float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float n(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y);}
  float b(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+vec2(7.1,3.7);a*=.5;}return v;}
  void main(){
    float x=(u.x-.495)*r,y=u.y-.085,fl=.88+.12*n(vec2(t*5.,1.));
    float H=mix(.10,.94,f),yy=clamp(y/H,0.,1.4),wide=clamp(r/.55,.6,2.4);
    float w1=b(vec2(x*7.,y*3.6-t*1.5)),w2=b(vec2(x*15.+4.,y*7.-t*2.6));
    float xx=x+(w1-.47)*.30*smoothstep(0.,.9,yy)*(.45+f)+.012*sin(t*2.3+y*9.);
    float W=wide*mix(.06,.195,f)*(1.-.80*pow(yy,1.15))*smoothstep(-.03,.10,y+.02);
    float d=1.-abs(xx)/max(W,.004);
    float i=clamp(d,0.,1.)*1.45+(w2-.5)*1.15*smoothstep(.0,.6,yy);
    i*=smoothstep(1.18,.30,yy+(w1-.5)*.75)*smoothstep(-.035,.03,y)*smoothstep(0.,.05,f)*step(.0,d);
    i=clamp(i,0.,1.35);
    vec3 c=k*vec3(1.05,.61,.25)*smoothstep(.05,.5,i)+vec3(.1,.40,.03)*smoothstep(.28,.85,i)+vec3(0.,.28,.42)*smoothstep(.72,1.3,i);
    float gx=length(vec2(x*1.5/wide,y-.12-H*.3));
    c+=k*vec3(1.05,1.27,1.2)*f*fl*.42*exp(-gx*gx*7.);
    float bed=exp(-pow(x/(.085*wide),2.))*exp(-pow((y-.012)/.022,2.));
    c+=vec3(1.,.27,.05)*bed*e*(.55+.6*n(vec2(x*60.+t*.4,t*.9)));
    for(int j=0;j<7;j++){float q=float(j),z=fract(t*(.22+.05*q)+q*.37),s=floor(t*(.22+.05*q)+q*.37);
      vec2 o=vec2((h(vec2(q,s))-.5)*.20*wide+.03*sin(z*9.+q),z*(.55+.4*f));
      c+=vec3(1.,.55,.18)*smoothstep(.0065,.0,length(vec2(x,y)-o))*(1.-z)*step(.25,f)*1.3;}
    float a=max(mix(.62,.20,clamp(f*1.4,0.,1.)),clamp(i,0.,1.)*.9);
    gl_FragColor=vec4(c,a);}`;

  // The dial, in a 400 x 418 box: 270 degrees, open at the bottom.
  const A0 = 135, SWEEP = 270, CX = 200, CY = 200, R = 180;

  const DEFAULTS = {
    compact: false, confirm: true, show_controls: true, show_chart: true, animations: true,
    glass_left: 33.4, glass_top: 34.4, glass_width: 33.3, glass_height: 33.1, vent_top: 19,
  };

  // --------------------------------------------------------------------- card

  class PelletFlameCard extends HTMLElement {
    static getStubConfig(hass, entities = [], fallback = []) {
      const climates = [...new Set([...entities, ...fallback, ...Object.keys(hass.states)])].filter((id) => id.startsWith("climate."));
      const like = (id) => /stove|estufa|pellet|poele|stufa|kachel|ofen/.test(norm(id + " " + hass.states[id]?.attributes.friendly_name));
      const entity = climates.find(like) || climates[0] || "";
      // The colour is written out so that the editor shows it.
      return { entity, ...(entity ? detect(hass, entity) : {}), model: "rounded", body_color: [214, 206, 192] };
    }

    static getConfigForm() {
      const L = LABELS[lang(document.querySelector("home-assistant")?.hass, LABELS)];
      const ent = (name, ...domain) => ({ name, selector: { entity: { filter: { domain } } } });
      const text = (name) => ({ name, selector: { text: {} } });
      const bool = (name) => ({ name, default: DEFAULTS[name], selector: { boolean: {} } });
      const models = { name: "model", selector: { select: { mode: "dropdown", options: Object.keys(MODELS).map((value) => ({ value, label: L[`m_${value}`] })) } } };
      const temp = (name) => ({ name, selector: { number: { min: 0, max: 100, step: 1, mode: "box" } } });
      const color = (name) => ({ name, selector: { color_rgb: {} } });
      const section = (name, icon, schema) => ({ type: "expandable", name, title: L[name], icon, flatten: true, schema });
      const grid = (...schema) => ({ type: "grid", name: "", schema });
      return {
        schema: [
          { name: "entity", required: true, selector: { entity: { filter: { domain: "climate" } } } },
          text("name"),
          bool("compact"),
          { name: "tap_action", selector: { ui_action: {} } },
          section("s_state", "mdi:fire", [ent("status_entity", "sensor", "input_select"), ent("alarm_entity", "binary_sensor", "sensor"), ent("level_entity", "sensor", "number")]),
          section("s_controls", "mdi:tune", [ent("power_entity", "number", "select", "climate", "input_number", "input_select"), ent("fan_entity", "select", "number", "fan", "input_number", "input_select"), ent("fan_speed_entity", "sensor"), bool("confirm"), bool("show_controls")]),
          section("s_temps", "mdi:thermometer", [ent("temperature_entity", "sensor"), text("temperature_name"), ent("room_entity", "sensor"), text("room_name"), grid(temp("min_temp"), temp("max_temp"))]),
          section("s_data", "mdi:chart-line", [ent("smoke_entity", "sensor"), ent("extractor_entity", "sensor"), ent("pellet_entity", "sensor", "binary_sensor"), ent("usage_entity", "sensor"), { name: "extra_entities", selector: { entity: { multiple: true } } }, bool("show_chart")]),
          section("s_look", "mdi:palette", [models, color("body_color"), bool("animations")]),
          section("s_more", "mdi:cog", [
            { name: "language", selector: { select: { mode: "dropdown", options: [["en", "English"], ["es", "Español"], ["fr", "Français"], ["it", "Italiano"], ["de", "Deutsch"]].map(([value, label]) => ({ value, label })) } } },
            { name: "level_max", selector: { number: { min: 1, max: 1000, step: 1, mode: "box" } } },
            { name: "status_map", selector: { object: {} } },
            { name: "texts", selector: { object: {} } },
          ]),
        ],
        computeLabel: (s) => L[s.name] || s.name,
        computeHelper: (s) => L[`${s.name}_help`],
      };
    }

    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this._pending = {};
      this._sim = { fire: 0, warm: 0, ember: 0, clock: 4, first: true };
    }

    setConfig(config) {
      if (!config || !config.entity) throw new Error("Set 'entity' to the climate entity of your stove");
      if (!String(config.entity).startsWith("climate.")) throw new Error("'entity' must be a climate entity");
      const clean = Object.fromEntries(Object.entries(config).filter(([, v]) => v !== "" && v !== null && v !== undefined));
      this._c = { ...DEFAULTS, ...clean };
      this._history = null;
      this._texts = null;
      this._asked = 0;
      if (this.isConnected) this._mount();
    }

    set hass(hass) {
      const old = this._h;
      this._h = hass;
      if (!this._c) return;
      if (!old || old.language !== hass.language || this._ids().some((id) => old.states[id] !== hass.states[id])) this._draw();
    }

    getCardSize() { return this._c?.compact ? 4 : this._c?.show_controls === false ? 9 : 16; }
    getGridOptions() { return this._c?.compact ? { columns: 6, rows: 4, min_columns: 5, min_rows: 4 } : { columns: 12, min_columns: 6 }; }

    connectedCallback() { if (this._c) this._mount(); }
    disconnectedCallback() { this._unmount(); }

    _ids() {
      const c = this._c;
      return [c.entity, c.status_entity, c.alarm_entity, c.level_entity, c.power_entity, c.fan_entity, c.fan_speed_entity, c.temperature_entity, c.room_entity,
        c.smoke_entity, c.extractor_entity, c.pellet_entity, c.usage_entity, ...[].concat(c.extra_entities || [])].filter(Boolean);
    }

    $(s) { return this.shadowRoot.querySelector(s); }
    // The texts of the chosen language, with the ones the user has changed.
    get _t() {
      const base = TEXT[TEXT[this._c?.language] ? this._c.language : lang(this._h, TEXT)];
      if (this._texts?.base === base) return this._texts.all;
      const all = { ...base };
      for (const [k, v] of Object.entries(Object(this._c?.texts))) {
        if (!(k in base) || v === null || v === "") continue;
        all[k] = Array.isArray(base[k]) ? (Array.isArray(v) ? [String(v[0] ?? base[k][0]), String(v[1] ?? "")] : [String(v), base[k][1]]) : String(v);
      }
      this._texts = { base, all };
      return all;
    }

    // ------------------------------------------------------------ build once

    _unmount() {
      cancelAnimationFrame(this._raf);
      clearInterval(this._timer);
      clearTimeout(this._askTimer);
      clearTimeout(this._holdTimer);
      this._raf = 0;
      for (const o of this._observers || []) o.disconnect();
      this._observers = [];
      this._gl?.getExtension("WEBGL_lose_context")?.loseContext();
      this._gl = null;
    }

    _mount() {
      this._unmount();
      const c = this._c, pc = (v) => `${clamp(num(v) ?? 0, 0, 100)}%`;
      this._accent = [242, 84, 27];
      this._wallOff = [61, 85, 96];
      this._wallOn = [168, 70, 42];
      const image = !c.model && c.image && this._broken !== c.image ? c.image : null, model = MODELS[c.model] || MODELS.rounded, p = this._place = image ? c : model;
      const glass = `left:${pc(p.glass_left)};top:${pc(p.glass_top)};width:${pc(p.glass_width)};height:${pc(p.glass_height)}${image ? "" : `;border-radius:${model.radius}`}`;
      const g = { l: num(p.glass_left), t: num(p.glass_top), w: num(p.glass_width), h: num(p.glass_height) };
      const spill = `left:${g.l - g.w * 0.55}%;top:${g.t - g.h * 0.2}%;width:${g.w * 2.1}%;height:${g.h * 1.8}%`;
      const steps = (key, colour) => `<div class="${key}" hidden><div class="row"><label for="${key}"></label><output></output></div>
        <div class="ctl"><div class="steps" style="--c:${colour}"><input id="${key}" type="range" min="0" step="1"></div><button class="auto" hidden></button></div><p class="note"></p></div>`;
      this.shadowRoot.innerHTML = `<style>${STYLE}</style><ha-card style="--fire:${css(this._accent)};--wall:${css(this._wallOff)}">
        <p class="miss" hidden></p>
        <div class="wrap"><section class="scene"><div class="glow"></div><div class="floor"></div>
          <header><div><p class="name"></p><p class="state" aria-live="polite"></p><p class="hint"></p></div>
            <button class="power"><svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M14 3v11M7.5 7.2a10 10 0 1 0 13 0"/></svg><span></span></button></header>
          <div class="stage"><svg class="ring" viewBox="0 0 400 418"><path class="track" stroke="#ffffff38" stroke-width="12"/><path class="todo" stroke-width="12"/><path class="done" stroke="#fff" stroke-width="12"/><g class="ticks"></g>
              <g class="mark"><circle r="9" fill="#fff" stroke="#0003" stroke-width="2"/></g><g class="thumb" tabindex="0" role="slider"><circle r="17"/><circle class="grab" r="34"/></g></svg>
            <p class="side a"><span></span><b></b></p><p class="side b"><span></span><b></b></p>
            <div class="stove${image ? "" : " drawn"}"><div class="shadow"></div>${image ? `<img src="${esc(image)}" alt="" draggable="false">` : drawing(model, rgb(c.body_color, [214, 206, 192]))}
              <div class="spill" style="${spill}"></div><canvas class="fire" style="${glass}"></canvas><div class="shine" style="${glass}"></div><canvas class="fx"></canvas></div><dl class="info" hidden></dl></div>
          <div class="set"><button class="less">−</button><div><output></output><span></span></div><button class="more">+</button></div></section>
        <section class="panel">${steps("pow", "var(--fire)")}${steps("fan", css(blend(this._wallOff, [130, 190, 215], 0.5)))}<div class="stats"></div>
          <div class="hist"><h2></h2><p class="note"></p><svg class="chart" role="img"></svg></div></section></div></ha-card>`;
      if (c.compact) {
        this.$(".wrap").classList.add("mini");
        this.$("ha-card").style.height = "100%";
        const stage = this.$(".stage");
        stage.tabIndex = 0;
        stage.setAttribute("role", "button");
      }
      this._fit(image ? 504 / 925 : model.box[2] / model.box[3]);
      const img = this.$(".stove img");
      if (img) {
        const ready = () => { if (img.naturalWidth) { this._fit(img.naturalWidth / img.naturalHeight); this._size(); } };
        img.addEventListener("error", () => { this._broken = c.image; if (this.isConnected) this._mount(); }); // no picture: draw a stove
        img.complete ? ready() : img.addEventListener("load", ready);
      }
      this._events();
      this._startFire();
      const watch = (O, fn, el, o) => { const x = new O(fn, o); x.observe(el); this._observers.push(x); };
      watch(ResizeObserver, () => { this._size(); this._chart(); }, this.$("ha-card"));
      this._seen = true;
      watch(IntersectionObserver, (e) => { this._seen = e[e.length - 1].isIntersecting; if (this._seen) this._run(); }, this.$(".stage"));
      this._size();
      this._draw();
      this._run();
      let n = 0;
      this._timer = setInterval(() => { this._draw(); if (++n % 10 === 0) this._load(); }, 30000);
    }

    // The stove stands inside the dial, whatever its proportions.
    _fit(ratio) {
      let h = 370, w = h * ratio;
      if (w > 206) { w = 206; h = w / ratio; }
      this._box = { w, h };
      const s = this.$(".stove").style;
      s.width = `${w / 4}%`;
      s.aspectRatio = String(ratio);
      s.setProperty("--r", ratio);
      s.setProperty("--fx", `${100 + AIR / (504 / ratio) * 100}%`);
    }

    _events() {
      const on = (s, e, f) => this.$(s).addEventListener(e, f);
      on(".less", "click", () => this._target(this._m.set - this._m.step, true));
      on(".more", "click", () => this._target(this._m.set + this._m.step, true));
      on(".power", "click", () => this._toggle());
      if (this._c.compact) {
        const open = () => this.dispatchEvent(new CustomEvent("hass-action", { bubbles: true, composed: true, detail: { action: "tap", config: { entity: this._c.entity, tap_action: this._c.tap_action || { action: "more-info" } } } }));
        on(".scene", "click", (e) => { if (!e.target.closest("button")) open(); });
        on(".stage", "keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
      }
      const drag = (e) => {
        const b = this.$(".ring").getBoundingClientRect(), k = 400 / b.width, m = this._m;
        let a = Math.atan2((e.clientY - b.top) * k - CY, (e.clientX - b.left) * k - CX) * 180 / Math.PI;
        a = (a - A0 + 720) % 360;
        if (a > SWEEP) a = a > SWEEP + 45 ? 0 : SWEEP;
        this._target(m.min + a / SWEEP * (m.max - m.min), false);
      };
      {
        const n = this.$(".thumb");
        n.addEventListener("pointerdown", (e) => { if (!this._m?.can) return; e.preventDefault(); n.setPointerCapture(e.pointerId); this._dragging = true; drag(e); });
        n.addEventListener("pointermove", (e) => { if (this._dragging) drag(e); });
        for (const end of ["pointerup", "pointercancel"]) n.addEventListener(end, () => {
          if (!this._dragging) return;
          this._dragging = false;
          this._target(this._m.set, true);
        });
      }
      on(".thumb", "keydown", (e) => {
        const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key];
        if (d) { e.preventDefault(); this._target(this._m.set + d * this._m.step, true); }
      });
      for (const key of ["pow", "fan"]) {
        const input = this.$(`.${key} input`), get = () => this._m[key];
        // Tap a bar or slide along them. Scrolling the page with a finger on them changes nothing.
        const bars = this.$(`.${key} .steps`);
        let from = null, slid = false;
        const pick = (e) => {
          const c = get(), b = bars.getBoundingClientRect(), f = clamp((e.clientX - b.left) / b.width, 0, 1), full = c.zero ? c.n - 1 : c.n;
          const v = c.zero ? (f < 0.03 ? 0 : Math.ceil(f * full)) : Math.max(0, Math.ceil(f * full) - 1);
          this._hold(key, v);
          this._draw();
          return v;
        };
        let value = null;
        bars.addEventListener("pointerdown", (e) => {
          if (!get() || get().off || e.button) return;
          from = e.clientX; slid = e.pointerType === "mouse";
          bars.setPointerCapture(e.pointerId);
          if (slid) { this._dragging = true; value = pick(e); }
        });
        bars.addEventListener("pointermove", (e) => {
          if (from === null || (!slid && Math.abs(e.clientX - from) < 12)) return;
          slid = this._dragging = true;
          value = pick(e);
        });
        bars.addEventListener("pointerup", (e) => {
          if (from === null) return;
          from = null; this._dragging = false;
          if (!slid) value = pick(e);
          get()?.send(value);
          this._draw();
        });
        bars.addEventListener("pointercancel", () => {
          if (from === null) return;
          from = null; this._dragging = false;
          if (slid) delete this._pending[key];
          this._draw();
        });
        input.addEventListener("input", () => { this._hold(key, +input.value); this._draw(); });
        input.addEventListener("change", () => get()?.send(+input.value));
        on(`.${key} .auto`, "click", () => { const c = get(); if (!c) return; const v = c.isAuto ? Math.max(1, c.last ?? Math.round(c.n / 2)) : "auto"; this._hold(key, v); c.send(v); this._draw(); });
      }
      on(".stats", "click", (e) => {
        const id = e.target.closest("button")?.dataset.id;
        if (id) this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: id } }));
      });
    }

    // --------------------------------------------------------------- actions

    _call(domain, service, data) {
      const r = this._h.callService(domain, service, data);
      r?.catch?.(() => { this._pending = {}; this._draw(); });
    }

    // Show a requested value until the stove reports it (12 s at most).
    _hold(key, value) {
      this._pending[key] = { value, until: Date.now() + 12000 };
      clearTimeout(this._holdTimer);
      this._holdTimer = setTimeout(() => this._draw(), 12100);
    }

    _shown(key, actual) {
      const p = this._pending[key];
      if (!p) return actual;
      if (Date.now() > p.until || (p.value === actual && !this._dragging)) { delete this._pending[key]; return actual; }
      return p.value;
    }

    _target(value, send) {
      const m = this._m;
      if (!m?.can) return;
      const v = +clamp(Math.round(value / m.step) * m.step, m.min, m.max).toFixed(2);
      if (Number.isNaN(v)) return;
      this._hold("set", v);
      this._draw();
      clearTimeout(this._sendTimer);
      // One write once the finger rests, not one per step.
      if (send) this._sendTimer = setTimeout(() => this._call("climate", "set_temperature", { entity_id: this._c.entity, temperature: v }), 700);
    }

    _toggle() {
      const m = this._m;
      if (!m || m.phase === "offline") return;
      if (this._c.confirm !== false && Date.now() > this._asked) {
        this._asked = Date.now() + 4000;
        clearTimeout(this._askTimer);
        this._askTimer = setTimeout(() => this._draw(), 4050);
        return this._draw();
      }
      this._asked = 0;
      const modes = this._h.states[this._c.entity].attributes.hvac_modes || [];
      const heat = modes.includes("heat") ? "heat" : modes.find((x) => x !== "off") || "heat";
      this._call("climate", "set_hvac_mode", { entity_id: this._c.entity, hvac_mode: m.on ? "off" : heat });
      this._draw();
    }

    // ----------------------------------------------------- read the entities

    // One model for number, select, fan and climate fan modes.
    _control(key, id) {
      const s = this._h.states[id];
      if (!s) return null;
      const [domain] = id.split("."), a = s.attributes, t = this._t;
      let n, i, zero, text, send, auto = null, isAuto = false;
      if (domain === "number" || domain === "input_number") {
        const min = num(a.min) ?? 0, max = num(a.max) ?? 100, step = num(a.step) || 1, v = num(s.state);
        n = Math.round((max - min) / step) + 1; zero = min === 0; i = v === null ? null : Math.round((v - min) / step);
        text = (x) => a.unit_of_measurement ? `${this._n(min + x * step, 0)} ${a.unit_of_measurement}` : `${this._n(min + x * step, 0)} / ${this._n(max, 0)}`;
        send = (x) => this._call(domain, "set_value", { entity_id: id, value: +(min + x * step).toFixed(3) });
      } else if (domain === "fan") {
        const step = num(a.percentage_step) || 10;
        n = Math.round(100 / step) + 1; zero = true; i = s.state === "off" ? 0 : Math.round((num(a.percentage) ?? 0) / step);
        auto = (a.preset_modes || []).find((x) => /^auto/i.test(x)) ?? null; isAuto = auto !== null && a.preset_mode === auto;
        text = (x) => `${Math.round(Math.min(100, x * step))} %`;
        send = (x) => x === "auto" ? this._call("fan", "set_preset_mode", { entity_id: id, preset_mode: auto }) : this._call("fan", "set_percentage", { entity_id: id, percentage: Math.round(Math.min(100, x * step)) });
      } else {
        const climate = domain === "climate", all = (climate ? a.fan_modes : a.options) || [], now = climate ? a.fan_mode : s.state;
        auto = all.find((x) => /^auto/i.test(x)) ?? null; isAuto = auto !== null && now === auto;
        const list = all.filter((x) => x !== auto);
        n = list.length; zero = /^(0|off)$/i.test(list[0] ?? ""); i = list.indexOf(now); if (i < 0) i = null;
        const last = list[n - 1];
        // "power_50" is 50 %; other words as Home Assistant translates them.
        const name = (x) => {
          if (x === undefined) return "–";
          const p = /^power[ _-]?(\d+)$/i.exec(x);
          if (p) return `${p[1]}${+p[1] > 10 ? " %" : ""}`;
          return (climate ? this._h.formatEntityAttributeValue?.(s, "fan_mode", x) : this._h.formatEntityState?.(s, x)) || x;
        };
        text = (x) => num(list[x]) !== null && num(last) !== null && /^\d+$/.test(last) ? `${list[x]} / ${last}` : name(list[x]);
        send = (x) => {
          const option = x === "auto" ? auto : list[x];
          climate ? this._call("climate", "set_fan_mode", { entity_id: id, fan_mode: option }) : this._call(domain, "select_option", { entity_id: id, option });
        };
      }
      if (!n || n < 2) return null;
      const shown = this._shown(key, isAuto ? "auto" : i);
      isAuto = shown === "auto";
      const at = isAuto ? null : shown;
      this._last ??= {};
      if (at !== null) this._last[key] = at;
      const full = zero ? n - 1 : n;
      return { n, i: at, zero, send, auto, isAuto, last: this._last[key], ratio: at === null ? 0 : (at + (zero ? 0 : 1)) / full, bars: Math.min(full, 20), label: isAuto ? t.autoOn : at === null ? "–" : text(at), off: gone(s.state) };
    }

    _read() {
      const c = this._c, st = this._h.states, cl = st[c.entity], a = cl.attributes, t = this._t;
      const unit = this._h.config?.unit_system?.temperature || "°C";
      const step = num(a.target_temp_step) || 0.5;
      const min = num(c.min_temp) ?? num(a.min_temp) ?? 7, top = num(c.max_temp) ?? num(a.max_temp) ?? 35, max = top > min ? top : min + 1;
      const set = this._shown("set", num(a.temperature));
      const temp = c.temperature_entity ? num(st[c.temperature_entity]?.state) : num(a.current_temperature);
      const status = c.status_entity ? st[c.status_entity] : null;
      const alarmState = c.alarm_entity ? st[c.alarm_entity] : null;

      this._codes = (this._h.entities?.[c.status_entity]?.platform ?? "hottoh") === "hottoh"; // or not known
      let phase = status ? phaseOf(status.state, status.attributes, c.status_map, this._codes) : null;
      if (!phase || (status && gone(status.state) && phase !== "alarm")) phase = HVAC[a.hvac_action] || (cl.state === "off" ? "off" : "heat");
      let code = phase === "alarm" && this._codes ? num(status?.attributes?.raw_state) : null;
      if (alarmState && !gone(alarmState.state)) {
        const quiet = ["off", "0", "none", "ok", "no", "no_error", "no_alarm", "ninguna", "0_0"].includes(norm(alarmState.state));
        if (!quiet) { phase = "alarm"; code = alarmState.attributes.code ?? code ?? (c.alarm_entity.startsWith("sensor.") ? alarmState.state : null); }
      }
      // A word such as "door_open" explains the alarm: show it as the reason, not as a code.
      const why = code !== null && !/^[a-z]{0,2}[ -]?\d+$/i.test(String(code)) ? code : null;
      if (why !== null) code = null;
      if (cl.state === "unavailable") phase = "offline";

      const powId = c.power_entity || (fanIsPower(this._h, c.entity) && c.fan_entity !== c.entity ? c.entity : null);
      const pow = powId ? this._control("pow", powId) : null;
      const fanId = c.fan_entity || ((a.fan_modes || []).length > 1 && powId !== c.entity ? c.entity : null);
      const fan = fanId ? this._control("fan", fanId) : null;

      let level = null;
      const lv = c.level_entity ? st[c.level_entity] : null;
      if (lv && num(lv.state) !== null) {
        const top = num(c.level_max) ?? (lv.attributes.unit_of_measurement === "%" ? 100 : num(st[c.power_entity]?.attributes.max) ?? (num(lv.state) > 10 ? 100 : 5));
        level = clamp(num(lv.state) / top * 100, 0, 100);
      }
      const known = level !== null;
      if (level === null) level = pow ? pow.ratio * 100 : 70;
      const reached = temp !== null && set !== null && temp >= set;
      if (phase === "heat" && known && level <= 15 && reached) phase = "low";
      if (phase === "low" && !known) level = 10;
      if (!["heat", "low", "stab", "ignite"].includes(phase)) level = 0;

      let hint = t[phase][1];
      if (phase === "heat") hint = norm(status?.state) === "low_pellet" ? t.lowPellet : temp === null || set === null ? "" : reached ? t.reached : hint.replace("{d}", `${this._n(set - temp)} ${unit}`);
      // The stove state often says what went wrong (door open, no pellet...).
      if (phase === "alarm" && status && !gone(status.state) && phaseOf(status.state, status.attributes, c.status_map, this._codes) === "alarm" && !["alarm", "error", "fault"].includes(norm(status.state))) hint = `${this._state(c.status_entity)}.`;
      if (phase === "alarm" && why !== null) hint = `${why === alarmState?.state ? this._state(c.alarm_entity) : why}.`;
      const on = LIT.includes(phase) || (phase === "alarm" && cl.state !== "off");
      const out = c.fan_speed_entity ? st[c.fan_speed_entity] : null;
      const real = out && out.attributes.unit_of_measurement === "%" && num(out.state) !== null ? clamp(num(out.state) / 100, 0, 1) : null;
      if (fan?.isAuto) {
        // Auto is auto: no level was chosen, so none is shown. The measured output only moves the air.
        fan.ratio = 0;
        fan.label = t.auto;
      }
      const wind = real !== null ? real * 10 : ["heat", "low", "stab", "stop"].includes(phase) && fan ? (fan.isAuto ? Math.max(2, level / 10) : fan.ratio * 10) : 0;
      return { phase, code, on, set, temp, min, max, step, level, known, unit, pow, fan, hint, wind, can: phase !== "offline" && set !== null, title: phase === "alarm" && code !== null ? `${t.alarm[0]} ${code}` : t[phase][0] };
    }

    _n(v, d) {
      const digits = d ?? ((this._m?.step ?? 0.5) < 1 || !Number.isInteger(v) ? 1 : 0);
      return new Intl.NumberFormat(this._h.locale?.language || this._h.language || "en", { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(v);
    }

    _state(id) {
      const s = this._h.states[id];
      if (!s) return "–";
      const v = num(s.state), unit = s.attributes.unit_of_measurement;
      if (v !== null && (unit === "%" || (unit && Math.abs(v) >= 100))) return `${this._n(v, 0)} ${unit}`; // no decimals on percentages and big readings
      if (this._h.formatEntityState) return this._h.formatEntityState(s);
      return gone(s.state) ? "–" : `${s.state} ${s.attributes.unit_of_measurement || ""}`.trim();
    }

    // -------------------------------------------------------- show the values

    _draw() {
      if (!this._h || !this._c || !this.$("ha-card")) return;
      const t = this._t, c = this._c, cl = this._h.states[c.entity], miss = this.$(".miss");
      miss.hidden = !!cl;
      this.$(".wrap").hidden = !cl;
      if (!cl) { miss.textContent = `${t.missing}: ${c.entity}`; return; }
      const m = this._m = this._read();
      const text = (s, v) => { const n = this.$(s); if (n && n.textContent !== v) n.textContent = v; };
      const deg = (v) => v === null ? "–" : `${this._n(v)}°`;

      text(".name", c.name || cl.attributes.friendly_name || c.entity);
      text(".state", m.title);
      text(".hint", c.compact && !["alarm", "offline"].includes(m.phase) && m.hint !== t.lowPellet && m.temp !== null ? `${t.now} ${deg(m.temp)}` : m.hint);
      if (c.compact) this.$(".stage").setAttribute("aria-label", c.name || cl.attributes.friendly_name || c.entity);
      const power = this.$(".power");
      power.setAttribute("aria-pressed", m.on);
      const ask = Date.now() < this._asked;
      text(".power span", m.on ? t.ask_off : t.ask_on);
      power.setAttribute("aria-label", ask ? (m.on ? t.ask_off : t.ask_on) : t.onoff);
      power.classList.toggle("ask", ask);
      power.disabled = m.phase === "offline";
      const scene = this.$(".scene");
      scene.classList.toggle("alarm", m.phase === "alarm");
      scene.classList.toggle("offline", m.phase === "offline");

      text(".a span", c.temperature_name || (c.room_entity ? t.stove : t.now));
      text(".a b", deg(m.temp));
      this.$(".b").hidden = !c.room_entity;
      text(".b span", c.room_name || t.room);
      text(".b b", deg(num(this._h.states[c.room_entity]?.state)));

      // Dial
      const at = (v, r = R) => { const a = (A0 + SWEEP * (v - m.min) / (m.max - m.min)) * Math.PI / 180; return [CX + r * Math.cos(a), CY + r * Math.sin(a)]; };
      const arc = (a, b) => `M${at(a)}A${R} ${R} 0 ${(b - a) / (m.max - m.min) * SWEEP > 180 ? 1 : 0} 1 ${at(b)}`;
      const key = `${m.min}|${m.max}`;
      if (this._ticks !== key || !this.$(".ticks").childNodes.length) {
        this._ticks = key;
        this.$(".track").setAttribute("d", arc(m.min, m.max));
        const span = m.max - m.min, jump = [1, 2, 5, 10, 20, 50].find((x) => span / x <= 6) || 100, marks = [];
        for (let v = Math.ceil(m.min / jump) * jump; v < m.max; v += jump) if (v - m.min > span * 0.1 && m.max - v > span * 0.1) { const p = at(v, R + 45); if (p[0] > 8 && p[0] < 392) marks.push([v, p]); }
        const p = at(m.min), q = at(m.max);
        marks.push([m.min, [p[0] - 36, p[1] + 14]], [m.max, [q[0] + 36, q[1] + 14]]);
        this.$(".ticks").innerHTML = marks.map(([v, x]) => `<text x="${x[0]}" y="${x[1]}">${this._n(v, 0)}</text>`).join("");
      }
      const show = (s, v) => { const n = this.$(s); n.style.display = v === null ? "none" : ""; if (v !== null) n.setAttribute("transform", `translate(${at(clamp(v, m.min, m.max))})`); };
      show(".mark", m.temp);
      show(".thumb", m.set);
      this.$(".todo").setAttribute("d", m.on && m.temp !== null && m.set > m.temp && m.temp < m.max ? arc(clamp(m.temp, m.min, m.max), clamp(m.set, m.min, m.max)) : "");
      this.$(".done").setAttribute("d", m.temp === null ? "" : arc(m.min, clamp(m.temp, m.min + (m.max - m.min) * 0.001, m.max)));
      if (m.set !== null) {
        const th = this.$(".thumb");
        for (const [k, v] of [["label", t.target], ["valuemin", m.min], ["valuemax", m.max], ["valuenow", m.set]]) th.setAttribute(`aria-${k}`, v);
      }

      // Small version: measured values beside the stove
      if (c.compact) {
        const air = this._h.states[c.fan_speed_entity], rows = [];
        if (m.known) {
          // What it burns now, and the limit that was set.
          const top = m.pow ? Math.round(m.pow.ratio * 100) : null, now = Math.round(m.level);
          rows.push([t.power, top === null ? `${now} %` : `${now}`, top === null ? "" : top === 100 ? "/ 100%" : ` / ${top} %`, m.level, top, top === 100]);
        }
        // The fan as it is set: a level, or auto.
        if (m.fan?.isAuto) rows.push([t.fan, t.auto, "", null]);
        else if (m.fan && m.fan.i !== null) { const [v, of] = m.fan.label.split(" / "); rows.push([t.fan, v, of ? ` / ${of}` : "", m.fan.ratio * 100]); }
        else if (air) rows.push([t.fan, this._state(c.fan_speed_entity), "", air.attributes.unit_of_measurement === "%" ? num(air.state) : null]);
        const info = this.$(".info"), show = m.phase !== "offline" && (m.level > 0 || num(air?.state) > 0); // nothing to say while it is off
        info.hidden = !show;
        this.$(".wrap").classList.toggle("with", show);
        const html = rows.map(([l, v, more, p, top = null, long = false]) => `<div><dt>${esc(l)}</dt><dd${long ? ' class="long"' : ""}>${esc(v)}${more ? `<small>${esc(more)}</small>` : ""}</dd>${p === null ? "" : `<i style="--v:${clamp(p, 0, 100)}%;--t:${clamp(Math.max(p, top ?? 0), 0, 100)}%"></i>`}</div>`).join("");
        if (this._info !== html || !info.childNodes.length) { this._info = html; info.innerHTML = html; }
      }

      // Controls
      text(".set output", deg(m.set));
      text(".set span", t.target);
      for (const [s, l] of [[".less", t.less], [".more", t.more]]) { this.$(s).disabled = !m.can; this.$(s).setAttribute("aria-label", l); }
      if (m.pow && m.known) m.pow.label = `${Math.round(m.pow.ratio * 100)} %`;
      this._steps("pow", m.pow, m.known ? t.powerMax : t.power, m.known ? (m.level ? t.burning.replace("{p}", Math.round(m.level)) : t.notBurning) : "", m.known ? m.level / 100 : null);
      this._steps("fan", m.fan, t.fan, "");

      // Data
      const own = [["smoke_entity", t.smoke], ["extractor_entity", t.extractor], ["pellet_entity", t.pellet], ["usage_entity", t.usage]].filter(([k]) => c[k]).map(([k, l]) => [c[k], l]);
      const more = [].concat(c.extra_entities || []).map((e) => typeof e === "string" ? [e, this._h.states[e]?.attributes.friendly_name || e] : [e.entity, e.name || this._h.states[e.entity]?.attributes.friendly_name || e.entity]);
      const html = [...own, ...more].map(([id, l]) => `<button data-id="${esc(id)}"><span title="${esc(l)}">${esc(l)}</span><b>${esc(this._state(id))}</b></button>`).join("");
      const stats = this.$(".stats");
      stats.hidden = !html;
      if (this._stats !== html || !stats.childNodes.length) { this._stats = html; stats.innerHTML = html; }

      const hist = this.$(".hist");
      hist.hidden = c.compact || c.show_chart === false;
      text(".hist h2", t.chart);
      const panel = !c.compact && !(c.show_controls === false && !html && hist.hidden);
      this.$(".panel").hidden = !panel;
      this.$(".wrap").classList.toggle("two", panel);
      if (!hist.hidden && !this._history) this._load();
    }

    _steps(key, ctl, label, note, now = null) {
      const box = this.$(`.${key}`);
      box.hidden = !ctl || this._c.show_controls === false;
      if (box.hidden) return;
      const steps = box.querySelector(".steps"), input = box.querySelector("input"), auto = box.querySelector(".auto");
      if (steps.querySelectorAll("i").length !== ctl.bars) {
        steps.querySelectorAll("i").forEach((n) => n.remove());
        steps.insertAdjacentHTML("afterbegin", Array.from({ length: ctl.bars }, (_, i) => `<i style="height:${28 + 72 * (i + 1) / ctl.bars}%"></i>`).join(""));
      }
      steps.querySelectorAll("i").forEach((n, i) => {
        const set = Math.round(ctl.ratio * ctl.bars), lit = now === null ? set : Math.min(set, now > 0 ? Math.max(1, Math.round(now * ctl.bars)) : 0);
        n.classList.toggle("on", i < lit);
        n.classList.toggle("max", i >= lit && i < set);
      });
      box.querySelector("label").textContent = label;
      box.querySelector("output").textContent = ctl.isAuto ? "" : ctl.label; // the button already says it
      box.querySelector(".note").textContent = note;
      box.querySelector(".note").hidden = !note;
      input.max = ctl.n - 1;
      input.disabled = ctl.off;
      if (ctl.i !== null) input.value = ctl.i;
      input.setAttribute("aria-valuetext", ctl.label);
      auto.hidden = ctl.auto === null;
      auto.textContent = this._t.auto;
      auto.setAttribute("aria-pressed", ctl.isAuto);
    }

    // --------------------------------------------------------------- history

    async _load() {
      const c = this._c;
      if (!this._h?.callWS || c.show_chart === false || c.compact || this._loading) return;
      this._loading = true;
      const t = c.temperature_entity || c.entity, s = c.status_entity || c.entity, end = Date.now(), start = end - 864e5;
      try {
        const r = await this._h.callWS({ type: "history/history_during_period", start_time: new Date(start).toISOString(), end_time: new Date(end).toISOString(), entity_ids: [...new Set([t, s])], minimal_response: false, no_attributes: false, significant_changes_only: false });
        if (c !== this._c) return;
        const temps = (r[t] || []).map((x) => [x.lu * 1000, num(c.temperature_entity ? x.s : x.a?.current_temperature)]).filter((x) => x[1] !== null);
        const on = [];
        for (const x of r[s] || []) {
          const p = c.status_entity ? phaseOf(x.s, x.a, c.status_map, this._codes) : HVAC[x.a?.hvac_action] || (x.s === "off" || gone(x.s) ? "off" : "heat");
          const lit = BURNING.includes(p) && p !== "stop", last = on[on.length - 1];
          if (lit && !(last && last[1] === null)) on.push([x.lu * 1000, null]);
          if (!lit && last && last[1] === null) last[1] = x.lu * 1000;
        }
        this._history = { start, end, temps, on: on.filter(([a, b], i) => { const n = on[i + 1]; if (n && b && n[0] - b < 18e4) { n[0] = a; return false; } return true; }).map(([a, b]) => [Math.max(a, start), b ?? end]) };
      } catch (e) {
        this._history = { start, end, temps: [], on: [] };
      } finally {
        this._loading = false;
      }
      this._chart();
    }

    _chart() {
      const svg = this.$(".chart"), d = this._history;
      if (!svg || !d || !svg.clientWidth) return;
      const t = this._t, w = svg.clientWidth, h = 160;
      this.$(".hist .note").textContent = d.temps.length > 1 ? t.chartHint : t.noData;
      svg.style.display = d.temps.length > 1 ? "" : "none";
      if (d.temps.length < 2) return;
      // About one point per 3 px is enough.
      const every = Math.max(1, Math.floor(d.temps.length / (w / 3))), pts = d.temps.filter((_, i) => i % every === 0 || i === d.temps.length - 1);
      const v = pts.map((p) => p[1]), lo = Math.min(...v), hi = Math.max(...v), span = Math.max(1, hi - lo);
      const x = (a) => 4 + (w - 8) * (clamp(a, d.start, d.end) - d.start) / (d.end - d.start), y = (a) => h - 50 - (a - lo) / span * (h - 76);
      const val = (a) => { let k = pts[0]; for (const p of pts) { if (p[0] > a) { const f = (a - k[0]) / Math.max(1, p[0] - k[0]); return mix(k[1], p[1], clamp(f, 0, 1)); } k = p; } return k[1]; };
      const line = (p) => p.map(([a, b]) => `${x(a).toFixed(1)} ${y(b).toFixed(1)}`).join("L");
      const areas = d.on.map(([a, b]) => { const p = [[a, val(a)], ...pts.filter((q) => q[0] > a && q[0] < b), [b, val(b)]]; return `<path d="M${x(a)} ${h - 26}L${line(p)}L${x(b)} ${h - 26}Z" fill="var(--fire)"/>`; }).join("");
      const hour = new Date(d.start); hour.setMinutes(0, 0, 0);
      const hours = [];
      for (let a = +hour + 36e5; a < d.end; a += 36e5) if (new Date(a).getHours() % 6 === 0) hours.push(a);
      const iHi = v.indexOf(hi), iLo = v.indexOf(lo);
      const tag = (i, up) => { const px = clamp(x(pts[i][0]), 22, w - 22); return `<text x="${px}" y="${y(v[i]) + (up ? -10 : 18)}" text-anchor="middle">${this._n(v[i], 1)}°</text>`; };
      svg.setAttribute("aria-label", `${t.chart}: ${this._n(lo, 1)}° – ${this._n(hi, 1)}°`);
      svg.innerHTML = `${areas}<path d="M${line(pts)}" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M4 ${h - 26}H${w - 4}" stroke="currentColor"/>`
        + hours.map((a) => `<text x="${clamp(x(a), 18, w - 18)}" y="${h - 7}" text-anchor="middle">${new Date(a).getHours()}:00</text>`).join("")
        + tag(iHi, true) + (Math.abs(x(pts[iHi][0]) - x(pts[iLo][0])) > 50 ? tag(iLo, false) : "");
    }

    // ------------------------------------------------- fire, air and pellets

    _startFire() {
      const cv = this.$(".fire"), gl = this._gl = cv.getContext("webgl", { alpha: true, premultipliedAlpha: true });
      this._u = null;
      if (gl) {
        const shader = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o; };
        const p = gl.createProgram();
        gl.attachShader(p, shader(gl.VERTEX_SHADER, VERT));
        gl.attachShader(p, shader(gl.FRAGMENT_SHADER, FRAG));
        gl.linkProgram(p);
        if (gl.getProgramParameter(p, gl.LINK_STATUS)) {
          gl.useProgram(p);
          gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
          gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
          const l = gl.getAttribLocation(p, "p");
          gl.enableVertexAttribArray(l);
          gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
          this._u = Object.fromEntries(["t", "f", "e", "r", "k"].map((n) => [n, gl.getUniformLocation(p, n)]));
        }
      }
      this._g = this.$(".fx").getContext("2d");
      this._air = [];
      this._pel = [];
      this._wall = "";
    }

    _size() {
      const cv = this.$(".fire"), fx = this.$(".fx");
      if (!cv || !fx || !fx.clientWidth) return;
      const r = Math.min(2, window.devicePixelRatio || 1);
      fx.width = fx.clientWidth * r; fx.height = fx.clientHeight * r;
      cv.width = Math.max(1, Math.round(cv.clientWidth * r)); cv.height = Math.max(1, Math.round(cv.clientHeight * r));
    }

    _run() {
      if (this._raf || !this.isConnected) return;
      this._then = performance.now();
      const loop = (now) => {
        this._raf = 0;
        if (!this._seen || !this.isConnected) return;
        this._frame(now);
        this._raf = requestAnimationFrame(loop);
      };
      this._raf = requestAnimationFrame(loop);
    }

    _frame(now) {
      const m = this._m, z = this._sim, gl = this._gl;
      if (!m) return;
      const still = this._c.animations === false || matchMedia("(prefers-reduced-motion:reduce)").matches;
      const dt = Math.min(0.05, (now - this._then) / 1000);
      this._then = now;
      if (!still) z.clock += dt;
      const goal = { ignite: 0.13, stab: 0.36, stop: 0.07 }[m.phase] ?? (["heat", "low"].includes(m.phase) ? mix(0.27, 1, clamp((m.level - 5) / 95, 0, 1)) : 0);
      const hot = BURNING.includes(m.phase), alarm = m.phase === "alarm", warmth = alarm || m.phase === "offline" ? 0 : 0.6 + 0.4 * goal;
      if (z.first) { z.first = false; z.fire = goal; z.ember = hot ? 1 : 0; z.warm = goal ? warmth : 0; }
      z.fire += (goal - z.fire) * Math.min(1, dt * 1.3);
      z.ember += ((hot ? 1 : 0) - z.ember) * dt * (hot ? 1.2 : 0.45);
      z.warm += ((goal ? warmth : 0) - z.warm) * dt * 0.9;

      const wall = css(alarm ? [140, 20, 28] : blend(this._wallOff, this._wallOn, z.warm));
      if (wall !== this._wall) { this._wall = wall; this.$("ha-card").style.setProperty("--wall", wall); }
      const flick = still ? 1 : 0.9 + 0.1 * Math.sin(z.clock * 9) * Math.sin(z.clock * 5.3), light = clamp(z.fire * flick, 0, 1);
      this.$(".glow").style.opacity = light * 0.85;
      this.$(".spill").style.opacity = light * 0.55;

      if (this._u) {
        const cv = gl.canvas, u = this._u, a = this._accent;
        gl.viewport(0, 0, cv.width, cv.height);
        gl.uniform1f(u.t, z.clock); gl.uniform1f(u.f, z.fire); gl.uniform1f(u.e, z.ember); gl.uniform1f(u.r, cv.width / cv.height);
        gl.uniform3f(u.k, a[0] / 255, a[1] / 255, a[2] / 255);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }

      // Air and pellets, in units of 504 across the stove.
      const g = this._g, fx = g.canvas, k = fx.width / (504 * 1.6), H = 504 * this._box.h / this._box.w, c = this._place;
      g.setTransform(k, 0, 0, k, 0, 0);
      g.clearRect(0, 0, fx.width / k, fx.height / k);
      if (still) return;
      g.translate(504 * 0.3, AIR);
      const up = H * c.vent_top / 100, air = this._air, pel = this._pel;
      if (m.wind > 0 && Math.random() < dt * m.wind * 2.6) air.push({ x: 100 + Math.random() * 304, l: 0, s: 0.32 + m.wind * 0.035, a: Math.random() * 6 });
      g.lineCap = "round";
      for (let i = air.length; i--;) {
        const p = air[i];
        p.l += dt * p.s;
        if (p.l >= 1) { air.splice(i, 1); continue; }
        const side = (p.x - 252) / 152;
        g.beginPath();
        for (let j = 0; j <= 10; j++) {
          const q = clamp(p.l - 0.034 * j, 0, 1), X = p.x + side * q * 150 + Math.sin(q * 9 + p.a) * 13 * q, Y = up - q * 300 + Math.sin(q * 3.1) * 46;
          j ? g.lineTo(X, Y) : g.moveTo(X, Y);
        }
        g.strokeStyle = `rgba(255,226,200,${Math.sin(p.l * Math.PI) * 0.2})`;
        g.lineWidth = 9 + p.l * 17;
        g.stroke();
      }
      const gx = 5.04 * (c.glass_left + c.glass_width / 2), top = H * (c.glass_top + c.glass_height * 0.72) / 100, end = H * (c.glass_top + c.glass_height * 0.88) / 100;
      const rate = m.phase === "load" ? 13 : m.phase === "heat" || m.phase === "low" ? m.level / 60 : 0;
      if (Math.random() < dt * rate) pel.push({ x: gx + (Math.random() - 0.5) * 40, y: top, v: 40, r: Math.random() * 3, z: 0, e: end + (Math.random() - 0.5) * 15 });
      for (let i = pel.length; i--;) {
        const p = pel[i];
        if (p.y < p.e) { p.v += 900 * dt; p.y = Math.min(p.e, p.y + p.v * dt); p.r += dt * 6; } else p.z += dt;
        if (p.z > (z.fire > 0.2 ? 0.15 : 5)) { pel.splice(i, 1); continue; }
        g.save(); g.translate(p.x, p.y); g.rotate(p.r);
        g.fillStyle = "#d9a25f"; g.fillRect(-9, -3.5, 18, 7); g.fillStyle = "#8f5c2b"; g.fillRect(-9, 1, 18, 2.5);
        g.restore();
      }
    }
  }

  if (!customElements.get(TAG)) customElements.define(TAG, PelletFlameCard);
  window.customCards = window.customCards || [];
  if (!window.customCards.some((c) => c.type === TAG)) window.customCards.push({ type: TAG, name: "Pellet Flame Card", description: "An animated pellet stove, with your own entities.", preview: true, documentationURL: "https://github.com/paskyecijano/pellet-flame-card" });
  console.info(`%c PELLET-FLAME-CARD ${VERSION} `, "background:#f2541b;color:#fff");
})();
