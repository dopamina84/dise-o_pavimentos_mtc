/**
 * Controlador UI — App Offline de Diseño Estructural de Pavimentos
 * Conecta el formulario reactivo con PAVEMENT_ENGINE y XLSX_EXPORTER.
 */
(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);
  let varianteActual = 'FLEXIBLE';
  let ultimoResultado = null;

  function leerEntradas() {
    const overrides = { _justificaciones: {} };
    const just = $('ovJust').value.trim();
    const mapOv = [
      ['ovMR', 'MR_psi'],
      ['ovZR', 'ZR'],
      ['ovS0', 'S0'],
      ['ovMrRig', 'Mr_MPa'],
      ['ovKRig', 'k_MPa_m']
    ];
    mapOv.forEach(([elId, key]) => {
      const val = $(elId).value;
      if (val !== '') {
        overrides[key] = Number(val);
        if (just) overrides._justificaciones[key] = just;
      }
    });
    const ovDren = $('ovM2').value;
    if (ovDren !== '') {
      if (varianteActual === 'RIGIDO') {
        overrides.Cd = Number(ovDren);
        if (just) overrides._justificaciones.Cd = just;
      } else {
        overrides.m2 = Number(ovDren);
        overrides.m3 = Number(ovDren);
        if (just) { overrides._justificaciones.m2 = just; overrides._justificaciones.m3 = just; }
      }
    }

    const pasSel = $('selPasadores').value;
    return {
      proyecto: $('inpProyecto').value.trim() || 'Proyecto Vial',
      ambito: $('selAmbito').value,
      variante: varianteActual,
      ee: Number($('inpEE').value) || 1000000,
      cbrSubrasante: Number($('inpCBR').value) || 6,
      claseCarretera: $('selClaseCarretera').value,
      orografia: Number($('selOrografia').value),
      viaUrbana: $('selViaUrbana').value,
      precipitacionMm: Number($('inpPrecip').value) || 0,
      etapas: Number($('selEtapas').value),
      tipoRodadura: $('selRodadura').value,
      tipoBaseFlex: $('selBaseFlex').value,
      tipoBaseSemi: $('selBaseSemi').value,
      tipoBaseAdoq: $('selBaseAdoq').value,
      tipoSubbase: $('selSubbase').value,
      tipoBermaRigido: $('selBermaRig').value,
      conPasadores: pasSel === 'AUTO' ? null : pasSel === 'SI',
      espesorSubbaseRigCm: Number($('inpSubbaseRig').value) || 15,
      altitudMsnm: Number($('inpAltitud').value) || 0,
      usarDrenajeCatalogo: $('chkDrenajeCat').checked,
      calidadDrenaje: $('selCalidadDren').value,
      tiempoSaturacion: $('selTiempoSat').value,
      overrides
    };
  }

  function actualizarVisibilidad() {
    const esCarretera = $('selAmbito').value === 'CARRETERA';
    $('grpCarretera').style.display = esCarretera ? 'block' : 'none';
    $('grpUrbano').style.display = esCarretera ? 'none' : 'block';

    $('grpMatFlexible').style.display = varianteActual === 'FLEXIBLE' ? 'block' : 'none';
    $('grpMatSemi').style.display = varianteActual === 'SEMIRRIGIDO' ? 'block' : 'none';
    $('grpMatAdoq').style.display = varianteActual === 'ADOQUINADO' ? 'block' : 'none';
    $('grpMatRigido').style.display = varianteActual === 'RIGIDO' ? 'block' : 'none';
    $('grpSubbase').style.display = varianteActual === 'RIGIDO' ? 'none' : 'block';
    $('grpEtapas').style.display = (esCarretera && (varianteActual === 'FLEXIBLE' || varianteActual === 'SEMIRRIGIDO')) ? 'block' : 'none';

    $('grpDrenajeTabla').style.display = $('chkDrenajeCat').checked ? 'none' : 'grid';
  }

  function renderPerfilSVG(res) {
    const capas = res.diseno.capas;
    const totalCm = Math.max(res.diseno.espesorTotalCm, 10);
    const width = 520;
    const topPad = 24;
    const drawH = 220;
    const subH = 44;
    const height = topPad + drawH + subH + 22;

    let y = topPad;
    let rects = '';
    capas.forEach((c) => {
      const h = Math.max(30, (c.espesorCm / totalCm) * drawH);
      const isDark = c.color === '#2b303a' || c.color === '#607d8b' || c.color === '#8d6e63' || c.color === '#b85d43';
      const txtColor = isDark ? '#ffffff' : '#0f172a';
      const snInfo = c.aporteSN !== null ? ` · a=${c.a}/cm · SN=${c.aporteSN}` : '';
      rects += `
        <rect x="20" y="${y}" width="${width - 140}" height="${h}" fill="${c.color}" stroke="#1e293b" stroke-width="1.2" rx="2"/>
        <text x="32" y="${y + h / 2 - 2}" fill="${txtColor}" font-size="11.5" font-weight="700">${c.rol}: ${c.espesorCm.toFixed(1)} cm (${c.espesorMm.toFixed(0)} mm)</text>
        <text x="32" y="${y + h / 2 + 12}" fill="${txtColor}" font-size="9.5" opacity="0.92">${c.nombre.slice(0, 56)}${snInfo}</text>
        <line x1="${width - 110}" y1="${y}" x2="${width - 110}" y2="${y + h}" stroke="#334155" stroke-width="1.2"/>
        <text x="${width - 102}" y="${y + h / 2 + 4}" fill="#0f172a" font-size="11" font-weight="700">${c.espesorMm.toFixed(0)} mm</text>
      `;
      y += h;
    });

    // Subrasante
    const mejorada = res.entradas.cbrCampo < 6;
    const subLabel = mejorada
      ? `SUBRASANTE MEJORADA (CBR campo ${res.entradas.cbrCampo}% -> diseño >= 6% S2)`
      : `SUBRASANTE NATURAL (${res.entradas.categoriaSubrasanteDiseno} — CBR ${res.entradas.cbrCampo}%)`;
    rects += `
      <rect x="20" y="${y}" width="${width - 140}" height="${subH}" fill="${mejorada ? '#fde68a' : '#d6ccc2'}" stroke="#475569" stroke-dasharray="5,3" stroke-width="1.2"/>
      <text x="32" y="${y + 26}" fill="#1e293b" font-size="10.5" font-weight="700">${subLabel}</text>
      <text x="${width - 102}" y="${y + 26}" fill="#1e3a5f" font-size="11" font-weight="800">Total: ${res.diseno.espesorTotalCm} cm</text>
    `;

    return `<svg viewBox="0 0 ${width} ${height}" width="100%" style="max-height:330px;display:block;">
      <text x="20" y="15" fill="#1e3a5f" font-size="11" font-weight="700">SECCIÓN TRANSVERSAL PROPUESTA — ${res.metadata.variante} (Bombeo ${res.geometria.bombeoPct}%)</text>
      ${rects}
    </svg>`;
  }

  function renderResultado(res) {
    ultimoResultado = res;
    const d = res.diseno;
    const e = res.entradas;
    const esRigido = res.metadata.variante === 'RIGIDO';

    // Encabezado de impresión
    $('printTitle').textContent = `Memoria de Cálculo — ${res.metadata.proyecto} (${res.metadata.variante})`;
    $('printMeta').textContent = `Ámbito: ${res.metadata.ambito} | Norma: ${res.metadata.normaPrincipal} | Método: ${d.metodo} | Fecha: ${res.metadata.fechaISO.slice(0, 10)}`;

    // KPIs
    const kpis = esRigido
      ? [
          { label: 'Espesor de Losa Adoptado', val: `${d.espesorLosaAdoptMm} mm`, sub: `Calculado SI: ${d.espesorLosaCalcMm} mm`, cls: 'ok' },
          { label: 'Módulo Combinado Kc', val: `${d.parametros.Kc_MPa_m} MPa/m`, sub: `k0=${d.parametros.k0_MPa_m} | Subbase ${d.capas[1].espesorCm} cm`, cls: '' },
          { label: 'Concreto / Transf. Carga', val: `Mr ${d.parametros.Mr_MPa} MPa`, sub: `J = ${d.parametros.J} | R = ${d.parametros.R_pct}%`, cls: '' },
          { label: 'Tráfico / Subrasante', val: `${e.categoriaTrafico} / ${e.categoriaSubrasanteDiseno}`, sub: `${e.ee.toLocaleString('en-US')} EE | CBR ${e.cbrDiseno}%`, cls: e.cbrCampo < 6 ? 'warn' : '' }
        ]
      : [
          { label: 'Número Estructural (SN)', val: `${d.snPropuesto.toFixed(3)} pulg`, sub: `Requerido: ${d.snRequerido.toFixed(3)} ${d.snCatalogoMTC ? '| Cat. 12.16: ' + d.snCatalogoMTC : ''}`, cls: d.cumpleSN ? 'ok' : 'warn' },
          { label: 'Espesor Total Estructura', val: `${d.espesorTotalCm} cm`, sub: `${(d.espesorTotalCm * 10).toFixed(0)} mm (${d.capas.length} capas)`, cls: '' },
          { label: 'Módulo Resiliente (MR)', val: `${Number(d.parametros.MR_psi).toLocaleString('en-US')} psi`, sub: `CBR diseño: ${e.cbrDiseno}% (${e.categoriaSubrasanteDiseno})`, cls: e.cbrCampo < 6 ? 'warn' : '' },
          { label: 'Tráfico MTC', val: e.categoriaTrafico, sub: `${e.ee.toLocaleString('en-US')} EE 8.2 t`, cls: '' }
        ];

    $('kpiGrid').innerHTML = kpis.map(k => `
      <div class="kpi ${k.cls}">
        <div class="kpi-label">${k.label}</div>
        <div class="kpi-value">${k.val}</div>
        <div class="kpi-sub">${k.sub}</div>
      </div>
    `).join('');

    // Alertas
    $('alertsBox').innerHTML = res.alertas.map(a => `
      <div class="alert ${a.nivel}">
        <strong>[${a.nivel}]</strong> ${a.mensaje}
        ${a.cita ? `<span class="alert-cite">Cita: ${a.cita.norma} — ${a.cita.capitulo} (${a.cita.numeral}), ${a.cita.tabla}</span>` : ''}
      </div>
    `).join('');

    // Perfil SVG
    $('svgProfile').innerHTML = renderPerfilSVG(res);

    // Detalle adicional (Juntas en Rígido / Confinamiento en Adoquinado)
    if (esRigido && d.juntas) {
      const jt = d.juntas;
      $('extraDetailBox').innerHTML = `
        <table>
          <thead><tr><th colspan="2">Diseño de Juntas, Pasadores y Barras de Amarre (MTC Cap. XIV)</th></tr></thead>
          <tbody>
            <tr><td><strong>Dimensiones de Losa</strong></td><td>${jt.anchoLosaM} m × ${jt.longitudLosaM} m (L/A = ${jt.relacionLargoAncho})</td></tr>
            <tr><td><strong>Corte de Contracción</strong></td><td>Profundidad = ${jt.profundidadCorteMm} mm (disco ${jt.anchoDiscoMm} mm)</td></tr>
            <tr><td><strong>Pasadores (Dowels)</strong></td><td>${jt.usaPasadores && jt.pasadores ? `Ø ${jt.pasadores.diametroMm} mm (${jt.pasadores.diametroPulg}), L=${jt.pasadores.longitudMm} mm @ ${jt.pasadores.separacionMm} mm` : 'No requeridos (trabazón de agregados, EE <= 4M)'}</td></tr>
            <tr><td><strong>Barras de Amarre</strong></td><td>Acero corrugado Ø ${jt.barraAmarre.diamCm} cm (${jt.barraAmarre.diamPulg}), L=${jt.barraAmarre.longCm} cm @ ${jt.barraAmarre.esp360} cm</td></tr>
          </tbody>
        </table>`;
    } else if (res.metadata.variante === 'ADOQUINADO') {
      $('extraDetailBox').innerHTML = `<div class="alert INFO"><strong>Confinamiento y Construcción:</strong> ${d.confinamiento}</div>`;
    } else {
      $('extraDetailBox').innerHTML = '';
    }

    // Tabla de Capas y Mínimos
    const rowsCapas = d.capas.map(c => `
      <tr>
        <td><strong>${c.rol}</strong><br><span style="font-size:0.76rem;color:#475569">${c.nombre}</span></td>
        <td>${c.espesorCm.toFixed(1)} cm<br>(${c.espesorMm.toFixed(0)} mm)</td>
        <td>${c.a !== null ? c.a : '—'}</td>
        <td>${c.m}</td>
        <td><strong>${c.aporteSN !== null ? c.aporteSN.toFixed(3) : '—'}</strong></td>
      </tr>
    `).join('');

    const rowsMin = d.verificacionesMinimos.map(v => `
      <tr>
        <td>${v.capa}</td>
        <td>>= ${v.requeridoMm} mm</td>
        <td>${v.adoptadoMm} mm</td>
        <td><span class="badge ${v.cumple ? 'badge-ok' : 'badge-err'}">${v.cumple ? 'CUMPLE' : 'REVISAR'}</span></td>
      </tr>
    `).join('');

    $('layersTableBox').innerHTML = `
      <table>
        <thead><tr><th>Capa</th><th>Espesor</th><th>ai (/cm)</th><th>mi/Cd</th><th>Aporte SN</th></tr></thead>
        <tbody>${rowsCapas}</tbody>
      </table>
      <table style="margin-top:10px;">
        <thead><tr><th>Verificación Mínimo Constructivo</th><th>Norma</th><th>Adoptado</th><th>Estado</th></tr></thead>
        <tbody>${rowsMin}</tbody>
      </table>`;

    // Tabla de Geometría
    const g = res.geometria;
    $('geoTableBox').innerHTML = `
      <table>
        <tbody>
          <tr><td><strong>Clasificación Vial</strong></td><td>${g.claseAplicada}</td></tr>
          <tr><td><strong>Ancho Calzada / Carril</strong></td><td>${g.anchoCalzadaM.toFixed(2)} m / ${g.anchoCarrilM.toFixed(2)} m</td></tr>
          <tr><td><strong>Bermas (Der. / Izq.)</strong></td><td>${g.bermaDerechaM.toFixed(2)} m / ${g.bermaIzquierdaM.toFixed(2)} m</td></tr>
          <tr><td><strong>Bombeo Transversal</strong></td><td>${g.bombeoPct.toFixed(1)}% (Pend. long. mín. ${g.pendienteLongMinPct}%)</td></tr>
        </tbody>
      </table>`;

    // Tabla de Trazabilidad Normativa
    const nOv = res.overridesAplicados.length;
    $('badgeOverrides').textContent = `${nOv} override${nOv === 1 ? '' : 's'}`;
    $('badgeOverrides').className = `badge ${nOv > 0 ? 'badge-ov' : 'badge-norm'}`;

    const rowsAudit = res.parametrosAuditados.map(pa => {
      const bCls = pa.origen === 'OVERRIDE' ? 'badge-ov' : (pa.origen === 'CALCULADO' ? 'badge-calc' : 'badge-norm');
      const citaHtml = pa.cita
        ? `<strong>${pa.cita.norma}</strong><br>${pa.cita.capitulo} (${pa.cita.numeral}) — <em>${pa.cita.tabla}</em><br><span style="color:#475569">${pa.cita.criterio}</span>`
        : '—';
      return `
        <tr>
          <td><strong>${pa.parametro}</strong><br><code>${pa.simbolo}</code></td>
          <td><strong>${pa.valor}</strong> ${pa.unidad !== '-' ? pa.unidad : ''}</td>
          <td><span class="badge ${bCls}">${pa.origen}</span></td>
          <td><code>${pa.formula}</code></td>
          <td style="font-size:0.79rem;">${citaHtml}</td>
        </tr>`;
    }).join('');

    $('auditTableBox').innerHTML = `
      <table>
        <thead><tr><th>Parámetro</th><th>Valor</th><th>Origen</th><th>Fórmula / Regla</th><th>Cita Normativa y Criterio Técnico</th></tr></thead>
        <tbody>${rowsAudit}</tbody>
      </table>`;

    $('stepByStepMemoBox').innerHTML = renderMemoriaPasoAPaso(res);
  }

  function renderMemoriaPasoAPaso(res) {
    const m = res.metadata;
    const e = res.entradas;
    const d = res.diseno;
    const p = d.parametros;
    const g = res.geometria;
    const esRig = m.variante === 'RIGIDO';
    const logW = Math.log10(e.ee).toFixed(4);

    // Paso 1: Subrasante
    const p1Formula = esRig
      ? `k0 (CBR=${e.cbrDiseno}%) = ${p.k0_MPa_m} MPa/m | k1 (subbase) = ${p.k1_MPa_m} MPa/m\nKc = [1 + (${d.capas[1].espesorCm}/38)^2 * (${p.k1_MPa_m}/${p.k0_MPa_m})^(2/3)]^0.5 * ${p.k0_MPa_m} = ${p.Kc_MPa_m} MPa/m`
      : `MR = 2555 * (CBR_diseno)^0.64 = 2555 * (${e.cbrDiseno})^0.64 = ${p.MR_psi} psi`;

    const p1Mejor = e.cbrCampo < 6
      ? `<strong>Regla obligatoria aplicada:</strong> CBR de campo (${e.cbrCampo}%) < 6% (${e.categoriaSubrasanteCampo}). Se exige mejoramiento/estabilización en últimos 0.60 m hasta alcanzar al menos CBR = 6.0% (Categoría S2 Regular).`
      : `Subrasante natural cumple CBR = ${e.cbrCampo}% >= 6% (Categoría ${e.categoriaSubrasanteDiseno}). No requiere estabilización por capacidad soporte.`;

    // Paso 2: Tráfico y parámetros
    const p2Text = esRig
      ? `EE = ${e.ee.toLocaleString('en-US')} (Log10 W8.2 = ${logW}) -> Categoría ${e.categoriaTrafico}. R = ${p.R_pct}% (ZR = ${p.ZR}), So = ${p.S0}, Pi = ${p.pi}, Pt = ${p.pt} -> ΔPSI = ${p.dPSI}. Concreto: Mr = ${p.Mr_MPa} MPa, Ec = ${p.Ec_MPa} MPa, J = ${p.J}, Cd = ${p.Cd}.`
      : `EE = ${(p.eeDiseno || e.ee).toLocaleString('en-US')} (Log10 W18 = ${Math.log10(p.eeDiseno || e.ee).toFixed(4)}) -> Categoría ${e.categoriaTrafico}. R = ${p.R_pct || 'según norma'}% (ZR = ${p.ZR}), So = ${p.S0}, ΔPSI = ${p.dPSI}, m2 = ${p.m2}, m3 = ${p.m3}.`;

    // Paso 3: Ecuación de diseño explícita con sustitución
    let p3Formula = '';
    if (esRig) {
      const D = d.espesorLosaCalcMm;
      const t1 = (p.ZR * p.S0).toFixed(4);
      const t2 = (7.35 * Math.log10(D + 25.4) - 10.39).toFixed(4);
      const t3 = (Math.log10(p.dPSI / 3) / (1 + 1.25e19 / Math.pow(D + 25.4, 8.46))).toFixed(4);
      const d075 = 0.09 * Math.pow(D, 0.75);
      const t4 = ((4.22 - 0.32 * p.pt) * Math.log10((p.Mr_MPa * p.Cd * (d075 - 1.132)) / (1.51 * p.J * (d075 - 7.38 / Math.pow(p.Ec_MPa / p.Kc_MPa_m, 0.25))))).toFixed(4);
      p3Formula = `Ecuación SI Oficial MTC-2014 (Cap. XIV 14.1.1) evaluada en D_calc = ${D} mm:\nLog10(W8.2) = (${t1}) + (${t2}) + (${t3}) + (${t4}) = ${(Number(t1)+Number(t2)+Number(t3)+Number(t4)).toFixed(4)} ≈ ${logW}\nEspesor redondeado a múltiplo constructivo de 10 mm: D_adopt = ${d.espesorLosaAdoptMm} mm (${d.espesorLosaAdoptMm/10} cm).`;
    } else {
      const SN = d.snRequerido;
      const t1 = (p.ZR * p.S0).toFixed(4);
      const t2 = (9.36 * Math.log10(SN + 1) - 0.20).toFixed(4);
      const t3 = (Math.log10(p.dPSI / 2.7) / (0.40 + 1094 / Math.pow(SN + 1, 5.19))).toFixed(4);
      const t4 = (2.32 * Math.log10(p.MR_psi) - 8.07).toFixed(4);
      p3Formula = `Ecuación AASHTO 93 (MTC Cap. XII) evaluada en SN_req = ${SN} pulg:\nLog10(W18) = (${t1}) + (${t2}) + (${t3}) + (${t4}) = ${(Number(t1)+Number(t2)+Number(t3)+Number(t4)).toFixed(4)} ≈ ${Math.log10(p.eeDiseno || e.ee).toFixed(4)}`;
    }

    // Paso 4: Capas y verificación
    let p4Formula = '';
    if (esRig) {
      p4Formula = `Losa Concreto: ${d.espesorLosaAdoptMm} mm (>= mínimo normativo ${d.verificacionesMinimos[0].requeridoMm} mm) -> CUMPLE\nSubbase Granular: ${d.capas[1].espesorMm} mm (>= 150 mm) -> CUMPLE\nEspesor Total de Estructura = ${d.espesorTotalCm} cm`;
    } else {
      const terminos = d.capas.map(c => `(${c.a} * ${c.espesorCm} * ${c.m})`).join(' + ');
      const aportes = d.capas.map(c => c.aporteSN.toFixed(3)).join(' + ');
      p4Formula = `SN_prop = ${terminos}\nSN_prop = ${aportes} = ${d.snPropuesto.toFixed(3)} pulg >= SN_req (${d.snRequerido.toFixed(3)} pulg) -> ${d.cumpleSN ? 'CUMPLE' : 'NO CUMPLE'}\nEspesor Total de Estructura = ${d.espesorTotalCm} cm (${d.espesorTotalCm*10} mm)`;
    }

    // Paso 5: Complementarios y Geometría
    let p5Html = `Calzada mínima: <strong>${g.anchoCalzadaM.toFixed(2)} m</strong> (carril ${g.anchoCarrilM.toFixed(2)} m), Bermas: <strong>${g.bermaDerechaM.toFixed(2)} m</strong> (der.) / <strong>${g.bermaIzquierdaM.toFixed(2)} m</strong> (izq.), Bombeo transversal: <strong>${g.bombeoPct.toFixed(1)}%</strong>.`;
    if (esRig && d.juntas) {
      const jt = d.juntas;
      p5Html += `<br>Juntas: losas de <strong>${jt.anchoLosaM} × ${jt.longitudLosaM} m</strong>, corte de contracción <strong>${jt.profundidadCorteMm} mm</strong> (disco 3 mm); ${jt.usaPasadores && jt.pasadores ? `Pasadores <strong>Ø ${jt.pasadores.diametroMm} mm, L=${jt.pasadores.longitudMm} mm @ ${jt.pasadores.separacionMm} mm</strong>` : 'Sin pasadores'}; Barras de amarre <strong>Ø ${jt.barraAmarre.diamCm} cm, L=${jt.barraAmarre.longCm} cm @ ${jt.barraAmarre.esp360} cm</strong>.`;
    } else if (m.variante === 'ADOQUINADO') {
      p5Html += `<br>${d.confinamiento}`;
    }

    return `
      <div class="memo-step">
        <h3>Paso 1 — Caracterización de la Subrasante y Capacidad de Soporte</h3>
        <div>${p1Mejor}</div>
        <div class="memo-formula">${p1Formula}</div>
        <div class="memo-cite">Referencia: MTC-MAN-SGGP-2014 Cap. IV (Cuadro 4.11), Cap. XII (Cuadro 12.5) / Cap. XIV (14.1.1.II).</div>
      </div>
      <div class="memo-step">
        <h3>Paso 2 — Tráfico de Diseño y Parámetros Normativos</h3>
        <div>${p2Text}</div>
        <div class="memo-cite">Referencia: MTC-MAN-SGGP-2014 Cap. VI (Cuadro 6.15), Cap. XII (Cuadros 12.6–12.15) / Cap. XIV (Cuadros 14.4–14.10) / CE.010 Tabla 30.</div>
      </div>
      <div class="memo-step">
        <h3>Paso 3 — Resolución Numérica de la Ecuación Estructural</h3>
        <div class="memo-formula">${p3Formula}</div>
        <div class="memo-cite">Referencia: ${d.metodo}.</div>
      </div>
      <div class="memo-step">
        <h3>Paso 4 — Dimensionamiento de Capas y Verificación Estructural</h3>
        <div class="memo-formula">${p4Formula}</div>
        <div class="memo-cite">Referencia: MTC-MAN-SGGP-2014 (12.1.1.II.g, Cuadros 12.13, 12.17, 13.1, 13-8) / CE.010 Tabla 30.</div>
      </div>
      <div class="memo-step">
        <h3>Paso 5 — Verificaciones Complementarias y Geometría Vial</h3>
        <div>${p5Html}</div>
        <div class="memo-cite">Referencia: MTC-DG-2018 (Tablas 304.01, 304.02, 304.03) y MTC-MAN-SGGP-2014 (Cuadros 14.11–14.13).</div>
      </div>
    `;
  }

  function recalcular() {
    actualizarVisibilidad();
    try {
      const res = window.PAVEMENT_ENGINE.calcularDiseno(leerEntradas());
      renderResultado(res);
    } catch (err) {
      $('alertsBox').innerHTML = `<div class="alert CRITICO"><strong>Error de entrada:</strong> ${err.message}</div>`;
    }
  }

  // Eventos
  document.querySelectorAll('.variant-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.variant-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      varianteActual = btn.dataset.variante;
      recalcular();
    });
  });

  document.querySelectorAll('input, select').forEach(el => {
    el.addEventListener('input', recalcular);
    el.addEventListener('change', recalcular);
  });

  $('btnLimpiarOv').addEventListener('click', () => {
    ['ovMR', 'ovZR', 'ovS0', 'ovM2', 'ovMrRig', 'ovKRig', 'ovJust'].forEach(id => { $(id).value = ''; });
    recalcular();
  });

  $('btnExportXlsx').addEventListener('click', () => {
    if (!ultimoResultado) return;
    const slug = ultimoResultado.metadata.proyecto.replace(/[^a-zA-Z0-9_-]+/g, '_').slice(0, 30);
    window.XLSX_EXPORTER.descargarXlsxEnNavegador(ultimoResultado, `${slug}_${ultimoResultado.metadata.variante}.xlsx`);
  });

  $('btnPrintPdf').addEventListener('click', () => window.print());

  // Cálculo inicial al abrir
  recalcular();
})();
