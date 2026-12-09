# Guía para redactar las notas del blog de MA Firma Legal & Asociados

Sitio: https://mafirmalegalmx.vercel.app — despacho de abogados penalistas en Iztapalapa, CDMX (también atiende Edomex).
Áreas con página propia (enlaces internos válidos): /penal, /empresarial (penal empresarial), /familiar, /civil, /laboral, /notarial, /consulta (consulta guiada en línea).
Cada nota vive en /notas/<slug>. Se publica una cada 15 días.

## Formato de salida (obligatorio)
Un archivo JSON por nota, UTF-8, en esta carpeta, con nombre `NN-<slug>.json` (NN con dos dígitos). Campos:
{
  "n": 1,
  "fecha": "2026-12-08",
  "slug": "que-hacer-si-detienen-a-un-familiar",
  "titulo": "Título H1 natural, puede ser largo (máx. ~80 caracteres)",
  "titulo_seo": "Título para <title>, máx. 60 caracteres, con la palabra clave al inicio",
  "descripcion": "Meta description de 140 a 155 caracteres, con la palabra clave y un beneficio claro",
  "palabra_clave": "palabra clave principal",
  "categoria": "Categoría (ver lista)",
  "resumen": "Entrada de 2 o 3 frases que responde directo la pregunta (sirve para fragmento destacado y para el listado)",
  "lectura_min": 6,
  "cuerpo": "HTML del cuerpo",
  "faq": [ {"p": "Pregunta", "r": "Respuesta de 2 a 4 frases"} ],
  "fuentes": [ "Constitución Política de los Estados Unidos Mexicanos, art. 16" ]
}
Valida cada archivo con: node -e "JSON.parse(require('fs').readFileSync(process.argv[1],'utf8'))" <archivo>

## Reglas del cuerpo ("cuerpo")
- Solo estas etiquetas: <h2>, <h3>, <p>, <ul>, <ol>, <li>, <strong>, <em>, <a href="/...">. Sin <h1>, sin estilos, sin imágenes, sin enlaces externos.
- 850 a 1,100 palabras. No repitas el "resumen" al inicio del cuerpo (el sitio lo muestra arriba).
- 4 a 6 secciones <h2>; al menos una lista; una sección final tipo "Qué hacer ahora" con pasos concretos.
- Enlaces internos: al menos 1 a una página de área (/penal, /familiar, /empresarial…) y 1 o 2 a otras notas de la lista (/notas/<slug>). Texto del enlace descriptivo (nunca "clic aquí").
- NO pongas teléfono, WhatsApp, precios ni direcciones: la plantilla ya agrega la llamada a la acción con WhatsApp y "asesoría desde $500".
- "faq": 3 o 4 preguntas reales que la gente busca en Google, distintas a los subtítulos.
- "fuentes": solo leyes/artículos que realmente uses de la hoja de datos de abajo.

## Tono
- Español de México, tutea ("tú"), claro, sereno y empático: el lector suele estar angustiado. Explica términos legales en lenguaje sencillo.
- Contexto local natural (Ciudad de México, Iztapalapa, Estado de México) sin rellenar con palabras clave.
- Nada de sensacionalismo, ni promesas de resultados ("te sacamos seguro", "ganamos todos los casos"), ni datos inventados (estadísticas, montos, años de pena).
- Mensaje de fondo: actuar rápido, no declarar ni firmar sin abogado, conservar pruebas, buscar asesoría de un penalista.

## Precisión legal (muy importante)
- Usa SOLO los artículos y datos de la hoja de abajo. Si necesitas algo que no está aquí, explícalo en términos generales SIN número de artículo, sin años de prisión y sin montos.
- Nunca afirmes penas concretas (años) salvo que estén en la hoja. Puedes decir "la pena depende del monto, de las agravantes y de cada caso".
- Si un tema cambió por reformas recientes, dilo ("la lista se ha ampliado con reformas; hay que revisarla caso por caso").

