# MEMORIA DE CÁLCULO DETALLADA — DISEÑO ESTRUCTURAL DE PAVIMENTOS
## Problema P-1: Concurso de Pavimentos — Universidad Nacional de Trujillo (UNT)

**Normativa aplicada (con citas exactas):**
- **MTC-MAN-SGGP-2014:** Manual de Carreteras: Suelos, Geología, Geotecnia y Pavimentos — Sección Suelos y Pavimentos (R.D. N° 10-2014-MTC/14).
- **MTC-DG-2018:** Manual de Carreteras: Diseño Geométrico (R.D. N° 03-2018-MTC/14).

---

## 1. DATOS GENERALES DEL PROYECTO

| Parámetro | Valor | Unidad | Fuente / Cita |
|---|---|---|---|
| Longitud del tramo | `10.00` | km (`10,000 m`) | Enunciado P-1 |
| Ancho de calzada | `7.20` | m (`2` carriles de `3.60 m`, 2 sentidos) | Enunciado P-1 / DG-2018 Tabla 304.01 |
| Área total de pavimento | `72,000.00` | $\text{m}^2$ (`36,000 m²` por sector de 5 km) | $10{,}000 \times 7.20$ |
| Período de diseño ($n$) | `20` | años | Enunciado P-1 / MTC Cap. VI 6.5.2 |
| Tráfico inicial ($IMDA_0$) | `398` | veh/día (`45%` camiones = `179.1` cam/día) | Enunciado P-1 |
| Tasa de crecimiento PBI ($r$) | `4.97%` | anual (`0.0497`) | Enunciado P-1 |
| Presión de neumáticos | `90` | $\text{lb/pulg}^2$ (espesor asfáltico ref. `80 mm`) | Enunciado P-1 / MTC Cuadro 6.13 |
| Drenaje | `7` días / `25%` sat. | Calidad **Mediano / Regular** | Enunciado P-1 / MTC Cuadros 12.14, 12.15 y 14.9 |
| Concreto rígido ($M_r$ / $E_c$) | `4.0 MPa` / `29,000 MPa` | Berma lateral de concreto sin juntas | Enunciado P-1 / MTC Cap. XIV |

---

## 2. ESTUDIO DE TRÁFICO Y EJES EQUIVALENTES ($EE$ DE 8.2 t)

### 2.1 Verificación de Flota Censada (100 camiones)
Del censo de tráfico pesado se pesaron **100 camiones** con la siguiente distribución de ejes:
- **C2 (72 cam.):** $72\text{ RS} + 72\text{ RD}$
- **C3 (14 cam.):** $14\text{ RS} + 14\text{ Tandem}$
- **T2S3 (6 cam.):** $6\text{ RS} + 6\text{ RD} + 6\text{ Tridem}$
- **T3S3 (8 cam.):** $8\text{ RS} + 8\text{ Tandem} + 8\text{ Tridem}$
- **Comprobación de suma de ejes:** $\text{RS} = 100$, $\text{RD} = 78$, $\text{Tandem} = 22$, $\text{Tridem} = 14$ → **Total = 214 ejes** (coincide 100% con la tabla de pesaje).

### 2.2 Factores de Equivalencia de Carga ($F_{ij}$) y Factor Vehículo Pesado ($F_{vp}$)

Conforme a **MTC-MAN-SGGP-2014, Cap. VI, Numeral 6.4**:
- **Pavimentos Flexibles y Semirrígidos (Cuadro 6.3):**
  $$EE_{RS} = \left(\frac{P}{6.6}\right)^{4.0}, \quad EE_{RD} = \left(\frac{P}{8.2}\right)^{4.0}, \quad EE_{TA} = \left(\frac{P}{15.1}\right)^{4.0}, \quad EE_{TR} = \left(\frac{P}{21.8}\right)^{3.9}$$
- **Pavimentos Rígidos (Cuadro 6.4):**
  $$EE_{RS} = \left(\frac{P}{6.6}\right)^{4.1}, \quad EE_{RD} = \left(\frac{P}{8.2}\right)^{4.1}, \quad EE_{TA} = \left(\frac{P}{13.3}\right)^{4.1}, \quad EE_{TR} = \left(\frac{P}{17.5}\right)^{4.0}$$

