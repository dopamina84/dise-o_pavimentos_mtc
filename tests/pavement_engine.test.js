const test = require('node:test');
const assert = require('node:assert/strict');
const PE = require('../engine/pavement_engine.js');
const XLSX = require('../engine/xlsx_exporter.js');

test('Subrasante S0/S1 (CBR < 6%) emite alerta crítica y eleva CBR de diseño a 6% (MTC Cap. IV/IX)', () => {
  const res = PE.calcularDiseno({ ambito: 'CARRETERA', variante: 'FLEXIBLE', ee: 1200000, cbrSubrasante: 3.5 });
  assert.equal(res.entradas.categoriaSubrasanteCampo, 'S1');
  assert.equal(res.entradas.categoriaSubrasanteDiseno, 'S2');
  assert.equal(res.entradas.cbrDiseno, 6.0);
  assert.ok(res.alertas.some(a => a.nivel === 'CRITICO' && a.mensaje.includes('CBR = 3.5% < 6%')));
});

test('Correlación TRRL MTC Cuadro 12.5: MR = 2555 * CBR^0.64', () => {
  const mr6 = PE.calcularMR_TRRL(6);
  const mr10 = PE.calcularMR_TRRL(10);
  assert.ok(Math.abs(mr6 - 8042.81) < 0.05);
  assert.ok(Math.abs(mr10 - 11152.98) < 0.05);
});

test('Pavimento Flexible (Carretera MTC-2014): equilibrio ecuación SN, catálogo Cuadro 12.16 y mínimos Cuadro 12.17', () => {
  const res = PE.calcularDiseno({
    proyecto: 'Carretera Prueba Flexible',
    ambito: 'CARRETERA',
    variante: 'FLEXIBLE',
    ee: 3000000,
    cbrSubrasante: 10,
    tipoRodadura: 'CAC',
    tipoBaseFlex: 'BG_CBR80',
    tipoSubbase: 'SBG_CBR40'
  });
  assert.equal(res.entradas.categoriaTrafico, 'Tp6');
  assert.equal(res.diseno.snCatalogoMTC, 3.395);
  assert.equal(res.diseno.cumpleSN, true);
  assert.ok(res.diseno.snPropuesto >= res.diseno.snRequerido);

  // Verificar equilibrio exacto de la ecuación AASHTO 93 Flexible
  const p = res.diseno.parametros;
  const logWCalc = PE.log10W18Flexible(res.diseno.snRequerido, p.ZR, p.S0, p.dPSI, p.MR_psi);
  assert.ok(Math.abs(logWCalc - Math.log10(3000000)) < 0.01);

  // Verificar mínimo constructivo Cuadro 12.17 para Tp6 (CAC >= 90 mm, BG >= 200 mm)
  assert.ok(res.diseno.capas[0].espesorMm >= 90);
  assert.ok(res.diseno.capas[1].espesorMm >= 200);
});

test('Pavimento Flexible: TSB con EE > 500,000 dispara alerta crítica y aporte estructural a1 = 0', () => {
  const res = PE.calcularDiseno({ ambito: 'CARRETERA', variante: 'FLEXIBLE', ee: 800000, cbrSubrasante: 12, tipoRodadura: 'TSB' });
  assert.equal(res.diseno.parametros.a1, 0);
  assert.ok(res.alertas.some(a => a.nivel === 'CRITICO' && a.mensaje.includes('500,000')));
});

test('Pavimento Semirrígido (MTC Cuadro 13.1): coeficientes BTA/BTC/BTCal verificados en PDF', () => {
  const rBTC = PE.calcularDiseno({ ambito: 'CARRETERA', variante: 'SEMIRRIGIDO', ee: 6000000, cbrSubrasante: 8, tipoBaseSemi: 'BTC' });
  const rBTA = PE.calcularDiseno({ ambito: 'CARRETERA', variante: 'SEMIRRIGIDO', ee: 6000000, cbrSubrasante: 8, tipoBaseSemi: 'BTA' });
  const rBTCal = PE.calcularDiseno({ ambito: 'CARRETERA', variante: 'SEMIRRIGIDO', ee: 6000000, cbrSubrasante: 8, tipoBaseSemi: 'BTCAL' });
  assert.equal(rBTC.diseno.parametros.a2, 0.070);
  assert.equal(rBTA.diseno.parametros.a2, 0.115);
  assert.equal(rBTCal.diseno.parametros.a2, 0.080);
  assert.ok(rBTC.diseno.cumpleSN && rBTA.diseno.cumpleSN && rBTCal.diseno.cumpleSN);
});

test('Pavimento Adoquinado: MTC Cuadro 13-8 (60/80/100 mm) y CE.010 Anexo F (EALs ajustados = FR * EALs)', () => {
  const rCar = PE.calcularDiseno({ ambito: 'CARRETERA', variante: 'ADOQUINADO', ee: 100000, cbrSubrasante: 10 });
  assert.equal(rCar.diseno.capas[0].espesorMm, 60);
  assert.equal(rCar.diseno.capas[1].espesorMm, 40);

  const rCarTope = PE.calcularDiseno({ ambito: 'CARRETERA', variante: 'ADOQUINADO', ee: 16000000, cbrSubrasante: 10 });
  assert.ok(rCarTope.alertas.some(a => a.nivel === 'CRITICO' && a.mensaje.includes("15'000,000")));

  const rUrb = PE.calcularDiseno({ ambito: 'URBANO', viaUrbana: 'COLECTORA', variante: 'ADOQUINADO', ee: 400000, cbrSubrasante: 10 });
  assert.equal(rUrb.diseno.parametros.frAplicado, 1.5);
  assert.equal(rUrb.diseno.parametros.eeDiseno, 600000);
  assert.equal(rUrb.diseno.capas[0].espesorMm, 80);

  const rUrbNR = PE.calcularDiseno({ ambito: 'URBANO', viaUrbana: 'ARTERIAL', variante: 'ADOQUINADO', ee: 1000000, cbrSubrasante: 10 });
  assert.ok(rUrbNR.alertas.some(a => a.nivel === 'CRITICO' && a.mensaje.includes('NO RECOMENDABLE')));
});

