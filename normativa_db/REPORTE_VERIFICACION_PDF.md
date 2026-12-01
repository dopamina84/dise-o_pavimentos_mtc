# Reporte Consolidado de Verificación en PDF (Prioritario para Motor de Cálculo)

Este documento resume los **7 puntos críticos bloqueantes** detectados por los 3 subagentes auditores al revisar el 100% de los archivos Markdown convertidos con MinerU (`10,833` líneas en total).

Para garantizar **cero suposiciones** y fidelidad absoluta a las normativas peruanas antes de programar el motor de cálculo (Fase 2), por favor verifica estos 7 puntos en tus PDFs originales. Los reportes completos por norma están en:
- `normativa_db/dudas_ocr_mtc_sggp_2014.md` (10 ecuaciones críticas, 28 tablas, 15 grupos de imágenes)
- `normativa_db/dudas_ocr_ce_010.md` (26 hallazgos: 9 críticos, 11 moderados, 6 menores)
- `normativa_db/dudas_ocr_mtc_dg_2018.md` (11 hallazgos: 4 críticos)

---

## Puntos Críticos a Confirmar en los PDFs

### 1. MTC-MAN-SGGP-2014 — Ecuación de Pavimento Flexible y Ecuación de SN (Cap. XII, 12.1.1.II)
- **Ubicación en `.md`:** `L2257–L2259` (ecuación flexible omitida) y `L2369` (ecuación `SN =` vacía).
- **Qué confirmar en el PDF:**
  1. ¿La ecuación de diseño de Pavimento Flexible del Cap. XII usa la formulación estándar AASHTO 93 en unidades inglesas ($\log_{10} W_{18} = Z_R S_0 + 9.36\log_{10}(SN+1) - 0.20 + \frac{\log_{10}(\Delta PSI / (4.2-1.5))}{0.40 + 1094/(SN+1)^{5.19}} + 2.32\log_{10} M_R - 8.07$) o tiene constantes modificadas en el manual?
  2. En la ecuación de `SN` (L2369): dado que los coeficientes $a_i$ del Cuadro 12.13 están en `/cm` (`0.170`, `0.052`, `0.054`, `0.047`) y los valores de `SN` del Cuadro 12.16 están en pulgadas (`1.7` a `6.4`), confirmar que la fórmula literal es:
     $$SN = a_1 \cdot D_1 + a_2 \cdot D_2 \cdot m_2 + a_3 \cdot D_3 \cdot m_3$$
     donde $a_i$ está en $\text{cm}^{-1}$ y $D_i$ en $\text{cm}$ (ya incluye la conversión $a_{i,\text{cm}} = a_{i,\text{pulg}}/2.54$, ej. $0.43/2.54 \approx 0.170$).

### 2. MTC-MAN-SGGP-2014 — Cuadro 12.13 (Notas `(*)` y resistencias) y Cuadro 12.17 (Mínimos Tp1–Tp2)
- **Ubicación en `.md`:** `L2383` (Cuadro 12.13), `L2928` (Cuadro 13.1) y `L2448` (Cuadro 12.17).
- **Qué confirmar en el PDF:**
  1. Texto exacto de la nota `(*)` en TSB y Lechada Asfáltica en Cuadro 12.13 (¿aporte estructural = 0?).
  2. Resistencia a compresión a 7 días exigida para Base Tratada con Cemento y Base Tratada con Cal (Cuadros 12.13 y 13.1).
  3. Espesores mínimos de capa superficial (Carpeta en Frío / Carpeta en Caliente) para `Tp1` y `Tp2` en el Cuadro 12.17.