#### Tabla 2.1 — Cómputo de Ejes Equivalentes en Balanza (100 camiones)

| Tipo de Eje | Rango (t) | Prom. $P$ (t) | Cant. | $F_{ij}$ Flex/Semi | $EE$ Flex/Semi | $F_{ij}$ Rígido | $EE$ Rígido |
|---|---:|---:|---:|---:|---:|---:|---:|
| **Simple RS** | 2–4 | 3 | 55 | 0.0427 | 2.3479 | 0.0395 | 2.1698 |
| **Simple RS** | 4–6 | 5 | 20 | 0.3294 | 6.5877 | 0.3204 | 6.4073 |
| **Simple RS** | 6–8 | 7 | 15 | 1.2654 | 18.9805 | 1.2728 | 19.0925 |
| **Simple RS** | 8–10 | 9 | 10 | 3.4578 | 34.5776 | 3.5667 | 35.6668 |
| *Subtotal RS* | | | *100* | | *62.4936* | | *63.3365* |
| **Simple RD** | 6–8 | 7 | 34 | 0.5311 | 18.0558 | 0.5227 | 17.7723 |
| **Simple RD** | 8–10 | 9 | 24 | 1.4512 | 34.8278 | 1.4647 | 35.1535 |
| **Simple RD** | 10–12 | 11 | 10 | 3.2383 | 32.3829 | 3.3348 | 33.3483 |
| **Simple RD** | 12–16 | 14 | 10 | 8.4968 | 84.9683 | 8.9637 | 89.6372 |
| *Subtotal RD* | | | *78* | | *170.2347* | | *175.9113* |
| **Tandem** | 8–10 | 9 | 2 | 0.1262 | 0.2524 | 0.2017 | 0.4033 |
| **Tandem** | 10–12 | 11 | 10 | 0.2816 | 2.8162 | 0.4591 | 4.5911 |
| **Tandem** | 12–16 | 14 | 8 | 0.7389 | 5.9115 | 1.2341 | 9.8724 |
| **Tandem** | 16–20 | 18 | 2 | 2.0192 | 4.0384 | 3.4580 | 6.9160 |
| *Subtotal Tandem* | | | *22* | | *13.0185* | | *21.7828* |
| **Tridem** | 10–12 | 11 | 5 | 0.0694 | 0.3471 | 0.1561 | 0.7805 |
| **Tridem** | 12–16 | 14 | 4 | 0.1778 | 0.7112 | 0.4096 | 1.6384 |
| **Tridem** | 16–20 | 18 | 3 | 0.4738 | 1.4214 | 1.1193 | 3.3578 |
| **Tridem** | 20–24 | 22 | 2 | 1.0363 | 2.0725 | 2.4977 | 4.9954 |
| *Subtotal Tridem* | | | *14* | | *4.5521* | | *10.7721* |
| **TOTAL (100 cam.)** | | | **214** | | **250.2989** | | **271.8027** |

Por consiguiente (**Cuadro 6.4.a MTC-2014**):
$$F_{vp,\text{flex/semi}} = \frac{250.2989}{100} = \mathbf{2.5030}, \qquad F_{vp,\text{rígido}} = \frac{271.8027}{100} = \mathbf{2.7180}$$

### 2.3 Factores Direccional, Carril, Crecimiento Acumulado y Presión de Neumáticos
1. **Tránsito pesado inicial:** $IMD_p = 398 \times 0.45 = \mathbf{179.1\text{ camiones/día}}$.
2. **Factores de distribución (Cuadro 6.1 MTC-2014):** Para 1 calzada, 2 sentidos y 1 carril/sentido: $F_d = 0.50$, $F_c = 1.00$ → $F_d \times F_c = \mathbf{0.50}$.
3. **Factor de Crecimiento Acumulado (Numeral 6.3 MTC-2014):**
   $$F_{ca} = \frac{(1 + r)^n - 1}{r} = \frac{(1 + 0.0497)^{20} - 1}{0.0497} = \mathbf{32.9613}$$