test('Pavimento Rígido (Ecuación SI Oficial MTC Cap. XIV): equilibrio, regla R=90% en Tp12-Tp14, juntas, dowels y barras', () => {
  const res = PE.calcularDiseno({
    ambito: 'CARRETERA',
    variante: 'RIGIDO',
    ee: 18000000, // Tp12
    cbrSubrasante: 8,
    tipoBermaRigido: 'CONCRETO',
    altitudMsnm: 3400
  });
  assert.equal(res.entradas.categoriaTrafico, 'Tp12');
  // Regla exclusiva MTC Cuadro 14.5: Tp12-Tp14 usan R=90% (ZR=-1.282) en Rígido (no 95%)
  assert.equal(res.diseno.parametros.R_pct, 90);
  assert.equal(res.diseno.parametros.ZR, -1.282);
  assert.equal(res.diseno.parametros.S0, 0.35);
  assert.equal(res.diseno.parametros.J, 2.8);

  // Equilibrio exacto de la ecuación SI verificada en PDF
  const p = res.diseno.parametros;
  const logWCalc = PE.log10W82RigidoMTC_SI(res.diseno.espesorLosaCalcMm, p.ZR, p.S0, p.dPSI, p.pt, p.Mr_MPa, p.Cd, p.J, p.Ec_MPa, p.Kc_MPa_m);
  assert.ok(Math.abs(logWCalc - Math.log10(18000000)) < 0.01);

  // Pasadores obligatorios (> 4M EE) y losa cuadrada por altitud > 3,000 msnm
  assert.equal(res.diseno.juntas.usaPasadores, true);
  assert.ok(res.diseno.juntas.pasadores.diametroMm >= 32);
  assert.equal(res.diseno.juntas.longitudLosaM, res.diseno.juntas.anchoLosaM);
  assert.ok(res.diseno.juntas.barraAmarre.longCm >= 76);
});

test('MTC-DG-2018 Geometría: Tercera Clase pavimentada asciende a Segunda Clase (101.05) y Tabla 304.02', () => {
  const g3 = PE.calcularGeometriaDG2018('CARRETERA_3', 2, 750, 'FLEXIBLE');
  assert.equal(g3.anchoCalzadaM, 7.20);
  assert.equal(g3.bombeoPct, 2.5);
  assert.ok(g3.alertas.some(a => a.mensaje.includes('101.05')));

  const gA1 = PE.calcularGeometriaDG2018('AUTOPISTA_1', 1, 300, 'RIGIDO');
  assert.equal(gA1.bermaDerechaM, 3.00);
  assert.equal(gA1.bermaIzquierdaM, 1.50);
  assert.equal(gA1.bombeoPct, 2.0);
});

test('Overrides auditados: registra cambio de laboratorio con cita normativa', () => {
  const res = PE.calcularDiseno({
    ambito: 'CARRETERA',
    variante: 'FLEXIBLE',
    ee: 2000000,
    cbrSubrasante: 10,
    overrides: {
      MR_psi: 12500,
      _justificaciones: { MR_psi: 'Ensayo triaxial MTC E 128 en laboratorio' }
    }
  });
  assert.equal(res.diseno.parametros.MR_psi, 12500);
  assert.equal(res.overridesAplicados.length, 1);
  assert.equal(res.overridesAplicados[0].parametro, 'MR_psi');
  assert.equal(res.overridesAplicados[0].justificacion, 'Ensayo triaxial MTC E 128 en laboratorio');
});

test('Exportador .xlsx genera archivo OOXML válido con fórmulas vivas de Excel (Flexible y Rígido)', () => {
  const resFlex = PE.calcularDiseno({ ambito: 'CARRETERA', variante: 'FLEXIBLE', ee: 3000000, cbrSubrasante: 10 });
  const bytesFlex = XLSX.generarXlsxBytes(resFlex);
  assert.equal(bytesFlex[0], 0x50); // 'P'
  assert.equal(bytesFlex[1], 0x4b); // 'K'
  const strFlex = Buffer.from(bytesFlex).toString('utf8');
  assert.ok(strFlex.includes('<f>LOG10(C6)</f>'));
  assert.ok(strFlex.includes('<f>2555*(C9^0.64)</f>'));
  assert.ok(strFlex.includes('1_Diseno_Estructural'));
  assert.ok(strFlex.includes('2_Trazabilidad_Normativa'));
  assert.ok(strFlex.includes('3_Geometria_DG2018'));

  const resRig = PE.calcularDiseno({ ambito: 'CARRETERA', variante: 'RIGIDO', ee: 7500000, cbrSubrasante: 8 });
  const bytesRig = XLSX.generarXlsxBytes(resRig);
  const strRig = Buffer.from(bytesRig).toString('utf8');
  assert.ok(strRig.includes('1.25E+19'));
  assert.ok(strRig.includes('IF(C21&gt;=C7'));
});
