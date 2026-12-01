# Graph Report - 00_DISENO_ESTRUCTURAL_PAVIMENTO  (2026-12-01)

## Corpus Check
- 3 files · ~172,869 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 59 nodes · 66 edges · 7 communities
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Geometría Vial y Bermas (DG-2018)
- Tráfico, Flexibles, Rígidos e IRI (SGGP-2014)
- Semirrígidos, Materiales y Ecuación Rígido (SGGP-2014)
- Adoquinados, Juntas y Bases Urbanas (CE.010)
- Marco Urbano, Vías y EMS (CE.010)
- Subrasante, CBR y Módulo Resiliente (SGGP-2014)
- Bombeo, Cunetas y Drenaje Vial (DG-2018)

## God Nodes (most connected - your core abstractions)
1. `Norma CE.010 Pavimentos Urbanos (D.S. N° 010-2010-VIVIENDA)` - 7 edges
2. `Capítulo XII: Pavimentos Flexibles (AASHTO 93, Catálogos, Bermas y Refuerzos)` - 6 edges
3. `Tabla 30 — Requisitos Mínimos Estructurales por Tipo de Pavimento y Vía` - 5 edges
4. `Bermas: Ancho Mínimo, Confinamiento y Estructura (304.04 / Tabla 304.02)` - 5 edges
5. `Capítulo XIV: Pavimentos Rígidos (Concreto Simple con Juntas, AASHTO 93 SI)` - 4 edges
6. `Parámetros de Diseño Urbano (Métodos AASHTO-93/PCA/IA, R, po, pt, Período de Diseño)` - 4 edges
7. `Manual de Carreteras: Diseño Geométrico DG-2018` - 4 edges
8. `Clasificación por Demanda (Sección 101: Autopistas 1ra/2da, Carreteras 1ra/2da/3ra, Trochas)` - 4 edges
9. `Velocidad de Diseño del Tramo Homogéneo (Sección 204 / Tabla 204.01)` - 4 edges
10. `Cuadro 4.11 / 12.4: Categorías de Subrasante S0 a S5 según CBR` - 3 edges

## Surprising Connections (you probably didn't know these)
- `Requisitos de Subrasante, Estabilización y Drenaje Urbano (Cd, mi, Bombeo ≥1.5%)` --shares_data_with--> `Parámetros de Diseño Urbano (Métodos AASHTO-93/PCA/IA, R, po, pt, Período de Diseño)`  [INFERRED]
  CE.010 Pavimentos Urbanos DS N° 010-2010/CE.010 Pavimentos Urbanos DS N° 010-2010.md → CE.010 Pavimentos Urbanos DS N° 010-2010/CE.010 Pavimentos Urbanos DS N° 010-2010.md  _Bridges community 4 → community 3_
- `Capítulo XII: Pavimentos Flexibles (AASHTO 93, Catálogos, Bermas y Refuerzos)` --references--> `Parámetros AASHTO 93 Flexible: Confiabilidad R/ZR (Cuadros 12.6-12.9), S0=0.45, PSI (Cuadros 12.10-12.12), Drenaje mi (Cuadro 12.15)`  [EXTRACTED]
  MTC-MAN-SGGP-2014/MTC-MAN-SGGP-2014.md → MTC-MAN-SGGP-2014/MTC-MAN-SGGP-2014.md  _Bridges community 1 → community 2_