4. **Factor de Presión de Neumáticos ($F_p$, Cuadro 6.13 MTC-2014):**
   - **Flexibles y Semirrígidos:** El encabezado del Cuadro 6.13 establece $PCN = 0.90 \times P_{\text{inflado}} = 0.90 \times 90 = \mathbf{81\text{ psi}}$. Para espesor de rodadura `80 mm`, interpolando entre `80 psi (1.00)` y `90 psi (1.28)`:
     $$F_p = 1.00 + \frac{81 - 80}{90 - 80}(1.28 - 1.00) = \mathbf{1.028}$$
     *(Nota: si se ingresara `90 psi` directo como PCN, $F_p = 1.28$ → $EE = 3{,}451{,}705$, categoría `Tp7`, lo cual no cambia el ganador de la evaluación multicriterio).*
   - **Rígidos (Numeral 6.4, L1500 MTC-2014):** $F_p = \mathbf{1.00}$.

### 2.4 Número de Repeticiones de Ejes Equivalentes ($N_{\text{rep}}$ en 20 años)
$$N_{\text{rep}} = IMD_p \times F_d \times F_c \times F_{vp} \times F_p \times F_{ca} \times 365$$

- **Pavimentos Flexibles y Semirrígidos:**
  $$N_{\text{rep, flex/semi}} = 179.1 \times 0.50 \times 1.00 \times 2.5030 \times 1.028 \times 32.9613 \times 365 = \mathbf{2{,}772{,}151\text{ EE}} \implies \textbf{Categoría } T_{p6}$$
- **Pavimento Rígido:**
  $$N_{\text{rep, rígido}} = 179.1 \times 0.50 \times 1.00 \times 2.7180 \times 1.00 \times 32.9613 \times 365 = \mathbf{2{,}928{,}278\text{ EE}} \implies \textbf{Categoría } T_{p6}$$
*(Cita: MTC-MAN-SGGP-2014, Cuadro 6.15: $1{,}500{,}001 < EE \le 3{,}000{,}000 \rightarrow T_{p6}$).*

---

## 3. ESTUDIO GEOTÉCNICO Y SECTORIZACIÓN DE SUBRASANTE

Analizando las 20 muestras de CBR (Km 0+500 a Km 10+000) como un solo tramo global se obtiene:
- Media = `11.50%`, Desviación estándar $\sigma = 3.86\%$, **Coeficiente de Variación $CV = 33.5\% > 25\%$** → **Tramo estadísticamente heterogéneo**.
- Se identifica un quiebre geotécnico nítido en el **Km 5+000**, dividiendo la carretera en **2 sectores homogéneos** (MTC Cap. IV, Numeral 4.4 / AASHTO 93):

| Sector | Progresivas | Muestras | Media (%) | $\sigma$ (%) | $CV$ (%) | Percentil 87.5% (para $EE > 10^6$) | Categoría MTC (Cuadro 4.11) | $M_R$ TRRL (Cuadro 12.5) |
|---|---|---:|---:|---:|---:|---:|---|---:|
| **Sector 1** | Km 0+000 – Km 5+000 | M-1 a M-10 (`10`) | 14.95 | 2.01 | **13.4%** | **12.95%** | **S3 (Buena)** | **13,157.8 psi** |
| **Sector 2** | Km 5+000 – Km 10+000 | M-11 a M-20 (`10`) | 8.05 | 0.96 | **11.9%** | **6.96%** | **S2 (Regular)** | **8,849.6 psi** |

- **Verificación umbral CBR $\ge 6\%$ (MTC Cap. IV / IX):** Ambos sectores cumplen ($\ge 6\%$), por lo que **no requieren estabilización ni reemplazo de subrasante**.
- **Correlación Módulo Resiliente (Cuadro 12.5 MTC-2014):**
  $$M_{R,1} = 2555 \times (12.95)^{0.64} = \mathbf{13{,}157.8\text{ psi}}, \qquad M_{R,2} = 2555 \times (6.96)^{0.64} = \mathbf{8{,}849.6\text{ psi}}$$

