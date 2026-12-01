# Reporte de Dudas y Errores OCR/MinerU — MTC-DG-2018

- **Archivo auditado:** `C:\Users\anton\Documents\00_DISENO_ESTRUCTURAL_PAVIMENTO\MTC-DG-2018\MTC-DG-2018.md` (4,945 líneas)
- **Alcance:** Anomalías de OCR/MinerU (tablas vacías, partidas, truncadas, valores duplicados, texto mezclado o imágenes sin transcripción) en secciones relevantes para el diseño estructural de pavimentos.
- **Total de hallazgos registrados:** 11

## Resumen de Hallazgos

| ID | Líneas MD | Sección / Tabla | Severidad | Tipo de Error OCR | Acción requerida en PDF original |
|---|---|---|---|---|---|
| OCR-01 | L439-L441 | Cap. I — Sección 102 | Baja | Encabezado omitido | Confirmar título `SECCIÓN 102 Clasificación por orografía` antes de L440. |
| OCR-02 | L744-L754 | Cap. II — Tabla 202.01 | Media | Tabla partida y valor truncado | Verificar último valor de `Radio mín. rueda exterior` para `T3S3` (aparece truncado como `1` en L754). |
| OCR-03 | L1173-L1176 | Cap. II — Tabla 204.01 | **Crítica** | Tabla completamente vacía | Transcribir los rangos sombreados de Velocidad de Diseño (30–130 km/h) por clasificación y orografía. |
| OCR-04 | L2766-L2777 | Cap. III — Tabla 303.01 | Alta | Tabla partida, columna dividida y notas cortadas | Verificar pendientes máximas en Autopista 2da Clase Orografía 4 (`7.`/`00`), Tercera Clase 30 km/h (`10.0010.00`) y texto completo de Notas 1 y 2. |
| OCR-05 | L3077-L3137 | Cap. III — Figuras 304.01 a 304.02.D | Media | Imágenes no transcritas + títulos rotos | Revisar visualmente cotas de secciones transversales típicas en el PDF original. |
| OCR-06 | L3156-L3168 | Cap. III — Tabla 304.01 | **Crítica** | Tabla partida, celdas ambiguas y Nota b) corrupta (`500 m`) | Verificar: (1) Tercera Clase 50 km/h Orografías 2 y 3 (`6.60 6.00`); (2) Autopista 2da Clase Orografía 4 (`7` + `.20`); (3) Nota b) donde dice `500 m` (debe verificarse si es `5.00 m`); (4) duplicaciones `7.20 7.20`, `6.60 6.60`, `6.006.00`. |
| OCR-07 | L3192-L3200 | Cap. III — Tabla 304.02 | **Crítica** | Tabla partida, columna truncada y notas mezcladas | Verificar: (1) Autopista 2da Clase Orografía 2 en 60–100 km/h (truncado a `3.0` y `.0`); (2) duplicaciones `3.003.00`; (3) alineación exacta de velocidades 30–130 km/h en la segunda mitad (L3200); (4) texto íntegro de Notas a), b) y c) en L3198. |
| OCR-08 | L3217-L3226 | Cap. III — 304.04.02 / Figura 304.03 | **Crítica** | Diagrama en imagen + nota truncada + cuadro corrupto | Verificar en PDF: (1) diagrama gráfico de pendiente transversal de bermas en tangente y curva (`Figura 304.03`); (2) texto completo de Nota (1) en L3224 (`depende de la [?] de la zona`); (3) cuadro `CASO ESPECIAL: PLATAFORMA SIN PAVIMENTO` en L3226 (`% CALZADA` / `0 CALZADA`). |
| OCR-09 | L3234-L3236 | Cap. III — Tabla 304.03 | Baja | Posible ambigüedad de desigualdad | Confirmar si el umbral de precipitación en Tabla 304.03 es literalmente `< 500` y `> 500 mm/año` o `<= 500` / `>= 500 mm/año`. |
| OCR-10 | L3265-L3267 | Cap. III — Tabla 304.05 | Baja | Símbolos `%` omitidos y encabezado dudoso | Verificar encabezado `Pueblo o ciudad` (primera columna) y confirmar `%` en `12.0` y `8.0` en filas 3 y 4. |
| OCR-11 | L3314-L3317 | Cap. III — Tabla 304.08 | Media | Celdas desplazadas y valores perdidos | Verificar longitudes mínimas en tangente entre curvas del mismo sentido para 30, 50 y 60 km/h (faltantes/desplazadas en L3317). |