### 3. MTC-MAN-SGGP-2014 — Ecuación de Pavimento Rígido en SI y Módulo Combinado $K_c$ (Cap. XIV, 14.1.1)
- **Ubicación en `.md`:** `L3338` (ecuación severamente corrupta) y `L3457–L3460` ($K_c$).
- **Qué confirmar en el PDF:**
  1. Transcribir o confirmar los coeficientes exactos de la ecuación AASHTO 93 de Pavimento Rígido (Cap. XIV, 14.1.1) en unidades SI (`D` en mm, `S'c` y `Ec` en MPa, `k` en MPa/m) — o si prefieres validar que equivale exactamente a la ecuación métrica AASHTO 93:
     $$\log_{10} W_{18} = Z_R S_0 + 7.35 \log_{10}(D + 25.4) - 10.39 + \frac{\log_{10}\left(\frac{\Delta PSI}{4.5 - 1.5}\right)}{1 + \frac{1.624 \times 10^7}{(D/25.4 + 1)^{8.46}}} + (4.22 - 0.32 p_t)\log_{10}\left[\frac{S'_c C_d (D^{0.75} - 12.79)}{18.42 J \left(D^{0.75} - \frac{18.42}{(E_c/k)^{0.25}}\right)}\right]$$
     *(Nota: verificar exactamente las constantes impresas en el PDF del MTC-2014, porque en el `.md` aparecieron corruptas como `846`, `1.51 x'`, `0.7` y `^1.8`.)*
  2. Confirmar que en $K_c = \left[1 + \left(\frac{h}{38}\right)^2 \left(\frac{K_1}{K_0}\right)^{2/3}\right]^{0.5} K_0$ (L3457), el espesor de subbase granular `h` se ingresa en **cm**.

### 4. MTC-MAN-SGGP-2014 — Pavimento Adoquinado (Cap. XIII, 13.4)
- **Ubicación en `.md`:** `L3183` (Cuadro 13.6) y `L3229–L3282` (Figuras 13.7 a 13.10a corruptas/en imagen).
- **Qué confirmar en el PDF:**
  1. Confirmar que Nivel I de tráfico en Cuadro 13.6 es `≤ 150,000 EE`.
  2. Confirmar los coeficientes estructurales de adoquín + cama de arena (por lo general `a1 = 0.170 /cm` o equivalente ICPI/AASHTO 93 para 80 mm + 40 mm arena = 12 cm → aporte `SN ≈ 2.04` o según indique el numeral 13.4 del PDF) para el cálculo analítico de adoquinados.

### 5. CE.010 Pavimentos Urbanos — Tabla 22 (Adoquines) y Tabla 30 (Espesores mínimos)
- **Ubicación en `.md`:** `L282` (Tabla 22) y `L484` (Tabla 30).
- **Qué confirmar en el PDF:**
  1. En Tabla 22: ¿la fila `100 mm / 35 MPa / 32 MPa` pertenece a **Tipo II** (vehicular ligero/pesado) y Tipo III es exclusivamente `≥ 80 mm / 55 MPa / 50 MPa`?
  2. En Tabla 30: confirmar que el espesor mínimo de losa rígida `≥ 150 mm` aplica a Locales, Colectoras y Arteriales, y `≥ 200 mm` a Expresas (y confirmar `≥ 250 mm` de subrasante compactada).

### 6. CE.010 Pavimentos Urbanos — Anexo F (Ecuación de EAL de diseño en adoquines)
- **Ubicación en `.md`:** `L1438–L1440`.
- **Qué confirmar en el PDF:**
  1. Confirmar que la ecuación omitida entre L1438 y L1440 es $\text{EAL}_{\text{diseño}} = \text{EAL} \times F_R$.

### 7. MTC-DG-2018 — Tablas 304.01 (Calzada) y 304.02 (Bermas)
- **Ubicación en `.md`:** `L3156–L3168` y `L3192–L3200`.
- **Qué confirmar en el PDF:**
  1. En Tabla 304.01: ancho mínimo de calzada para **Carretera Tercera Clase a 50 km/h** en Orografía 2 y Orografía 3 (en `.md` dice `6.60 6.00`) y confirmar que Nota b) dice `5.00 m` (no `500 m`).
  2. En Tabla 304.02: ancho mínimo de berma para **Autopista Segunda Clase — Orografía 2** en 60–100 km/h (truncado a `3.0` / `.0`, presumiblemente `3.00 m`).