---

## 4. PARÁMETROS NORMATIVOS DE DISEÑO (MTC-MAN-SGGP-2014)

| Parámetro | Flexibles / Semirrígidos | Pavimento Rígido | Cita Normativa Exacta |
|---|---|---|---|
| Categoría Tráfico | $T_{p6}$ (`2,772,151 EE`) | $T_{p6}$ (`2,928,278 EE`) | Cuadros 6.15, 12.1 y 14.1 |
| Confiabilidad ($R$ / $Z_R$) | `85%` / `-1.036` | `85%` / `-1.036` | Cuadro 12.6 (Flex) / Cuadro 14.5 (Ríg) |
| Desviación estándar ($S_0$) | `0.45` | `0.35` | Cuadro 12.9 (Flex) / Cuadro 14.6 (Ríg) |
| Serviciabilidad ($P_i$ / $P_t$ / $\Delta PSI$) | `4.0` / `2.5` / `1.5` | `4.3` / `2.5` / `1.8` | Cuadros 12.10–12.12 / Cuadro 14.4 |
| Drenaje (`7 días` = Regular, `25%` sat.) | $m_2 = m_3 = \mathbf{0.80}$ | $C_d = \mathbf{0.90}$ | Cuadros 12.14, 12.15 y 14.9 |
| Transferencia de carga ($J$) | N.A. | **2.8** (berma concreto + pasadores) | Cuadro 14.10 *(ref. sin pasadores: $J=3.8$)* |
| Resistencia Concreto ($M_r$ / $E_c$) | N.A. | `4.0 MPa` / `29,000 MPa` | Enunciado P-1 (cumple Cuadro 14.7 $\ge 40\text{ kg/cm}^2$) |

---

## 5. DISEÑO ESTRUCTURAL DE LAS 6 ALTERNATIVAS Y COSTOS INICIALES

### 5.1 Número Estructural Requerido ($SN_{\text{req}}$) — Alternativas Flexibles y Semirrígidas
Resolviendo la ecuación AASHTO 93 adoptada por **MTC-MAN-SGGP-2014 (Cap. XII, 12.1.1.II)** para $W_{18} = 2{,}772{,}151$, $Z_R = -1.036$, $S_0 = 0.45$, $\Delta PSI = 1.5$:
- **Sector 1 ($M_R = 13{,}157.8\text{ psi}$):** $\mathbf{SN_{\text{req},1} = 3.245\text{ pulg}}$
- **Sector 2 ($M_R = 8{,}849.6\text{ psi}$):** $\mathbf{SN_{\text{req},2} = 3.802\text{ pulg}}$

Ecuación de verificación por capas (**MTC Cap. XII 12.1.1.II.g, verificada en PDF**):
$$SN_{\text{prop}} = a_1 d_1 + a_2 d_2 m_2 + a_3 d_3 m_3 \ge SN_{\text{req}} \quad (d_i\text{ en cm},\ a_i\text{ en cm}^{-1})$$
Coeficientes estructurales (**Cuadros 12.13 y 13.1 MTC-2014, verificados en PDF**): CAC `0.170/cm`, Adoquín+Arena (ICPI/Rada et al. referido en 13.4.1) `0.173/cm`, BG CBR 80% `0.052/cm`, SBG CBR 40% `0.047/cm`, BTA `0.115/cm`, BTC `0.070/cm`, BTCal `0.080/cm`. Mínimos constructivos `Tp6` (**Cuadro 12.17**): CAC $\ge 90\text{ mm}$, BG $\ge 200\text{ mm}$, SBG $\ge 150\text{ mm}$.