## Hyperedges (group relationships)
- **Flujo de Diseño Estructural de Pavimento Flexible MTC-2014** — mtc_man_sggp_2014_mtc_man_sggp_2014_cuadro_4_11_subrasante_s0_s5, mtc_man_sggp_2014_mtc_man_sggp_2014_ecuacion_mr_cbr_trrl, mtc_man_sggp_2014_mtc_man_sggp_2014_cuadro_6_15_trafico_tp, mtc_man_sggp_2014_mtc_man_sggp_2014_parametros_aashto_flexible, mtc_man_sggp_2014_mtc_man_sggp_2014_cuadro_12_13_coeficientes_ai, mtc_man_sggp_2014_mtc_man_sggp_2014_cuadro_12_16_catalogo_sn [EXTRACTED 1.00]
- **Flujo de Diseño Estructural de Pavimento Rígido MTC-2014** — mtc_man_sggp_2014_mtc_man_sggp_2014_cuadro_4_11_subrasante_s0_s5, mtc_man_sggp_2014_mtc_man_sggp_2014_cuadro_6_15_trafico_tp, mtc_man_sggp_2014_mtc_man_sggp_2014_ecuacion_rigido_kc_mr_ec, mtc_man_sggp_2014_mtc_man_sggp_2014_juntas_dowels_amarre, mtc_man_sggp_2014_mtc_man_sggp_2014_cap16_comportamiento_hdm [EXTRACTED 1.00]
- **Tipologías de Pavimentos Urbanos Regulados por CE.010** — ce_010_pavimentos_urbanos_ds_n_010_2010_ce_010_pavimentos_urbanos_ds_n_010_2010_tabla_30_requisitos_minimos, ce_010_pavimentos_urbanos_ds_n_010_2010_ce_010_pavimentos_urbanos_ds_n_010_2010_pavimento_flexible_urbano, ce_010_pavimentos_urbanos_ds_n_010_2010_ce_010_pavimentos_urbanos_ds_n_010_2010_pavimento_rigido_urbano, ce_010_pavimentos_urbanos_ds_n_010_2010_ce_010_pavimentos_urbanos_ds_n_010_2010_pavimento_adoquinado_urbano, ce_010_pavimentos_urbanos_ds_n_010_2010_ce_010_pavimentos_urbanos_ds_n_010_2010_bases_estabilizadas_semirrigido [EXTRACTED 1.00]
- **Cadena de Estudios Geotécnicos y Parámetros de Diseño Urbano** — ce_010_pavimentos_urbanos_ds_n_010_2010_ce_010_pavimentos_urbanos_ds_n_010_2010_clasificacion_vias_urbanas, ce_010_pavimentos_urbanos_ds_n_010_2010_ce_010_pavimentos_urbanos_ds_n_010_2010_ems_exploracion_y_cbr, ce_010_pavimentos_urbanos_ds_n_010_2010_ce_010_pavimentos_urbanos_ds_n_010_2010_subrasante_y_drenaje, ce_010_pavimentos_urbanos_ds_n_010_2010_ce_010_pavimentos_urbanos_ds_n_010_2010_parametros_diseno_urbano [EXTRACTED 1.00]
- **Interacción Geométrica de Sección Transversal con el Diseño Estructural de Pavimentos** — mtc_dg_2018_mtc_dg_2018_clasificacion_demanda, mtc_dg_2018_mtc_dg_2018_clasificacion_orografia, mtc_dg_2018_mtc_dg_2018_ancho_calzada_carriles, mtc_dg_2018_mtc_dg_2018_bermas, mtc_dg_2018_mtc_dg_2018_bombeo, mtc_dg_2018_mtc_dg_2018_cunetas_y_drenaje [EXTRACTED 1.00]

## Communities (7 total, 0 thin omitted)

### Community 0 - "Geometría Vial y Bermas (DG-2018)"
Cohesion: 0.21
Nodes (10): Ancho Mínimo de Calzada en Tangente y Carriles (304.03 / Tabla 304.01), Bermas: Ancho Mínimo, Confinamiento y Estructura (304.04 / Tabla 304.02), Clasificación por Demanda (Sección 101: Autopistas 1ra/2da, Carreteras 1ra/2da/3ra, Trochas), Clasificación por Orografía (Sección 102: Tipos 1 Plano, 2 Ondulado, 3 Accidentado, 4 Escarpado), Manual de Carreteras: Diseño Geométrico DG-2018, Referencias AASHTO (Vehículos de diseño, Visibilidad de parada Cap. 3 y Adelantamiento AASHTO 2004), Referencia Obligatoria: Manual de Carreteras Sección Suelos y Pavimentos (MTC-SGGP-2014), Taludes de Corte/Relleno (304.10 / Tablas 304.10-304.11) y Ensanches de Plataforma (304.12.03 / Tabla 304.12) (+2 more)