## Hoja de datos confiable
- Constitución art. 16: nadie puede ser molestado sin mandamiento escrito de autoridad competente. Detención sin orden solo en flagrancia (cualquier persona puede detener y debe entregar sin demora a la autoridad) o caso urgente. El Ministerio Público puede retener a una persona hasta 48 horas (96 en delincuencia organizada); en ese plazo la libera o la pone a disposición del juez. El cateo requiere orden judicial. Las comunicaciones privadas son inviolables; intervenirlas requiere autorización judicial.
- Constitución art. 19: el juez tiene 72 horas para resolver si vincula a proceso; ese plazo puede duplicarse (144 horas) a petición del imputado, normalmente para ofrecer pruebas. Prisión preventiva oficiosa: catálogo de delitos en que el juez la impone sin que el MP la justifique; ejemplos seguros: homicidio doloso, feminicidio, violación, secuestro, delincuencia organizada; la lista se ha ampliado con reformas (2019 y 2024). En los demás delitos la prisión preventiva es justificada: el MP debe pedirla y justificarla, y existen otras medidas cautelares (presentación periódica, garantía económica, prohibición de salir del país, etc.).
- Constitución art. 20, apartado B (imputado): presunción de inocencia; derecho a declarar o a guardar silencio, y el silencio no puede usarse en su contra; la confesión rendida sin la asistencia de su defensor no tiene valor probatorio; derecho a saber de qué se le acusa; derecho a una defensa adecuada por abogado. Apartado C (víctima): asesoría jurídica, coadyuvar con el MP, reparación del daño, medidas de protección.
- Código Nacional de Procedimientos Penales (CNPP):
  - art. 109: derechos de la víctima u ofendido.
  - art. 113: derechos del imputado (entre otros: guardar silencio, defensor desde el primer momento, comunicarse con un familiar y con su defensor, ser informado de sus derechos y de los hechos).
  - art. 137: medidas de protección que el MP puede ordenar cuando la víctima está en riesgo (p. ej., prohibición de acercarse, separación del domicilio, vigilancia policial).
  - art. 146: flagrancia: en el momento de cometer el delito, o inmediatamente después si es perseguido material e ininterrumpidamente, o si la víctima o un testigo lo señala y se le encuentran objetos o indicios del delito.
  - arts. 186 a 190: acuerdos reparatorios (acuerdo entre víctima e imputado aprobado por el juez o el MP que extingue la acción penal al cumplirse; proceden en delitos que se persiguen por querella o requisito equivalente, delitos culposos y delitos patrimoniales cometidos sin violencia; pueden celebrarse hasta antes del auto de apertura a juicio).
  - arts. 191 a 200: suspensión condicional del proceso (después de la vinculación a proceso; procede cuando la media aritmética de la pena del delito no excede de 5 años y no hay oposición fundada de la víctima; incluye un plan de reparación y condiciones por un plazo de 6 meses a 3 años; si se cumple, se extingue la acción penal).
  - arts. 201 a 207: procedimiento abreviado (el imputado reconoce su participación, renuncia al juicio oral y acepta ser sentenciado con los datos de la investigación; la víctima puede oponerse si no está garantizada la reparación; el art. 202 permite al MP pedir una reducción de hasta la mitad de la pena mínima en delitos dolosos y hasta dos terceras partes de la pena mínima en culposos, si el imputado no tiene condena previa por delito doloso).
  - art. 211: etapas del procedimiento: investigación (inicial y complementaria), etapa intermedia (preparación del juicio) y juicio oral.
  - art. 218: la carpeta es reservada, pero el imputado y su defensor tienen acceso cuando está detenido, cuando es citado a comparecer como imputado o cuando es sujeto de un acto de molestia.
  - art. 264: prueba ilícita: lo obtenido con violación de derechos fundamentales se excluye o se declara nulo.
- CDMX:
  - Alcoholímetro (Reglamento de Tránsito de la CDMX): límite para conductores particulares de 0.4 mg/L de alcohol en aire espirado; quien lo rebasa recibe arresto administrativo inconmutable de 20 a 36 horas en el Centro de Sanciones Administrativas ("El Torito") y su vehículo puede ser remitido al depósito ("corralón"). Si hay choque con lesionados o muertos, ya no es solo una falta: puede ser delito y pasa al Ministerio Público; manejar en estado de ebriedad agrava la situación.
  - Código Penal para el Distrito Federal (CDMX): robo (art. 220), fraude (art. 230), violencia familiar (art. 200), incumplimiento de la obligación alimentaria (art. 193). Lesiones: la gravedad depende del tiempo que tarden en sanar y de las secuelas; las lesiones leves suelen perseguirse por querella (la víctima denuncia y puede otorgar el perdón). Difundir imágenes íntimas sin consentimiento es delito contra la intimidad sexual (conocida como "Ley Olimpia"), sin citar artículo.
  - Denuncias: ante el Ministerio Público de la Fiscalía General de Justicia de la Ciudad de México (FGJCDMX); en el Estado de México, la Fiscalía General de Justicia del Estado de México (FGJEM). Algunos delitos (por ejemplo, robo sin violencia o fraudes menores) se pueden iniciar en línea en el portal de la Fiscalía; los graves, de forma presencial.
  - Pensión alimenticia: existe el Registro de Deudores Alimentarios Morosos de la CDMX.
- Ley de Amparo: el amparo indirecto procede contra órdenes de aprehensión y detenciones ilegales; se puede pedir la suspensión del acto. Los plazos dependen del acto reclamado: no dejar pasar tiempo.