---

## Detalle de Hallazgos

### OCR-01 — Encabezado omitido de Sección 102 (`L439-L441`)
- **Qué se ve mal:** Entre el numeral `101.06 Trochas Carrozables` (L438) y el párrafo introductorio de clasificación por orografía (L440) falta el encabezado `SECCIÓN 102 Clasificación por orografía`.
- **Qué verificar en el PDF:** Confirmar únicamente el título de la sección; el contenido de 102.01 a 102.04 está íntegro.

### OCR-02 — Tabla 202.01 partida y celda truncada (`L744-L754`)
- **Qué se ve mal:** La Tabla 202.01 (*Datos básicos de los vehículos tipo*) está partida en dos tablas HTML (L748 y L754) con título partido en L746 y L752. En la última fila de L754 (`Semirremolque simple (T3S3)`), la columna `Radio mín. rueda exterior` aparece truncada como `1`.
- **Qué verificar en el PDF:** Confirmar el valor completo del radio mínimo de rueda exterior del vehículo `T3S3`.

### OCR-03 — Tabla 204.01 completamente vacía (`L1173-L1176`)
- **Qué se ve mal:** En la *Tabla 204.01 (Rangos de la Velocidad de Diseño en función a la clasificación de la carretera por demanda y orografía)*, todas las celdas correspondientes a velocidades de 30 a 130 km/h están vacías (`<td></td>`). MinerU no detectó el sombreado gráfico del PDF original.
- **Qué verificar en el PDF:** Consultar la Tabla 204.01 del PDF original para confirmar los rangos exactos de velocidad de diseño permitidos por clase y orografía (y cotejarlos con las celdas pobladas de las Tablas 304.01 y 304.02).

### OCR-04 — Tabla 303.01 (Pendientes máximas) partida y corrupta (`L2766-L2777`)
- **Qué se ve mal:**
  - Partida en dos tablas HTML (L2766 y L2775).
  - La columna de Autopista Segunda Clase Orografía 4 se cortó verticalmente: aparece `7.`, `7.`, `6.` en L2766 y `00`, `00`, `00` en L2775.
  - En Tercera Clase 30 km/h (Orografía 3 y 4) aparece `10.0010.00`.
  - Las Notas 1 y 2 están cortadas entre L2770-L2771 y L2777.
- **Qué verificar en el PDF:** Confirmar todos los valores de la Tabla 303.01 y el texto completo de sus notas al pie.

### OCR-05 — Figuras 304.01 a 304.02.D sin transcripción de cotas (`L3077-L3137`)
- **Qué se ve mal:** Las secciones transversales típicas están referenciadas como imágenes (`![](images/...)`) con títulos rotos (`Figura 3`, `Figura 3C`, `)4.02.A`, `4.02 B`, etc.).
- **Qué verificar en el PDF:** Revisar en el PDF original las cotas gráficas de elementos complementarios (cunetas, bermas, sobreancho de plataforma SAP, veredas, ciclovías).

### OCR-06 — Tabla 304.01 (Anchos mínimos de calzada en tangente) con errores críticos (`L3156-L3168`)
- **Qué se ve mal:**
  1. Tabla partida en dos bloques HTML (L3158 y L3166) por abarcar doble página en el PDF.
  2. La columna de **Autopista Segunda Clase — Orografía 4** está partida: `7` en L3158 y `.20` en la primera columna de L3166 (para 60, 70 y 80 km/h).
  3. **Ambigüedad crítica en Carretera Tercera Clase — 50 km/h:** en Orografía 2 y Orografía 3 aparece literalmente `6.60 6.00` en cada celda, impidiendo saber sin ver el PDF si el valor correcto es `6.60` o `6.00` (o en cuál columna corresponde cada uno).
  4. Duplicaciones por OCR en celdas: `7.20 7,20` / `7.20 7.20` (Autopista 1ra Clase 110-120 km/h), `7.207.20` (Carretera 1ra Clase 50 km/h Orografía 3), `6.006.00` (Tercera Clase 30 km/h Orografías 3-4), `6.60 6.60` / `6.606.60` (Tercera Clase 70-90 km/h Orografías 1-2).
  5. **Nota b) corrupta (L3162 y L3168):** está cortada en dos partes y dice literalmente `e calzadas de hasta 500 m` (faltó el punto decimal de `5.00 m`).