### 5.2 Espesor de Losa ($D$) — Pavimento Rígido (Ecuación SI Oficial MTC Cap. XIV 14.1.1)
Módulo de reacción combinado $K_c = [1 + (h/38)^2 (K_1/K_0)^{2/3}]^{0.5} K_0$ con subbase granular $h = 15\text{ cm}$ (CBR $\ge 40\% \rightarrow K_1 = 96\text{ MPa/m}$):
- **Sector 1** ($CBR = 12.95\% \rightarrow K_0 = 59.3\text{ MPa/m}$): $K_{c,1} = \mathbf{65.4\text{ MPa/m}}$ → $D_{\text{calc}} = 212.4\text{ mm} \rightarrow \mathbf{D = 220\text{ mm}}$ (`22 cm`).
- **Sector 2** ($CBR = 6.96\% \rightarrow K_0 = 43.4\text{ MPa/m}$): $K_{c,2} = \mathbf{48.8\text{ MPa/m}}$ → $D_{\text{calc}} = 216.5\text{ mm} \rightarrow \mathbf{D = 220\text{ mm}}$ (`22 cm`).
- **Juntas y acero (Cuadros 14.11–14.13 MTC-2014):** Losas de `3.60 m × 4.50 m` ($L/A = 1.25$), corte a $D/3 = 73\text{ mm}$ (disco 3 mm), pasadores $\varnothing 32\text{ mm}$ ($1\ 1/4''$), $L = 460\text{ mm}$ @ `300 mm`; barras de amarre $\varnothing 1.27\text{ cm}$ ($1/2''$), $L = 79\text{ cm}$ @ `76 cm`. *(Nota: sin pasadores $J=3.8$ resultaría $D = 260\text{ mm}$, encareciendo innecesariamente la losa).*

### 5.3 Cuadro Comparativo de Diseños y Presupuesto de Ejecución Inicial (10 km × 7.20 m = 72,000 m²)

| # | Alternativa | Sector 1 (Km 0–5, `36,000 m²`) | Sector 2 (Km 5–10, `36,000 m²`) | Costo S1 (`S//m²`) | Costo S2 (`S//m²`) | Costo Prom. (`S//m²`) | **Costo Inicial Total (`S/`)** |
|---|---|---|---|---:|---:|---:|---:|
| **1** | **Flexible** (CAC + BG + SBG) | CAC 9 + BG 20 + SBG 25 cm ($SN=3.302$) | CAC 9 + BG 30 + SBG 30 cm ($SN=3.906$) | 88.80 | 102.30 | **95.55** | **S/ 6,879,600** |
| **2** | **Rígido** (Losa + SBG) | Losa 22 + SBG 15 cm ($D=220\text{ mm}$) | Losa 22 + SBG 15 cm ($D=220\text{ mm}$) | 153.50 | 153.50 | **153.50** | **S/ 11,052,000** |
| **3** | **Semirrígido Adoquín** | Adoq 8 + Arena 4 + BG 15 + SBG 15 cm ($SN=3.264$) | Adoq 8 + Arena 4 + BG 25 + SBG 20 cm ($SN=3.868$) | 94.10 | 107.60 | **100.85** | **S/ 7,261,200** |
| **4** | **Semirrígido BTA** | CAC 9 + BTA 12.5 + SBG 15 cm ($SN=3.532$) | CAC 9 + BTA 15 + SBG 15 cm ($SN=3.819$) | 81.18 | 85.05 | **83.11** | **S/ 5,984,100** |
| **5** | **Semirrígido BTC** | CAC 9 + BTC 17.5 + SBG 15 cm ($SN=3.319$) | CAC 9 + BTC 25 + SBG 15 cm ($SN=3.844$) | 85.43 | 95.55 | **90.49** | **S/ 6,515,100** |
| **6** | **Semirrígido BTCal** | CAC 9 + BTCal 15 + SBG 15 cm ($SN=3.294$) | CAC 9 + BTCal 22.5 + SBG 15 cm ($SN=3.894$) | 80.55 | 89.93 | **85.24** | **S/ 6,137,100** |

---

## 6. MATRIZ DE EVALUACIÓN MULTICRITERIO Y SELECCIÓN ÓPTIMA

Se evalúan los 4 criterios del enunciado con normalización proporcional a 100 puntos:
- **Costos (Inicial `0.40` y O&M `0.30`):** $P_i = (\text{Costo}_{\min} / \text{Costo}_i) \times 100$
- **Prioridades (Hidráulico `0.20` y Durabilidad `0.10`):** $P_i = \frac{7 - \text{Prioridad}_i}{6} \times 100$

