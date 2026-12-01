# Reporte de Dudas OCR / MinerU — MTC-MAN-SGGP-2014

**Archivo auditado:** `C:\Users\anton\Documents\00_DISENO_ESTRUCTURAL_PAVIMENTO\MTC-MAN-SGGP-2014\MTC-MAN-SGGP-2014.md` (4,330 líneas, cobertura 100%).  
**Propósito:** Listar toda ecuación omitida/corrupta, tabla mal formateada/desplazada, dato numérico truncado o imagen sin transcripción (`![](images/...)`) que debe verificarse directamente en el PDF oficial del Manual de Carreteras: Suelos, Geología, Geotecnia y Pavimentos (R.D. N° 10-2014-MTC/14).

---

## 1. Hallazgos Críticos (Ecuaciones omitidas o corruptas)

| # | Línea(s) MD | Capítulo / Sección | Elemento Afectado | Problema Detectado en el `.md` | Qué verificar en el PDF original |
|---|---|---|---|---|---|
| 1 | L1405 | Cap. VI — 6.4 | Cuadro 6.3 (Ejes Tridem) | Las dos últimas filas muestran `EETR1 = [ P / 20.7 ].9` y `EETR2 = [ P / 21.8 ].9` (falta el dígito entero del exponente). | Confirmar si el exponente es `3.9` (consistente con el resultado `1.232` del Cuadro 6.9 para P=23t). |
| 2 | L1510 | Cap. VI — 6.4 | Ecuación `Nrep de EE 8.2 ton` | La celda derecha de la ecuación aparece completamente vacía: `<table><tr><td>Nrep de EE 8.2 ton</td><td>=</td></tr></table>`. | Transcribir la expresión completa (`∑ EEdía-carril * Fca * 365` o su forma exacta). |
| 3 | L1774–L1778 | Cap. IX — 9.4.1 | Ecuación de espesor de reemplazo `E` | Entre los literales c) y "Siendo:" falta completamente la ecuación para calcular el espesor `E` en función de `SNe`, `SNm`, `ai` y `mi`. | Transcribir la fórmula literal de `E` en el numeral 9.4.1.c. |
| 4 | L2257–L2259 | Cap. XII — 12.1.1.II | **Ecuación AASHTO 93 de Pavimento Flexible** | Omitida por completo entre L2257 y L2259 (ni texto ni imagen). | Verificar si la ecuación AASHTO 93 de MTC-2014 está en unidades inglesas estándar o si tiene constantes modificadas. |
| 5 | L2295–L2297 | Cap. XII — 12.1.1.II.c | Ecuación de Confiabilidad por Etapas (`REtapa`) | Omitida entre "Así se tiene la relación siguiente:" y la definición de variables. | Verificar la ecuación literal (`REtapa = (RTotal)^(1/n)`). |
| 6 | L2369 | Cap. XII — 12.1.1.II.g | **Ecuación de Número Estructural (`SN`) por capas** | Tabla vacía: `<table><tr><td>SN =</td><td></td></tr></table>`. | Verificar la ecuación literal (`SN = a1*d1 + a2*d2*m2 + a3*d3*m3` y si tiene factor de conversión o usa `ai` en `/cm` directamente). |
| 7 | L2397 | Cap. XII — 12.1.1.II.g | Ecuación de tiempo de drenaje `t50` | Aparece `t50 = (nc * L^2)/(2K) (H + SL)` con `(H + SL)` multiplicando. | Verificar en el PDF si `(H + SL)` va en el denominador (`t50 = nc * L^2 / (2 * K * (H + S*L))`) y la definición de `K` (en L2407 dice "Porosidad de la capa" en vez de permeabilidad). |
| 8 | L3338 | Cap. XIV — 14.1.1 | **Ecuación AASHTO 93 de Pavimento Rígido (SI)** | Múltiples corrupciones OCR: `W_82` (debe ser `W_8.2`), `(D + 25.4)^846` (perdió punto decimal), `C_dr` (por `C_d`), `1.51 x'` (corrompió `J`), `(E_c / k)^0.7` (exponente sospechoso), y un `^1.8` extra al final del denominador. | Transcribir con absoluta precisión todas las constantes y exponentes de la ecuación métrica de MTC-2014 en el PDF original. |
| 9 | L3457–L3460 | Cap. XIV — 14.1.1.II | Ecuación de Módulo de Reacción Combinado `Kc` | MinerU transcribió `Kc` como `\aleph_c` y omitió la unidad de `h` (espesor de subbase granular) en L3460. | Confirmar símbolo `Kc` y unidad de `h` (cm) en la fórmula `[1 + (h/38)^2 * (K1/K0)^(2/3)]^0.5 * K0`. |
| 10 | L3762 | Cap. XIV — 14.3.5 | Ecuación de movimiento de junta `ΔL` | Aparece `\Delta L = CL (q \Delta T + \varepsilon)` (`α` leído como `q`, y falta definir el coeficiente de fricción `C` en el "Donde:"). | Confirmar símbolo `α` y verificar si el PDF define valores de `C` (ej. 0.65 / 0.80). |