## Aviso que debe cerrar mentalmente cada nota
La plantilla agrega: "Esta nota es informativa y no sustituye la asesoría de un abogado". No lo repitas en el cuerpo.

## Calendario completo (slugs para enlazar entre notas)
01 2026-12-08 que-hacer-si-detienen-a-un-familiar — ¿Qué hacer si detienen a un familiar en CDMX? (Detenciones) kw: qué hacer si detienen a un familiar
02 2026-12-23 alcoholimetro-cdmx-que-pasa-si-te-detienen — Alcoholímetro en CDMX: qué pasa si no lo pasas (Tránsito) kw: alcoholímetro CDMX
03 2027-01-07 rina-y-lesiones-cuando-un-golpe-es-delito — Riñas y lesiones: cuándo un golpe ya es delito (Delitos comunes) kw: delito de lesiones
04 2027-01-22 cuanto-tiempo-te-pueden-detener — ¿Cuánto tiempo te pueden detener? 48, 72 y 144 horas (Detenciones) kw: cuánto tiempo te pueden detener
05 2027-02-06 citatorio-del-ministerio-publico-que-hacer — Me llegó un citatorio del Ministerio Público: qué hacer (Citatorios y denuncias) kw: citatorio del Ministerio Público
06 2027-02-21 derechos-de-una-persona-detenida — Tus derechos si te detienen (Derechos) kw: derechos de una persona detenida
07 2027-03-08 como-presentar-una-denuncia-en-cdmx — Cómo presentar una denuncia en CDMX paso a paso (Citatorios y denuncias) kw: cómo presentar una denuncia
08 2027-03-23 fraude-que-es-y-como-denunciarlo — Fraude: qué es, cómo denunciarlo y cómo defenderte (Delitos comunes) kw: denunciar un fraude
09 2027-04-07 violencia-familiar-medidas-de-proteccion — Violencia familiar: denuncia y medidas de protección (Familia) kw: violencia familiar denuncia
10 2027-04-22 acusado-de-robo-que-hacer — Me acusan de robo: qué hacer y qué no (Delitos comunes) kw: acusado de robo
11 2027-05-07 prision-preventiva-oficiosa-que-es — Prisión preventiva oficiosa y justificada: diferencias (Proceso penal) kw: prisión preventiva oficiosa
12 2027-05-22 amparo-contra-orden-de-aprehension — Amparo contra una orden de aprehensión (Amparo) kw: amparo contra orden de aprehensión
13 2027-06-06 acuerdo-reparatorio-que-es — Acuerdo reparatorio: cerrar un caso sin juicio (Salidas alternas) kw: acuerdo reparatorio
14 2027-06-21 suspension-condicional-del-proceso — Suspensión condicional del proceso: requisitos (Salidas alternas) kw: suspensión condicional del proceso
15 2027-07-06 procedimiento-abreviado-ventajas-y-riesgos — Procedimiento abreviado: ventajas y riesgos (Proceso penal) kw: procedimiento abreviado
16 2027-07-21 delitos-en-redes-sociales-ley-olimpia — Amenazas, acoso y Ley Olimpia: delitos en redes (Delitos digitales) kw: delitos en redes sociales
17 2027-08-05 extorsion-telefonica-que-hacer — Extorsión telefónica: cómo identificarla y qué hacer (Delitos digitales) kw: extorsión telefónica
18 2027-08-20 accidente-de-transito-con-lesionados — Choque con lesionados: qué hacer y tu responsabilidad penal (Tránsito) kw: accidente de tránsito con lesionados
19 2027-09-04 robo-hormiga-y-fraude-interno-en-empresas — Robo hormiga y fraude interno en tu negocio (Penal empresarial, enlaza /empresarial) kw: robo hormiga
20 2027-09-19 derechos-de-la-victima-reparacion-del-dano — Derechos de la víctima y reparación del daño (Víctimas) kw: reparación del daño
21 2027-10-04 puede-la-policia-revisar-tu-celular — ¿La policía puede revisar tu celular o entrar a tu casa? (Derechos) kw: puede la policía revisar mi celular
22 2027-10-19 etapas-del-proceso-penal — Etapas del proceso penal en México explicadas (Proceso penal) kw: etapas del proceso penal
23 2027-11-03 no-pagar-pension-alimenticia-es-delito — ¿No pagar la pensión alimenticia es delito? (Familia, enlaza /familiar) kw: no pagar pensión alimenticia
24 2027-11-18 como-elegir-un-abogado-penalista — Cómo elegir un abogado penalista: 7 preguntas clave (Guías) kw: abogado penalista CDMX
Categorías válidas: Detenciones, Tránsito, Delitos comunes, Citatorios y denuncias, Derechos, Familia, Proceso penal, Amparo, Salidas alternas, Delitos digitales, Penal empresarial, Víctimas, Guías.