| Alternativa | Costo Inicial (`0.40`) | Costo O&M (`0.30`) | Hidráulico (`0.20`) | Durabilidad (`0.10`) | **Puntaje Total (/100)** | **Orden** |
|---|---:|---:|---:|---:|---:|---:|
| **3. Semirrígido con Adoquín** | 82.41 (`S/ 100.85`) | 87.50 (`S/ 40`) | 83.33 (`2°`) | 83.33 (`2°`) | **84.21** | **1° (ÓPTIMO)** |
| **2. Pavimento Rígido** | 54.14 (`S/ 153.50`) | 100.00 (`S/ 35`) | 100.00 (`1°`) | 100.00 (`1°`) | **81.66** | **2°** |
| **4. Semirrígido BTA** | 100.00 (`S/ 83.11`) | 76.09 (`S/ 46`) | 50.00 (`4°`) | 66.67 (`3°`) | **79.49** | **3°** |
| **1. Pavimento Flexible** | 86.98 (`S/ 95.55`) | 77.78 (`S/ 45`) | 66.67 (`3°`) | 16.67 (`6°`) | **73.13** | **4°** |
| **5. Semirrígido BTC** | 91.84 (`S/ 90.49`) | 74.47 (`S/ 47`) | 33.33 (`5°`) | 50.00 (`4°`) | **70.74** | **5°** |
| **6. Semirrígido BTCal** | 97.50 (`S/ 85.24`) | 72.92 (`S/ 48`) | 16.67 (`6°`) | 33.33 (`5°`) | **67.54** | **6°** |

---

## 7. CONCLUSIONES Y COMENTARIOS TÉCNICOS DE INGENIERÍA

1. **Alternativa Óptima Seleccionada:** El **Pavimento Semirrígido con Adoquín de Concreto** obtiene el mayor puntaje global (**84.21 / 100**), con un **costo de ejecución inicial de S/ 7,261,200** (`S/ 100.85/m²` promedio) y costo de O&M de `S/ 2,880,000` (`S/ 40/m²`). Destaca por equilibrar una inversión inicial **34.3% menor que el Pavimento Rígido** (`S/ 11,052,000`) con el **2° mejor desempeño** en O&M, comportamiento hidráulico y durabilidad.
2. **Estructura Óptima Recomendada (MTC 13.4 / Cuadro 13-8):**
   - **Sector 1 (Km 0+000 – Km 5+000):** Adoquín de concreto `80 mm` (patrón espina de pescado, confinamiento lateral obligatorio) + Cama de arena `40 mm` + Base Granular CBR $\ge 80\%$ `150 mm` + Subbase Granular CBR $\ge 40\%$ `150 mm` (**Total = 42 cm**, $SN = 3.264 \ge 3.245$).
   - **Sector 2 (Km 5+000 – Km 10+000):** Adoquín de concreto `80 mm` + Cama de arena `40 mm` + Base Granular CBR $\ge 80\%$ `250 mm` + Subbase Granular CBR $\ge 40\%$ `200 mm` (**Total = 57 cm**, $SN = 3.868 \ge 3.802$).
3. **Impacto de la Sectorización:** Sectorizar en el Km 5+000 redujo el $CV$ de `33.5%` a `< 14%` en ambos tramos, evitando sobredimensionar los primeros 5 km y ahorrando **S/ 486,000** solo en la alternativa ganadora (`S/ 94.10/m²` vs `S/ 107.60/m²`).
4. **Consideración Operativa (Velocidad de Diseño):** Si la carretera opera a velocidades sostenidas $> 60\text{ km/h}$ (donde el adoquinado genera mayor ruido/rodadura según práctica vial), la segunda mejor opción técnica es el **Pavimento Rígido (`81.66 pts`, `S/ 11,052,000`)** o **Semirrígido BTA (`79.49 pts`, `S/ 5,984,100`)** si existe restricción presupuestaria inicial.