---

## 2. Tablas con Errores de OCR, Celdas Desplazadas o Datos Faltantes

| # | Línea(s) MD | Capítulo / Sección | Tabla / Cuadro | Problema Detectado en el `.md` | Qué verificar en el PDF original |
|---|---|---|---|---|---|
| 11 | L636–L638 | Cap. IV — 4.3 | Cuadro 4.4 (Símbolos SUCS) | Códigos SUCS perdidos o corruptos (`4`, `H`, `i/`, `WA`, `mmmmmtmmmmmmm`). | Verificar códigos y símbolos gráficos SUCS en el PDF. |
| 12 | L684 | Cap. IV — 4.3.c | Cuadro 4.7 (Equivalente de Arena) | Fila central dice `sulo pplástico zo`. | Verificar redacción exacta para `40 > EA > 20`. |
| 13 | L703 | Cap. IV — 4.3.d | Cuadro 4.8 (Índice de Grupo) | Faltan preposiciones: `IG está entre 1 2`, `IG está entre 0 1`. | Confirmar límites exactos de cada categoría. |
| 14 | L725 | Cap. IV — 4.3.f | Cuadro 4.10 (Clasificación AASHTO M 145) | Celda extra `51` desplazada en fila de tamiz N° 40 y nota `(0)` en A-7-6 (debe ser `(b)`). | Verificar alineación de columnas en Cuadro 4.10. |
| 15 | L745, L2231, L3193 | Cap. IV, XII, XIII | Cuadros 4.11, 12.4 y 13.7 (Categorías Subrasante) | Subíndices perdidos (`S1`, `S2`, `S3`, `S4`, `S5` aparecen como `S` o en blanco en Cuadros 4.11 y 13.7; en Cuadro 12.4 faltan subíndices de `S1` y `S2`). | Confirmar nomenclatura exacta `S0` a `S5` en los tres cuadros. |
| 16 | L810 | Cap. IV — 4.5.3 | Cuadro 4.12 (Taludes de Corte) | Última fila dice `1: 2 hasta 1 : 2` (rango idéntico). | Verificar el segundo valor del rango de talud para zonas blandas. |
| 17 | L1367 | Cap. VI — 6.3 | Cuadro 6.2 (Factores `Fca`) | Año 5, `r = 3%` dice `3.19` (la fórmula da `5.31`); Año 14, `r = 5%` dice `19.16` (la fórmula da `19.60`). | Verificar si es error de OCR o errata del PDF original. |
| 18 | L1506 | Cap. VI — 6.4 | Cuadro 6.13 (Factor de Presión `Fp`) | Encabezado dice `en psc`, `(pai)`; las notas al pie y la `Fuente:` están totalmente corruptas (`Peióndomátio eridoomedisns...`). | Verificar texto completo de las notas (especialmente regla para espesores < 50 mm). |
| 19 | L1546, L3387 | Cap. VI / Cap. XIV | Cuadros 6.15 y 14.2 (Categorías Tráfico) | Typos OCR: `Tpo`, `Tpg`, `TPp12`, `20'00,000`, `150000 EE`, `2500,000EE`. Además L1540 dice "quince (15) rangos" pero el Cuadro 6.15 tiene 16 filas (`Tp0` a `Tp15`). | Confirmar límites exactos de `Tp12`, `Tp13`, `Tp14` y notas de pie de tabla. |
| 20 | L1786 | Cap. IX — 9.4.1 | Cuadro 9.3 (Espesores de Reemplazo) | Fila 14 dice `12 000 001` a `15 000 00` (debe ser `12 500 001` a `15 000 000`). | Verificar límites exactos de esa fila. |
| 21 | L1916, L1938 | Cap. IX — 9.9 y 9.10 | Estabilización con CaCl2 y MgCl2 | L1916: `Sulfatos 00% máximo` (falta dígito). L1938: `4 1/m2` (probablemente `4 l/m2`). | Verificar porcentaje máximo de sulfatos y dosis de riego en PDF. |
| 22 | L2043 | Cap. X — 10.4 | Cuadro 10.2 (CBR Base Granular) | Segunda fila dice `>0 x 10)` (falta el `1` de `10` y exponente `6`). | Confirmar `> 10 x 10^6 EE`. |
| 23 | L2127 | Cap. XI — 11.2 | Nota bajo Cuadro 11.1 | Dice `CBR(*) 16%` (probablemente `CBR < 6%`). | Confirmar umbral `< 6%` en la nota del Cuadro 11.1. |
| 24 | L2383 | Cap. XII — 12.1.1.II.g | **Cuadro 12.13 (Coeficientes Estructurales `ai`)** | Fila 3 corrupta (`aaáltaemulsión.`); Fila 5 corrupta (`Lechada asáltica (sury samm.`); notas `(*)` de TSB y Lechada sin texto de pie; resistencia a compresión de base tratada con cemento y con cal ilegibles (`esstenciaa coresión=k²`). | Verificar texto de las notas `(*)` (si TSB y Lechada aportan 0 o un valor específico) y las resistencias a compresión de bases tratadas con cemento y cal. |
| 25 | L2438, L2512 | Cap. XII — 12.1.1 / 12.2.1 | Cuadro 12.16 y Catálogo SN CAC | En Cuadro 12.16 `Tp8` Regular aparece `4.63` (faltaría 3er decimal) y varias etiquetas `Tp1..Tp14` están omitidas o desalineadas. | Verificar todos los valores de SN requerido y adoptado en PDF. |
| 26 | L2448 | Cap. XII — 12.2 | Cuadro 12.17 (Espesores mínimos) | En `Tp1` y `Tp2`, la celda "Capa Superficial" se trunca justo después de `Carpeta Asfáltica en Frío:` (falta el espesor en mm y falta CAC si aplica). | Verificar los espesores mínimos de Carpeta en Frío y en Caliente para `Tp1` y `Tp2` en Cuadro 12.17. |
| 27 | L2458, L2464 | Cap. XII — 12.2 | Texto descriptivo de 12.2.2 y 12.2.3 | Aparece `¥123,456 EE` en lugar de `<= 1'000,000 EE`. | Error OCR de símbolo `≤ 1'000,000` (confirmado en L2518 y L2592). |
| 28 | L2564, L2574 | Cap. XII — 12.2.2 | Figuras 12.4 (Micropavimento) y 12.5 (Mezcla en Frío) | HTML de Figura 12.4 roto (`<td<tr>`, filas y columnas desplazadas); en Figura 12.5 las celdas de `Tp3` y `Tp4` para CBR 6-10% están fusionadas con ruido OCR (`188ER8`). | Verificar todos los espesores de Figuras 12.4 y 12.5 en el PDF. |
| 29 | L2669 | Cap. XII — 12.3 | Cuadro 12.19 (Bermas) | Fila `TpB2` dice `Carpeta Asfáltica n Caliente: 0m` (falta el `6` de `60mm`). | Confirmar `60 mm` para `TpB2`. |
| 30 | L2928 | Cap. XIII — 13.1.1 | Cuadro 13.1 (Coeficientes Semirrígido) | En Base Granular Tratada con Cal dice `resistencia a la compresión 7 días =  kg/cm²` (número perdido). | Verificar el valor de resistencia a compresión a 7 días para base tratada con cal. |
| 31 | L2980 | Cap. XIII — 13.1.2a | Cuadro 13.4 (SN Base Tratada con Cemento) | Fila `Tp14` desplazada una columna hacia la derecha (6.225 cayó bajo Buena y falta el valor de Excelente); en `Tp1` Muy Buena dice `2.20` (posible `2.220`). | Verificar valores exactos de `Tp1` y `Tp14` en Cuadro 13.4. |
| 32 | L3183 | Cap. XIII — 13.4.1.b | Cuadro 13.6 (Tráfico Adoquines) | Nivel I dice `> 1'000,000 EE <= 150,000 EE` (límite inferior incoherente). | Verificar límite inferior de Nivel I (Cuadro 13.8 indica `<= 150,000`). |
| 33 | L3229, L3239, L3260, L3268 | Cap. XIII — 13.4.1 | Figuras 13.7, 13.7a, 13.9 y 13.9a (Catálogos Adoquines) | Tablas HTML severamente corruptas por OCR (`a22cm`, `Bcn4cn`, `100m 4CH`, `Paen`, `2xn`, columnas desplazadas). | Leer los espesores de adoquines directamente desde el PDF original. |
| 34 | L3439 | Cap. XIV — 14.1.1.II | Texto sobre Ensayo de Placa | Dice deformación de `13 mm` (ASTM D-1196 es 0.05" = `1.27 mm` o `1.3 mm`). | Confirmar si el PDF dice `1.3 mm` (punto decimal perdido por OCR). |
| 35 | L3550–L3631 | Cap. XIV — 14.2 | Títulos y Notas de Figuras 14.2 a 14.9 | MinerU leyó `J = 2.8`, `J = 3.2`, `J = 3.8`, `J = 4.0` como `1 = ...` o `] = ...`. Además en L3581/L3587 (`J=3.2`) y L3597/L3610 (`J=3.8`) el texto dice "CON PASADORES Y CON BERMAS DE CONCRETO", lo cual contradice el Cuadro 14.10. | Verificar los títulos exactos de Figuras 14.7, 14.7a y 14.8 en el PDF. |
| 36 | L3729 | Cap. XIV — 14.3.3 | Cuadro 14.12 (Pasadores) | Fila `300 - 430 mm` dice `1 ½/{` en columna Pulgada. | Confirmar `1 1/2"`. |
| 37 | L3779 | Cap. XIV — 14.3.5 | Cuadro 14.14 (Coef. Expansión Térmica) | Los valores (`3.7, 3.6, 3.3, 2.9, 2.7, 2.1`) en `10^-6 / °C` son ~3 veces menores a los usuales en `°C` (parecen divididos entre 1.8 en lugar de multiplicados desde `10^-6 / °F`). | Verificar en el PDF si es errata impresa del Manual o error de unidades. |
| 38 | L4138, L4151, L4160, L4169 | Cap. XVI — 16.3 | Ejemplos de verificación Pavimento Rígido | Gráficos convertidos en tablas HTML corruptas/ilegibles (aunque los espesores de losa y subbase en los encabezados sí son legibles). | Verificar curvas de IRI, desgaste de juntas y escalonamiento en el PDF. |

---

## 3. Imágenes Clave sin Transcripción (`![](images/...)`) que Contienen Datos de Diseño

Los siguientes gráficos, ábacos y catálogos fueron exportados por MinerU únicamente como imágenes `.jpg` sin transcripción numérica. Si se requiere digitalizar sus valores en el motor de cálculo, deben consultarse en el PDF original o en las imágenes extraídas:

1. **Cuadro 4.3 (L630):** Signos Convencionales AASHTO (`405255db...jpg`).
2. **Figura 4.1 (L751):** Correlaciones típicas entre clasificaciones de suelos y Módulo Resiliente (NAPA IS-117, `7f85fe45...jpg`).
3. **Figuras 7.1, 7.2, 7.3 (L1608–L1618):** Mapas climáticos SENAMHI (precipitación y temperaturas).
4. **Figuras 9.1 y 9.2 (L1709, L1728):** Diagramas de flujo de identificación de suelos y selección de estabilización.
5. **Figuras 11.1 y 11.2 (L2129, L2137):** Gráfico y Catálogo de Capas de Afirmado (10 años).
6. **Figura 12.1 (L2431):** Gráfico de Número Estructural SN para Pavimentos Flexibles.
7. **Figuras 12.6, 12.7, 12.8 y 12.9 (L2596, L2611, L2627, L2634):** Catálogos de Estructuras de Pavimento Flexible (por etapas 10+10 años y una etapa 20 años con Carpeta Asfáltica en Caliente).
8. **Figuras 12.13, 12.14/12.15 y 12.16 (L2804, L2892, L2899):** Gráfico de deflexiones admisibles, Catálogo y Ábaco de Refuerzo de Pavimento Flexible (CONREVIAL).
9. **Figuras 13.1, 13.1a, 13.2, 13.2a, 13.3, 13.3a, 13.4, 13.4a, 13.5, 13.5a, 13.6, 13.6a (L2996–L3133):** Todos los Catálogos de Estructuras de Pavimento Semirrígido (bases tratadas con asfalto, cemento y cal, en 2 etapas de 10 años y 1 etapa de 20 años).
10. **Figuras 13.8, 13.8a, 13.10, 13.10a (L3245, L3254, L3274, L3282):** Catálogos de Pavimento de Adoquines con base tratada con asfalto y con cal (nota: los ábacos ICPI mencionados en L3221 tampoco aparecen transcritos).
11. **Figura 14.1 (L3445):** Correlación gráfica CBR vs Módulo de Reacción `k` (PCA 1971).
12. **Figuras 14.2, 14.3, 14.4 y 14.5 (L3549–L3563):** Gráficos de Espesor de Losa para Pavimento Rígido (`J = 2.8, 3.2, 3.8, 4.0`).
13. **Figuras 14.6, 14.6a, 14.7, 14.7a, 14.8 y 14.9 (L3569–L3620):** Todos los Catálogos de Estructuras de Pavimento Rígido (20 años).
14. **Figuras 14.10 a 14.18 (L3897–L3934):** Detalles típicos de juntas, pasadores, barras de amarre y cajas de sello.
15. **Figuras 16.2 a 16.4i (L4062–L4174):** Gráficos HDM de verificación de niveles de servicio para Afirmados, Flexibles y Rígidos.