### Community 1 - "Tráfico, Flexibles, Rígidos e IRI (SGGP-2014)"
Cohesion: 0.18
Nodes (12): Capítulo VI: Tráfico Vial y Ejes Equivalentes (EE 8.2 t), Capítulo XI: Afirmados (Ecuación NAASRA, hasta 300,000 EE), Capítulo XII: Pavimentos Flexibles (AASHTO 93, Catálogos, Bermas y Refuerzos), Capítulo XIV: Pavimentos Rígidos (Concreto Simple con Juntas, AASHTO 93 SI), Capítulo XVI: Comportamiento de Pavimentos, Niveles de Servicio IRI y Verificación HDM-III / HDM-4, Cuadro 12.13: Coeficientes Estructurales ai (/cm) y Cuadro 12.17 Espesores Mínimos, Cuadro 12.16: Catálogo de Números Estructurales Requeridos (SN) Flexibles 20 años, Cuadro 6.15: Clasificación de Tráfico Pesado Tp0 a Tp15 (EE acumulados) (+4 more)

### Community 2 - "Semirrígidos, Materiales y Ecuación Rígido (SGGP-2014)"
Cohesion: 0.20
Nodes (9): Capítulo X: Materiales para Pavimento (CBR Subbase >= 40%, Base >= 80%/100%), Capítulo XIII: Pavimentos Semirrígidos (Bases Tratadas con Asfalto, Cemento y Cal), MTC-MAN-SGGP-2014 (Manual de Carreteras: Suelos y Pavimentos, R.D. N° 10-2014-MTC/14), Ecuación AASHTO 93 Rígido (SI), Módulo Combinado Kc, Mr (Cuadro 14.7), Ec (ACI), J (Cuadro 14.10), Cd (Cuadro 14.9), Parámetros AASHTO 93 Flexible: Confiabilidad R/ZR (Cuadros 12.6-12.9), S0=0.45, PSI (Cuadros 12.10-12.12), Drenaje mi (Cuadro 12.15), Numeral 13.4: Pavimento Semirrígido con Adoquines de Concreto (Método ICPI, <= 15M EE), Referencia Externa: AASHTO Guide for Design of Pavement Structures (1993), Referencia Externa: Manual de Carreteras EG (Especificaciones Técnicas Generales para Construcción, Secc. 301, 402, 403, 438, 440) (+1 more)

### Community 3 - "Adoquinados, Juntas y Bases Urbanas (CE.010)"
Cohesion: 0.36
Nodes (7): Bases Estabilizadas (Asfalto/Cemento/Cal) y Pavimentos Semi-Flexibles, Juntas (Longitudinales, Transversales, Aislamiento), Sardineles Integrales y Dowels, Parámetros de Diseño Urbano (Métodos AASHTO-93/PCA/IA, R, po, pt, Período de Diseño), Pavimento Adoquinado Urbano (Bloques Intertrabados — Tablas 19-22, 30, Anexos F y G), Pavimento Flexible Urbano (Asfáltico — Cap. 3, Tabla 30, Anexos B y C), Pavimento Rígido Urbano (Concreto Hidráulico — Cap. 3, Tabla 30, Anexos D y E), Tabla 30 — Requisitos Mínimos Estructurales por Tipo de Pavimento y Vía