- **Qué verificar en el PDF:** Verificar especialmente los valores de **Carretera Tercera Clase a 50 km/h (Orografías 2 y 3)** y confirmar que la Nota b) establece `5.00 m`.

### OCR-07 — Tabla 304.02 (Ancho de bermas) partida y truncada (`L3192-L3200`)
- **Qué se ve mal:**
  1. Partida en dos bloques HTML (L3194 y L3200); la segunda mitad no repite la columna de velocidades (30–130 km/h).
  2. **Truncamiento crítico en Autopista Segunda Clase — Orografía 2 (L3194):** los valores aparecen cortados en el borde de página como `3.0` (60, 70, 80, 100 km/h) y `.0` (90 km/h).
  3. Duplicaciones `3.003.00` en Autopista 1ra Clase (90 km/h Orografías 2-3) y Autopista 2da Clase (60, 80, 90, 100 km/h Orografía 1).
  4. Las Notas a), b) y c) en L3198 están mezcladas por lectura en dos columnas (`B Orografía...` mezcla la nota b de berma lateral izquierda con la nota c de excepciones).
- **Qué verificar en el PDF:** Confirmar los valores exactos de **Autopista Segunda Clase — Orografía 2 (60 a 100 km/h)**, la alineación fila por fila de la segunda mitad de la tabla y el texto literal de las Notas a), b) y c).

### OCR-08 — Figura 304.03 (Pendiente transversal de bermas) en imagen y texto corrupto (`L3217-L3226`)
- **Qué se ve mal:**
  1. El esquema gráfico de inclinación transversal de bermas en tangente y en curva peraltada (lado interior y exterior) está como imagen no transcrita (`images/316fb2bbfd0cb04fc107beb303d3ed4c1bb9de7a2f84d62a6ee6d1972f242729.jpg`, L3219).
  2. En la nota al pie de la tabla (L3224), la Nota (1) perdió una palabra (`"depende de la de la zona"`) y la Nota (2) perdió su etiqueta numérica `(2)`.
  3. El cuadro `CASO ESPECIAL: PLATAFORMA SIN PAVIMENTO` (L3226) tiene símbolos corruptos (`% CALZADA`, `0 CALZADA`).
- **Qué verificar en el PDF:** Consultar la **Figura 304.03** completa en el PDF original para verificar las reglas gráficas de pendiente transversal de bermas en vías con pavimento superior (en especial cuando el peralte > 4% o = 8%) y el esquema de plataforma sin pavimento.

### OCR-09 — Umbral de precipitación en Tabla 304.03 (`L3234-L3236`)
- **Qué se ve mal:** Los encabezados dicen literalmente `Precipitación <500 mm/año` y `Precipitación >500 mm/año` (no incluye explícitamente el caso `= 500 mm/año`).
- **Qué verificar en el PDF:** Confirmar si en el PDF original figura exactamente `< 500` y `> 500` o si alguna columna tiene `≤` / `≥`.

### OCR-10 — Tabla 304.05 (Valores de peralte máximo) (`L3265-L3267`)
- **Qué se ve mal:** La primera columna se titula `Pueblo o ciudad` (extraño para filas de zona rural) y faltan los símbolos `%` en `12.0` y `8.0` (filas 3 y 4).
- **Qué verificar en el PDF:** Confirmar el encabezado de la columna 1 y confirmar que `12.0` y `8.0` son porcentajes (`%`).

### OCR-11 — Tabla 304.08 (Tramos mínimos en tangente entre curvas del mismo sentido) (`L3314-L3317`)
- **Qué se ve mal:** Encabezado de velocidades `30 40 50 60 70` pegado en el título, celdas vacías en la fila de longitudes mínimas para 30, 50 y 60 km/h, y `40 55` concatenados en una sola celda.
- **Qué verificar en el PDF:** Verificar las longitudes mínimas completas para 30–70 km/h si se requieren en el diseño de transición de peralte.