### Community 4 - "Marco Urbano, Vías y EMS (CE.010)"
Cohesion: 0.29
Nodes (8): Clasificación de Vías Urbanas (Expresas, Arteriales, Colectoras, Locales), EMS, Puntos de Investigación (Tabla 2) y Ensayos CBR, Norma CE.010 Pavimentos Urbanos (D.S. N° 010-2010-VIVIENDA), Pavimentos Especiales (Aceras, Pasajes Peatonales, Ciclovías — Tabla 31), Referencias AASHTO 93, PCA/ACPA, Instituto del Asfalto (IS-91/MS-1), NTP y E.060, Referencias MTC (EG-2000 / Vigentes, Manual de Ensayos MTC E, RNV), Rotura, Reposición de Servicios Públicos y Mantenimiento Vial Urbano (Caps. 5 y 6), Requisitos de Subrasante, Estabilización y Drenaje Urbano (Cd, mi, Bombeo ≥1.5%)

### Community 5 - "Subrasante, CBR y Módulo Resiliente (SGGP-2014)"
Cohesion: 0.40
Nodes (5): Capítulo IV: Suelos y Caracterización de la Subrasante, Capítulo IX: Estabilización de Suelos (CBR < 6%, Sustitución, Cal, Cemento, Asfalto, Geosintéticos), Cuadro 4.11 / 12.4: Categorías de Subrasante S0 a S5 según CBR, Correlación Módulo Resiliente MR = 2555 * CBR^0.64 (Cuadro 12.5, TRRL), Referencia Externa: Manual de Diseño Geométrico de Carreteras (DG) y R.D. 037-2008-MTC/14

### Community 6 - "Bombeo, Cunetas y Drenaje Vial (DG-2018)"
Cohesion: 0.50
Nodes (4): Bombeo Transversal de la Calzada (304.05 / Tabla 304.03), Cunetas (304.11: 0.2% rev / 0.5% sin rev), Subdrenaje y Protección del Pavimento (201.06.02, Anexo I), Peralte (304.06) y Pendiente Longitudinal Mínima de Drenaje 0.5% (303.03.01), Referencia Obligatoria: Manual de Carreteras Hidrología, Hidráulica y Drenaje

## Knowledge Gaps
- **19 isolated node(s):** `Correlación Módulo Resiliente MR = 2555 * CBR^0.64 (Cuadro 12.5, TRRL)`, `Cuadro 6.1: Factores de Distribución Direccional (Fd) y de Carril (Fc)`, `Cuadros 6.3 y 6.4: Ecuaciones de Factores de Equivalencia de Carga por Eje (EE)`, `Capítulo IX: Estabilización de Suelos (CBR < 6%, Sustitución, Cal, Cemento, Asfalto, Geosintéticos)`, `Capítulo X: Materiales para Pavimento (CBR Subbase >= 40%, Base >= 80%/100%)` (+14 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 23 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Capítulo XII: Pavimentos Flexibles (AASHTO 93, Catálogos, Bermas y Refuerzos)` connect `Tráfico, Flexibles, Rígidos e IRI (SGGP-2014)` to `Semirrígidos, Materiales y Ecuación Rígido (SGGP-2014)`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **What connects `Correlación Módulo Resiliente MR = 2555 * CBR^0.64 (Cuadro 12.5, TRRL)`, `Cuadro 6.1: Factores de Distribución Direccional (Fd) y de Carril (Fc)`, `Cuadros 6.3 y 6.4: Ecuaciones de Factores de Equivalencia de Carga por Eje (EE)` to the rest of the system?**
  _19 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Why does `Capítulo XIV: Pavimentos Rígidos (Concreto Simple con Juntas, AASHTO 93 SI)` connect `Tráfico, Flexibles, Rígidos e IRI (SGGP-2014)` to `Semirrígidos, Materiales y Ecuación Rígido (SGGP-2014)`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Why does `Ecuación AASHTO 93 Rígido (SI), Módulo Combinado Kc, Mr (Cuadro 14.7), Ec (ACI), J (Cuadro 14.10), Cd (Cuadro 14.9)` connect `Semirrígidos, Materiales y Ecuación Rígido (SGGP-2014)` to `Tráfico, Flexibles, Rígidos e IRI (SGGP-2014)`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._