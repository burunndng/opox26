/**
 * Seed data for Constitución Española de 1978 - Tema 5 (Bloque General):
 * "Poder Legislativo y Defensor del Pueblo" — PARTES 1-2 (clases 23-11 y 30-11-2026).
 *
 * FUENTE DE VERDAD:
 *  - Constitución Española, Título III, Cap. I (arts. 66-80) y art. 134, Ref.
 *    BOE-A-1978-31229 (texto consolidado consultado 2026-11-25).
 *  - Ley Orgánica 5/1985, del Régimen Electoral General (LOREG), Ref.
 *    BOE-A-1985-11672: arts. 3, 4, 5, 6, 51, 44 bis, 162 y 163 (texto
 *    consolidado consultado 2026-11-25).
 *  - Reforma constitucional de 19-05-2026, BOE-A-2026-10881, y LO 2/2026,
 *    BOE-A-2026-14329 (art. 69.3 CE: Ibiza y Formentera, con D.T. única).
 *  - Reforma del Reglamento del Congreso de 23-07-2026, BOE-A-2026-16353
 *    (art. 23.1: grupos parlamentarios, entrada en vigor en la XVI legislatura).
 *  - Clase del 23 de noviembre de 2026 (transcript, desde la señal 100.000) y
 *    sus dos resúmenes: "resumen clase 23 nov - T5 general parte 1" y
 *    "t5g resumen (SOLO del pdf).txt".
 *  - Clase del 30 de noviembre de 2026 (transcript completo) y su resumen
 *    "resumen clase 30-11-2026 T5G parte 2.txt" (fuera del repo): resto de
 *    1.13, art. 135 CE, 1.15 Comisiones Permanentes, 1.16 Tribunal de Cuentas,
 *    Bloque 2 (elaboración de leyes), Bloque 3 (tratados) y Bloque 4
 *    (Defensor del Pueblo, LO 3/1981).
 *  - Constitución consolidada consultada de nuevo el 2026-12-15 para los
 *    arts. 81-96, 122, 135, 136 y 150 CE (BOE-A-1978-31229).
 *
 * ALCANCE: la parte 1 cubre 1.1-1.14 (clase 23-11); la parte 2 (ítems
 * 51-115, clase 30-11) cubre el resto de 1.13 que no duplica Tema 4G/3G
 * (art. 135 CE y leyes de transferencia; Corona e internacional ya están en
 * Tema 4 General y el control del art. 95 CE en Tema 3 General), 1.15-1.16,
 * el Bloque 2 completo, el Bloque 3 y el Bloque 4 íntegro en lo examinable.
 * Diferidos expresos de la parte 2: CGPJ completo (Tema 6; la diapositiva
 * «20 vocales elegidos por las Cortes» no reproduce el art. 122.3 CE),
 * informe anual del Tribunal de Cuentas (136.2, solo citado en regla),
 * prioridad de pago de la deuda (135.3) y desarrollo del 135.5, control
 * adicional de la delegación (82.6) y oposición del art. 84 CE, denuncia de
 * tratados (96.2), detalle menor de la LO 3/1981 (Comisión Mixta como clave,
 * medios/reserva de plaza, cese automático de Adjuntos y asesores, criterio
 * irregular del funcionario, acción de responsabilidad y gastos como clave,
 * escalado al Ministro y dotación presupuestaria como clave), ámbito militar
 * como clave (solo en regla del cauce de Justicia) y el borde de entidad
 * privada con fondos públicos, no cerrado en clase (resumen §7.10).
 *
 * AVISOS DE RIGOR (§7 de los resúmenes), incorporados al banco:
 *  - Sesiones extraordinarias: el art. 73.2 CE exige mayoría absoluta de los
 *    miembros de CUALQUIERA de las Cámaras; el profesor y el PDF dijeron
 *    "cada Cámara". El banco sigue el texto consolidado del BOE.
 *  - Inelegibilidad de altos cargos: el art. 6.1.f LOREG comprende
 *    Subsecretarios, Secretarios generales y Directores generales, NO a los
 *    Ministros ni a los Secretarios de Estado (coherente con el art. 70.1.b CE).
 *  - Senadores de Ibiza y Formentera: la reforma de 2026 les reconoce uno
 *    propio, pero su D.T. única pospone la eficacia a las primeras elecciones
 *    al Senado convocadas tras la entrada en vigor.
 *  - Grupos parlamentarios del Congreso: el régimen de media del 10% / 3%
 *    sustituye al de 15% / 5% a partir de la XVI legislatura (BOE-A-2026-16353).
 *  - "Días naturales por defecto" es una regla metodológica de clase para el
 *    bloque general, no una cita normativa autónoma.
 *  - (Parte 2, clase 30-11) Tribunal de Cuentas: el profesor dijo «art. 126»;
 *    el precepto es el art. 136 CE. Las prohibiciones de la ley de bases son
 *    del art. 83 CE, no del 82. La numeración consolidada del art. 135 CE
 *    sitúa déficit/equilibrio local en 135.2, deuda en 135.3 y superación en
 *    135.4 (el PDF corría los apartados). Nada de esto reproduce el lapsus.
 *  - (Parte 2) Defensor del Pueblo: «notoria diligencia» (oral) es notoria
 *    negligencia; la dotación va en los Presupuestos de las Cortes, no en
 *    los Generales del Estado; la respuesta a recomendaciones es en el plazo
 *    máximo de un mes. Las anclas de la LO 3/1981 son internal-source
 *    (diapositivas + clase coincidentes): no se afirma verificación BOE
 *    independiente artículo a artículo de esa ley en este lote. El CGPJ no
 *    se codifica desde la simplificación de la diapositiva (ver ALCANCE).
 *
 * No se codifican como clave: el método D'Hondt (ilustrativo, no examinable),
 * la cifra de "2 años" de privación (no contrastada), las valoraciones
 * personales del profesor ni la numeración práctica de escaños en caliente.
 * Tampoco (parte 2): los despistes de clase del §7 del resumen del 30-11
 * (art. 126 del Tribunal de Cuentas, delegación = «Real Decreto‑ley»,
 * inhabilitación del Rey «del Congreso»), los diferidos del ALCANCE ni el
 * test 5.1 ya cubierto en la parte 1 (incluida su P7 con errata reconocida).
 *
 * Autoría: 115 ítems MCQ estándar (50 de la parte 1 + 65 de la parte 2). El
 * banco se añade al final de `seedItems`
 * para que `rebalanceCanonicalMcqOptions` asigne la posición canónica sin
 * alterar los bancos anteriores.
 */

import {
  Topic,
  SourceChunk,
  Atom,
  Cluster,
  ConfusionPair,
  Item,
  MCQOption,
  TrapType,
  CognitiveOperation,
} from '../src/types.ts';

const TOPIC = 'topic_constitucion_tema_5';
const now = '2026-11-25T11:00:00Z';

export const seedTopicTema5General: Topic = {
  id: TOPIC,
  name: 'Constitución Española - Tema 5: Bloque General - Poder Legislativo y Defensor del Pueblo',
  description:
    'BLOQUE GENERAL (CE), partes 1-2: Cortes Generales y mandato parlamentario; Congreso y Senado; sufragio, inelegibilidad e incompatibilidad; prerrogativas; funcionamiento de las Cámaras; funciones legislativas, de control, presupuestarias (art. 135 CE) e institucionales (transferencias); órganos internos, grupos y Comisiones Permanentes; Tribunal de Cuentas; elaboración de las leyes (iniciativa popular, veto y enmiendas, ley orgánica, decretos‑ley y legislativos, referéndum); tratados internacionales; y Defensor del Pueblo.',
  source_file: 'resumen clase 23 nov - T5 general parte 1 (Poder Legislativo, inicio).md',
  status: 'active',
  created_at: now,
  updated_at: now,
};

export const seedSourceChunksTema5General: SourceChunk[] = [
  {
    id: 'chunk_tema5g_1',
    topic_id: TOPIC,
    page_number: 1,
    article_reference: 'Arts. 66 y 67 CE',
    raw_text:
      'Las Cortes Generales representan al pueblo español y están formadas por el Congreso de los Diputados y el Senado. Ejercen la potestad legislativa del Estado, aprueban sus Presupuestos, controlan la acción del Gobierno y son inviolables. Nadie puede ser miembro de las dos Cámaras simultáneamente ni acumular el acta de una Asamblea de Comunidad Autónoma con la de Diputado al Congreso. Los miembros no están ligados por mandato imperativo; las reuniones sin convocatoria reglamentaria no vinculan a las Cámaras.',
    summary: 'Composición, competencias, inviolabilidad y régimen del mandato parlamentario.',
    order_index: 1,
  },
  {
    id: 'chunk_tema5g_2',
    topic_id: TOPIC,
    page_number: 2,
    article_reference: 'Art. 68 CE y LOREG, arts. 51, 44 bis, 162 y 163',
    raw_text:
      'El Congreso se compone de entre 300 y 400 Diputados, fijados en 350 por la LOREG; la circunscripción es la provincia, con un Diputado para Ceuta y para Melilla. Es elegido por cuatro años; el mandato termina a los cuatro años o el día de la disolución. Las elecciones se celebran entre 30 y 60 días desde la terminación del mandato y el Congreso electo se convoca dentro de los 25 días siguientes. La campaña empieza el día 38.º posterior a la convocatoria, dura 15 días y termina a las cero horas del día anterior a la votación. Las candidaturas son paritarias y alternas; las que no alcancen el 3 % de los votos válidos de la circunscripción no se tienen en cuenta.',
    summary: 'Composición, elección, plazos, campaña, paridad y barrera electoral del Congreso.',
    order_index: 2,
  },
  {
    id: 'chunk_tema5g_3',
    topic_id: TOPIC,
    page_number: 3,
    article_reference: 'Art. 69 CE; BOE-A-2026-10881 y BOE-A-2026-14329',
    raw_text:
      'El Senado es la Cámara de representación territorial. Se eligen cuatro Senadores por provincia; tres en cada isla mayor (Gran Canaria, Mallorca y Tenerife) y uno en cada isla menor (Ibiza, Formentera, Menorca, Fuerteventura, La Gomera, El Hierro, Lanzarote y La Palma). Ceuta y Melilla eligen dos cada una. Las Comunidades Autónomas designan un Senador y otro más por cada millón de habitantes, por su Asamblea legislativa o, en su defecto, órgano colegiado superior. El mandato dura cuatro años. La reforma de 2026 reconoce circunscripción propia a Ibiza y a Formentera, con eficacia diferida a las primeras elecciones al Senado convocadas tras su entrada en vigor.',
    summary: 'Representación territorial del Senado, reparto insular y la reforma de Ibiza y Formentera.',
    order_index: 3,
  },
  {
    id: 'chunk_tema5g_4',
    topic_id: TOPIC,
    page_number: 4,
    article_reference: 'LOREG, arts. 3, 4, 5, 6 y 7; art. 70 CE',
    raw_text:
      'Carecen de sufragio los condenados por sentencia judicial firme a privación del derecho de sufragio mientras dure su cumplimiento. El voto se ejerce personalmente en la sección y Mesa correspondientes; nadie puede votar más de una vez ni ser coaccionado o obligado a revelar su voto. La ley electoral determina las causas de inelegibilidad e incompatibilidad, comprendiendo a los componentes del Tribunal Constitucional, altos cargos de la Administración con excepción de los miembros del Gobierno, Defensor del Pueblo, Jueces y Fiscales en activo, militares y miembros de las Juntas Electorales. La LOREG añade la Familia Real, presidentes de altos órganos, Fiscal General, Subsecretarios y Directores generales, entidades gestoras de la Seguridad Social y otros. Son inelegibles los condenados por sentencia firme a pena privativa de libertad y, aunque la sentencia no sea firme, los condenados por rebelión, terrorismo, contra la Administración Pública o las Instituciones del Estado con inhabilitación o suspensión. Las causas de inelegibilidad lo son también de incompatibilidad.',
    summary: 'Sufragio, reserva constitucional, catálogo de inelegibilidades y regla de conversión.',
    order_index: 4,
  },
  {
    id: 'chunk_tema5g_5',
    topic_id: TOPIC,
    page_number: 5,
    article_reference: 'Arts. 71 y 72 CE',
    raw_text:
      'Diputados y Senadores gozan de inviolabilidad por las opiniones manifestadas en el ejercicio de sus funciones, de inmunidad durante el mandato —solo pueden ser detenidos en flagrante delito— y no pueden ser inculpados ni procesados sin previa autorización de la Cámara respectiva (suplicatorio). En las causas contra ellos es competente la Sala de lo Penal del Tribunal Supremo. Cada Cámara establece sus Reglamentos, aprueba sus presupuestos y, de común acuerdo, regula el Estatuto del Personal de las Cortes; la reforma reglamentaria exige votación final sobre el total por mayoría absoluta. Las sesiones conjuntas las preside el Presidente del Congreso y se rigen por un Reglamento aprobado por mayoría absoluta de cada Cámara.',
    summary: 'Prerrogativas parlamentarias, suplicatorio, fuero y autonomía reglamentaria.',
    order_index: 5,
  },
  {
    id: 'chunk_tema5g_6',
    topic_id: TOPIC,
    page_number: 6,
    article_reference: 'Arts. 73, 74, 75, 77, 78, 79 y 80 CE',
    raw_text:
      'Períodos ordinarios: septiembre-diciembre y febrero-junio. Sesiones extraordinarias a petición del Gobierno, de la Diputación Permanente o por mayoría absoluta de los miembros de cualquiera de las Cámaras. Las decisiones de los arts. 94.1, 145.2 y 158.2 se adoptan por mayoría de cada Cámara; se inician por el Congreso las de tratados y por el Senado los convenios entre Comunidades Autónomas y el Fondo de Compensación Interterritorial; sin acuerdo, Comisión Mixta paritaria y, si no se aprueba, decide el Congreso por mayoría absoluta. Las Cámaras funcionan en Pleno y Comisiones; no se delegable en Comisiones Legislativas Permanentes la reforma constitucional, las cuestiones internacionales, las leyes orgánicas y de bases ni los Presupuestos Generales del Estado. Las peticiones son siempre escritas; el Gobierno está obligado a explicarse, no a cumplirlas. Cada Cámara tiene una Diputación Permanente de al menos 21 miembros que continúa hasta la constitución de las nuevas Cortes. Los acuerdos requieren asistencia de la mayoría de los miembros y se aprueban por mayoría de los presentes; el voto es personal e indelegable. El Pleno es público salvo acuerdo en contrario por mayoría absoluta o según el Reglamento.',
    summary: 'Régimen de sesiones, decisiones del art. 74.2, peticiones, Diputación Permanente y acuerdos.',
    order_index: 6,
  },
  {
    id: 'chunk_tema5g_7',
    topic_id: TOPIC,
    page_number: 7,
    article_reference: 'Arts. 62, 66, 97, 116 y 134 CE',
    raw_text:
      'Corresponde al Congreso elegir al Presidente del Gobierno; el Rey solo materializa lo ya decidido. La moción de censura la presenta la oposición y la cuestión de confianza el propio Presidente. El Congreso autoriza la prórroga del estado de alarma, autoriza el estado de excepción o su prórroga y declara el estado de sitio. Las Cortes Generales pueden delegar en el Gobierno la potestad de dictar normas con rango de ley: por ley de bases se forman textos articulados y por ley ordinaria se refunden textos legales en uno solo. Los decretos-leyes los dicta el Gobierno por extraordinaria y urgente necesidad y el Congreso se pronuncia sobre su convalidación o derogación. Los Presupuestos Generales los elabora el Gobierno y las Cortes los examinan, enmiendan y aprueban; son anuales, incluyen la totalidad del sector público estatal, no pueden crear tributos pero pueden modificarlos si una ley sustantiva lo prevé, y se prorrogan automáticamente si no se aprueban a tiempo.',
    summary: 'Potestad legislativa, delegación, control del Gobierno y régimen presupuestario.',
    order_index: 7,
  },
  {
    id: 'chunk_tema5g_8',
    topic_id: TOPIC,
    page_number: 8,
    article_reference: 'Reglamento del Congreso, art. 23.1; BOE-A-2026-16353',
    raw_text:
      'La Mesa del Congreso la integran un Presidente, cuatro Vicepresidencias y cuatro Secretarías; la del Senado, un Presidente, dos Vicepresidencias y cuatro Secretarías. En el Congreso pueden constituir grupo parlamentario al menos 15 diputados, o diputados de una o varias formaciones con no menos de 5 escaños que además alcancen el 15 % de los votos de las circunscripciones en que se presentaron o el 5 % de los votos emitidos en el conjunto de la Nación hasta el final de la legislatura actual. Desde la XVI legislatura, la alternativa pasa a ser una media del 10 % de los votos válidos emitidos en las circunscripciones donde se obtuvo representación o el 3 % de los votos válidos nacionales. En ningún caso pueden constituir grupo separado quienes pertenezcan a un mismo partido. En el Senado se requieren al menos 10 Senadores. La Junta de Portavoces se reúne bajo la presidencia del Presidente de la Cámara.',
    summary: 'Mesa, umbrales de los grupos parlamentarios y su reforma de 2026, y Junta de Portavoces.',
    order_index: 8,
  },
  {
    id: 'chunk_tema5g_9',
    topic_id: TOPIC,
    page_number: 9,
    article_reference: 'Arts. 135 y 150.2 CE (BOE-A-1978-31229)',
    raw_text:
      'Todas las Administraciones Públicas adecuarán sus actuaciones a la estabilidad presupuestaria. El Estado y las Comunidades Autónomas no podrán incurrir en un déficit estructural que supere los márgenes de la Unión Europea y una ley orgánica fijará el máximo permitido en relación con el PIB; las Entidades Locales presentarán equilibrio presupuestario. Estado y Comunidades habrán de estar autorizados por ley para emitir deuda pública o contraer crédito. Los límites solo podrán superarse por catástrofes naturales, recesión económica o emergencias extraordinarias que escapen al control del Estado, apreciadas por mayoría absoluta del Congreso. El Estado podrá transferir o delegar en las Comunidades Autónomas, mediante ley orgánica, facultades susceptibles por su propia naturaleza, con transferencia de medios financieros y reserva de control.',
    summary: 'Estabilidad presupuestaria y deuda (art. 135 CE) y leyes de transferencia (art. 150.2 CE).',
    order_index: 9,
  },
  {
    id: 'chunk_tema5g_10',
    topic_id: TOPIC,
    page_number: 10,
    article_reference: 'Reglamentos de las Cámaras; art. 136 CE (BOE-A-1978-31229)',
    raw_text:
      'En la Junta de Portavoces el voto de cada portavoz se pondera según los miembros de su grupo. En el Senado, las Comisiones Permanentes Legislativas son la Comisión General de las Comunidades Autónomas, la de las Entidades Locales y las que apruebe el Pleno al inicio de la legislatura por mayoría absoluta; las no legislativas se constituyen en virtud de una disposición legal; las de Investigación o Especiales, para un objetivo determinado. El Tribunal de Cuentas es el supremo órgano fiscalizador de las cuentas y de la gestión económica del Estado y del sector público, depende directamente de las Cortes Generales y actúa por delegación de ellas; sus miembros gozan de la misma independencia e inamovilidad y de las mismas incompatibilidades que los Jueces.',
    summary: 'Voto ponderado, Comisiones Permanentes del Senado y Tribunal de Cuentas.',
    order_index: 10,
  },
  {
    id: 'chunk_tema5g_11',
    topic_id: TOPIC,
    page_number: 11,
    article_reference: 'Arts. 87-92 CE (BOE-A-1978-31229); Reglamentos de las Cámaras',
    raw_text:
      'El proyecto de ley es iniciativa exclusiva del Gobierno, aprobado en Consejo de Ministros. La proposición corresponde al Congreso (un diputado y catorce firmas más), al Senado (25 senadores o un grupo, suscrito por todos si agrupa varias organizaciones), a las Asambleas autonómicas (solicitar un proyecto o remitir una proposición delegando a un máximo de tres miembros) y a la iniciativa popular (no menos de 500.000 firmas acreditadas; no procede en ley orgánica, tributarias, internacionales ni prerrogativa de gracia). Aprobado por el Congreso, el Senado dispone de dos meses (20 días naturales si es urgente) para vetar por mayoría absoluta o enmendar por mensaje motivado; el Congreso supera el veto por mayoría absoluta o por mayoría simple tras dos meses y se pronuncia sobre las enmiendas por mayoría simple. El Rey sanciona en quince días; la vigencia general nace a los veinte días de la publicación oficial salvo otra cosa. El referéndum consultivo lo convoca el Rey a propuesta del Presidente del Gobierno, previa autorización del Congreso.',
    summary: 'Iniciativa legislativa, tramitación bicameral, sanción, vigencia y referéndum consultivo.',
    order_index: 11,
  },
  {
    id: 'chunk_tema5g_12',
    topic_id: TOPIC,
    page_number: 12,
    article_reference: 'Arts. 81-83 y 86 CE (BOE-A-1978-31229)',
    raw_text:
      'Son leyes orgánicas las relativas al desarrollo de los derechos fundamentales y las libertades públicas, las que aprueben los Estatutos de Autonomía y el régimen electoral general y las demás previstas en la Constitución; su aprobación, modificación o derogación exige mayoría absoluta del Congreso en votación final sobre el conjunto. Por exclusión, el resto son leyes ordinarias por mayoría simple. El decreto‑ley exige extraordinaria y urgente necesidad, no puede afectar a las instituciones básicas del Estado, a los derechos del Título I, al régimen autonómico ni al Derecho electoral general, y el Congreso lo convalida o deroga en treinta días, pudiendo tramitarse como proyecto urgente. La delegación legislativa recae sobre materias determinadas no orgánicas, de forma expresa, concreta y con plazo, sin subdelegación; la ley de bases delimita objeto, alcance y principios para textos articulados y no puede autorizar su propia modificación ni la retroactividad (art. 83); la ley ordinaria autoriza refundiciones precisando el ámbito y si cabe regularizar, aclarar y armonizar.',
    summary: 'Ley orgánica y ordinaria, decreto‑ley y delegación legislativa (bases y refundición).',
    order_index: 12,
  },
  {
    id: 'chunk_tema5g_13',
    topic_id: TOPIC,
    page_number: 13,
    article_reference: 'Arts. 93-96 CE (BOE-A-1978-31229)',
    raw_text:
      'Mediante ley orgánica se puede autorizar la cesión del ejercicio de competencias constitucionales a una organización o institución internacional. La previa autorización de las Cortes es necesaria para tratados políticos, militares, que afecten a la integridad territorial o a los derechos fundamentales, que impliquen obligaciones financieras para la Hacienda Pública o que supongan modificación o derogación de una ley o exijan medidas legislativas. Un tratado con estipulaciones contrarias a la Constitución exige previa revisión constitucional, que el Gobierno o cualquiera de las Cámaras puede requerir al Tribunal Constitucional. Los tratados publicados oficialmente forman parte del ordenamiento interno y solo se derogan, modifican o suspenden en la forma prevista en los propios tratados o según las normas generales del Derecho internacional.',
    summary: 'Cesión de competencias, autorización previa, revisión previa e integración de los tratados.',
    order_index: 13,
  },
  {
    id: 'chunk_tema5g_14',
    topic_id: TOPIC,
    page_number: 14,
    article_reference: 'Art. 54 CE (BOE-A-1978-31229); LO 3/1981 (internal-source)',
    raw_text:
      'El Defensor del Pueblo es el alto comisionado de las Cortes Generales para la defensa de los derechos del Título I, pudiendo supervisar la actividad de la Administración y dando cuenta a las Cortes. Puede ser cualquier español mayor de edad en pleno disfrute de sus derechos civiles y políticos; lo eligen las Cortes por tres quintos de cada Cámara por cinco años, con segunda propuesta de la Comisión Mixta en un mes si no hay mayoría (tres quintos del Congreso y mayoría absoluta del Senado). Propone a dos Adjuntos, Primero y Segundo, con el mismo procedimiento y requisitos. Cesa por renuncia, expiración del plazo, muerte o incapacidad sobrevenida, notoria negligencia o condena firme por delito doloso; la vacante la declara el Presidente del Congreso y los Adjuntos actúan interinamente por su orden.',
    summary: 'Naturaleza, requisitos, elección, segunda votación, Adjuntos, cese y vacante del Defensor.',
    order_index: 14,
  },
  {
    id: 'chunk_tema5g_15',
    topic_id: TOPIC,
    page_number: 15,
    article_reference: 'LO 3/1981 (internal-source)',
    raw_text:
      'El Defensor no está sujeto a mandato imperativo ni recibe instrucciones, con autonomía según su criterio; goza de inviolabilidad por opiniones y actos del ejercicio y, fuera de ellos, solo puede ser detenido en flagrante delito, con fuero en la Sala de lo Penal del Tribunal Supremo. Son incompatibles el mandato representativo, el cargo político, el servicio activo, la afiliación o dirección partidaria y sindical, las carreras judicial y fiscal y toda actividad profesional; debe cesar en diez días naturales desde el nombramiento y antes de la posesión, y la incompatibilidad sobrevenida equivale a renuncia. Pueden quejarse las personas con interés legítimo y solicitar su intervención, por escrito motivado, parlamentarios, comisiones y la Comisión Mixta; ninguna autoridad administrativa puede quejarse en asuntos de su competencia. La queja va firmada e identificada, razonada y en un año desde el conocimiento, con actuaciones gratuitas; no examina asuntos pendientes de resolución judicial y los rechazos son obligatorios para las anónimas y potestativos para mala fe o falta de fundamento. Admitida, pide informe en quince días naturales ampliables; el auxilio público es preferente y urgente, con acceso documental salvo documentos reservados acordados por el Consejo de Ministros con certificación. Sus formulaciones (advertencias, recomendaciones, recordatorios y sugerencias) obtienen respuesta escrita en un mes máximo y no son vinculantes; está legitimado para inconstitucionalidad y amparo, informa anualmente a las Cortes y extraordinariamente por gravedad o urgencia a las Diputaciones Permanentes, con publicación de ambos informes.',
    summary: 'Prerrogativas, incompatibilidades y procedimiento completo de la queja ante el Defensor.',
    order_index: 15,
  },
];

export const seedClustersTema5General: Cluster[] = [
  {
    id: 'cluster_t5g_cortes_mandato',
    topic_id: TOPIC,
    name: 'Cortes Generales y mandato parlamentario',
    type: 'institutional',
    priority: 'critical',
    description:
      'Composición y competencias del art. 66 CE, inviolabilidad, prohibición de pertenencia simultánea a ambas Cámaras, incompatibilidad del acta autonómica con el escaño de diputado, prohibición de mandato imperativo, voto personal e indelegable y reuniones sin convocatoria reglamentaria.',
  },
  {
    id: 'cluster_t5g_congreso',
    topic_id: TOPIC,
    name: 'Congreso de los Diputados: composición y elección',
    type: 'procedural',
    priority: 'critical',
    description:
      'Marco constitucional de 300 a 400 Diputados y cifra legal de 350, circunscripción provincial, Ceuta y Melilla, duración y terminación del mandato, plazos electorales, campaña, paridad de las candidaturas y barrera del 3 %.',
  },
  {
    id: 'cluster_t5g_senado',
    topic_id: TOPIC,
    name: 'Senado: representación territorial',
    type: 'institutional',
    priority: 'critical',
    description:
      'Cuatro Senadores por provincia, tres en islas mayores y uno en menores, dos en Ceuta y Melilla, designación autonómica de uno más por millón de habitantes y matiz de eficacia diferida de la reforma de Ibiza y Formentera de 2026.',
  },
  {
    id: 'cluster_t5g_sufragio_inelegibilidad',
    topic_id: TOPIC,
    name: 'Sufragio, inelegibilidad e incompatibilidad',
    type: 'classification',
    priority: 'critical',
    description:
      'Privación del sufragio por sentencia firme, ejercicio personal y prohibición de doble voto, reserva del art. 70 CE, catálogo del art. 6 LOREG —con el matiz de los Ministros y Secretarios de Estado—, condenas con sentencia no firme y conversión de inelegibilidad en incompatibilidad.',
  },
  {
    id: 'cluster_t5g_perdida_prerrogativas',
    topic_id: TOPIC,
    name: 'Pérdida de la condición y prerrogativas',
    type: 'classification',
    priority: 'critical',
    description:
      'Causas de pérdida de la condición de Diputado y Senador e inviolabilidad, inmunidad, suplicatorio y fuero del art. 71 CE.',
  },
  {
    id: 'cluster_t5g_funcionamiento',
    topic_id: TOPIC,
    name: 'Funcionamiento de las Cámaras',
    type: 'procedural',
    priority: 'critical',
    description:
      'Autonomía reglamentaria, sesiones ordinarias y extraordinarias, decisiones del art. 74.2 CE, Pleno y Comisiones, materias no delegables, peticiones, Diputación Permanente y régimen de acuerdos.',
  },
  {
    id: 'cluster_t5g_funciones',
    topic_id: TOPIC,
    name: 'Funciones legislativas, de control y presupuestarias',
    type: 'procedural',
    priority: 'critical',
    description:
      'Delegación legislativa en el Gobierno, control parlamentario de los decretos-leyes, elección del Presidente del Gobierno, moción de censura y cuestión de confianza, estados de excepción, régimen de los Presupuestos Generales del Estado, estabilidad presupuestaria y deuda del art. 135 CE y leyes de transferencia del art. 150.2 CE.',
  },
  {
    id: 'cluster_t5g_organos_grupos',
    topic_id: TOPIC,
    name: 'Órganos internos y grupos parlamentarios',
    type: 'institutional',
    priority: 'high',
    description:
      'Composición de las Mesas y umbrales de constitución de los grupos parlamentarios en el Congreso, con el antes y el después de la reforma del Reglamento de 2026, Junta de Portavoces y su voto ponderado.',
  },
  {
    id: 'cluster_t5g_comisiones_tcuentas',
    topic_id: TOPIC,
    name: 'Comisiones Permanentes del Senado y Tribunal de Cuentas',
    type: 'institutional',
    priority: 'high',
    description:
      'Comisiones Permanentes Legislativas del Senado (las dos generales y las aprobadas al inicio de la legislatura por mayoría absoluta), no legislativas (disposición legal) y de Investigación o Especiales (objetivo determinado); Tribunal de Cuentas como supremo órgano fiscalizador dependiente de las Cortes, por delegación, con la independencia, inamovilidad e incompatibilidades de los Jueces (art. 136 CE).',
  },
  {
    id: 'cluster_t5g_elaboracion_leyes',
    topic_id: TOPIC,
    name: 'Elaboración de las leyes: iniciativa, tramitación y normas con rango de ley',
    type: 'procedural',
    priority: 'critical',
    description:
      'Proyecto exclusivo del Gobierno frente a las proposiciones del Congreso, el Senado, las Asambleas autonómicas y la iniciativa popular (500.000 firmas y exclusiones); veto y enmiendas del Senado con sus plazos y mayorías; sanción y vigencia; reserva de ley orgánica y su mayoría frente a la ley ordinaria; límites y control del decreto‑ley; delegación legislativa (bases y refundición, requisitos y límites del art. 82 CE y vedas del art. 83 CE); y referéndum consultivo del art. 92 CE.',
  },
  {
    id: 'cluster_t5g_tratados',
    topic_id: TOPIC,
    name: 'Tratados internacionales',
    type: 'institutional',
    priority: 'critical',
    description:
      'Cesión de competencias a organizaciones internacionales por ley orgánica (art. 93 CE); autorización previa de las Cortes en los cinco supuestos del art. 94.1 CE; previa revisión constitucional y requerimiento al Tribunal Constitucional del art. 95 CE; e integración y fuerza pasiva de los tratados publicados del art. 96.1 CE (forma del tratado o Derecho internacional general, nunca la Constitución como vía de derogación).',
  },
  {
    id: 'cluster_t5g_defensor',
    topic_id: TOPIC,
    name: 'Defensor del Pueblo',
    type: 'institutional',
    priority: 'critical',
    description:
      'Alto comisionado de las Cortes (art. 54 CE) y LO 3/1981 internal-source: requisitos, elección por tres quintos y segunda votación, Adjuntos propuestos por el titular con idéntico procedimiento, cese y vacante con interinidad, autonomía e inviolabilidad con fuero, incompatibilidades y su plazo de cese, legitimación y forma de la queja, pendencia judicial, rechazo obligatorio y potestativo, instrucción e informe en quince días, auxilio preferente con acceso documental, formulaciones no vinculantes con respuesta en un mes, legitimación constitucional e informes anual y extraordinario.',
  },
];

export const seedConfusionPairsTema5General: ConfusionPair[] = [
  {
    id: 'pair_t5g_autonomica_congreso_vs_senado',
    topic_id: TOPIC,
    concept_a: 'Acta de Asamblea autonómica + Diputado al Congreso',
    concept_b: 'Acta de Asamblea autonómica + Senador',
    discriminating_cue:
      'El art. 67.1 CE prohíbe expresamente acumular el acta de una Asamblea de Comunidad Autónoma con la de Diputado al Congreso; no prohíbe la acumulación con la de Senador.',
    common_trap:
      'Generalizar la prohibición a las dos Cámaras o invertirla y permitirla solo en el Congreso.',
    legal_basis_a: 'Art. 67.1 CE',
    legal_basis_b: 'Art. 67.1 CE',
    severity: 'critical',
    status: 'validated',
  },
  {
    id: 'pair_t5g_perdida_diputado_vs_senador',
    topic_id: TOPIC,
    concept_a: 'Pérdida de la condición de Diputado',
    concept_b: 'Pérdida de la condición de Senador',
    discriminating_cue:
      'La pérdida de Diputado comprende cuatro causas; la de Senador añade la condena a inhabilitación absoluta o especial, la pérdida de los requisitos generales de elegibilidad y las causas de incompatibilidad.',
    common_trap:
      'Atribuir al Congreso las causas propias del Senado o afirmar que ambas listas son idénticas sin matiz.',
    legal_basis_a: 'Reglamento del Congreso y arts. 66-68 CE',
    legal_basis_b: 'Reglamento del Senado, art. 18, y arts. 66-69 CE',
    severity: 'high',
    status: 'validated',
  },
  {
    id: 'pair_t5g_delegacion_vs_decreto_ley',
    topic_id: TOPIC,
    concept_a: 'Delegación legislativa en el Gobierno',
    concept_b: 'Decreto-ley del Gobierno',
    discriminating_cue:
      'En la delegación son las Cortes Generales, en plural, las que ceden su potestad por ley de bases o ley ordinaria; en el decreto-ley es el Gobierno quien actúa por urgencia y el Congreso quien después controla la convalidación o derogación.',
    common_trap:
      'Decir que el decreto-ley es una delegación de las Cortes o que el Senado convalida los decretos-leyes.',
    legal_basis_a: 'Arts. 82 y 134 CE',
    legal_basis_b: 'Art. 86 CE',
    severity: 'critical',
    status: 'validated',
  },
  {
    id: 'pair_t5g_mocion_vs_confianza',
    topic_id: TOPIC,
    concept_a: 'Moción de censura',
    concept_b: 'Cuestión de confianza',
    discriminating_cue:
      'La moción de censura la presentan los diputados de la oposición para hacer caer al Gobierno; la cuestión de confianza la plantea el Presidente del Gobierno para verificar que conserva el apoyo suficiente.',
    common_trap: 'Intercambiar quién toma la iniciativa en una y otra figura.',
    legal_basis_a: 'Art. 100 CE',
    legal_basis_b: 'Art. 101 CE',
    severity: 'critical',
    status: 'validated',
  },
  {
    id: 'pair_t5g_grupos_antes_vs_despues',
    topic_id: TOPIC,
    concept_a: 'Régimen de grupos parlamentarios hasta el fin de la legislatura actual',
    concept_b: 'Régimen desde la XVI legislatura',
    discriminating_cue:
      'Se mantienen los 15 diputados y los 5 escaños, pero el 15 % de los votos de las circunscripciones presentadas o el 5 % nacional pasa a ser una media del 10 % en las circunscripciones con representación o el 3 % nacional.',
    common_trap:
      'Aplicar el régimen nuevo a la legislatura en curso o creer que solo cambia el número mínimo de diputados.',
    legal_basis_a: 'Reglamento del Congreso, art. 23.1 (redacción anterior)',
    legal_basis_b: 'Reforma del Reglamento del Congreso de 23-07-2026, BOE-A-2026-16353',
    severity: 'critical',
    status: 'validated',
  },
  {
    id: 'pair_t5g_permanentes_vs_especiales',
    topic_id: TOPIC,
    concept_a: 'Comisión Permanente no Legislativa del Senado',
    concept_b: 'Comisión de Investigación o Especial del Senado',
    discriminating_cue:
      'La no legislativa debe constituirse en virtud de una disposición legal para asuntos fuera de las legislativas; la especial se crea para un objetivo determinado no asignado a ningún órgano permanente.',
    common_trap:
      'Confundir el origen legal de la no legislativa con la finalidad puntual de la especial, o atribuir a ambas la aprobación inicial por mayoría absoluta.',
    legal_basis_a: 'Reglamento del Senado, Comisiones Permanentes no Legislativas',
    legal_basis_b: 'Reglamento del Senado, Comisiones de Investigación o Especiales',
    severity: 'high',
    status: 'validated',
  },
  {
    id: 'pair_t5g_proyecto_vs_proposicion',
    topic_id: TOPIC,
    concept_a: 'Proyecto de ley (iniciativa del Gobierno)',
    concept_b: 'Proposición de ley (iniciativa parlamentaria, autonómica o popular)',
    discriminating_cue:
      'El proyecto lo aprueba el Gobierno en Consejo de Ministros y lo somete al Congreso; la proposición la impulsan diputados o senadores, una Asamblea autonómica o la ciudadanía con firmas acreditadas.',
    common_trap:
      'Exigir aprobación en Consejo de Ministros para una proposición, o presentar como proposición un texto gubernamental ya aprobado por el Ejecutivo.',
    legal_basis_a: 'Arts. 87.1 y 88 CE',
    legal_basis_b: 'Arts. 87.2 y 87.3 CE; Reglamentos de las Cámaras',
    severity: 'critical',
    status: 'validated',
  },
  {
    id: 'pair_t5g_iniciativa_congreso_vs_senado',
    topic_id: TOPIC,
    concept_a: 'Proposición en el Congreso',
    concept_b: 'Proposición en el Senado',
    discriminating_cue:
      'En el Congreso la firma un diputado con catorce miembros más; en el Senado la impulsan veinticinco senadores o un grupo parlamentario, suscrito por todos sus senadores si agrupa a varias organizaciones.',
    common_trap:
      'Trasladar el uno más catorce de la Cámara Baja a la Alta o exigir en el Congreso la alternativa de un grupo completo.',
    legal_basis_a: 'Reglamento del Congreso, proposiciones de ley',
    legal_basis_b: 'Reglamento del Senado, proposiciones de ley',
    severity: 'high',
    status: 'validated',
  },
  {
    id: 'pair_t5g_veto_vs_enmiendas',
    topic_id: TOPIC,
    concept_a: 'Veto del Senado',
    concept_b: 'Enmiendas del Senado',
    discriminating_cue:
      'El veto, aprobado por mayoría absoluta mediante mensaje motivado, exige para ser superado la ratificación del Congreso por mayoría absoluta o por mayoría simple tras dos meses; las enmiendas solo requieren que el Congreso se pronuncie aceptándolas o no por mayoría simple.',
    common_trap:
      'Aplicar a las enmiendas la mayoría absoluta y el plazo de dos meses del veto, o rebajar el veto a una mayoría simple inmediata.',
    legal_basis_a: 'Art. 90.2 CE (veto)',
    legal_basis_b: 'Art. 90.2 CE (enmiendas)',
    severity: 'critical',
    status: 'validated',
  },
  {
    id: 'pair_t5g_org_vs_ordinaria',
    topic_id: TOPIC,
    concept_a: 'Ley orgánica',
    concept_b: 'Ley ordinaria',
    discriminating_cue:
      'La orgánica tiene reserva de materia del art. 81.1 CE y exige mayoría absoluta del Congreso en votación final sobre el conjunto; la ordinaria cubre el resto de materias por mayoría simple.',
    common_trap:
      'Votar la orgánica por mayorías parciales simples o exigir mayoría absoluta final para una ley ordinaria.',
    legal_basis_a: 'Art. 81 CE',
    legal_basis_b: 'Arts. 79.2 y 81 CE',
    severity: 'critical',
    status: 'validated',
  },
  {
    id: 'pair_t5g_bases_vs_refundido',
    topic_id: TOPIC,
    concept_a: 'Ley de bases → texto articulado',
    concept_b: 'Ley ordinaria → texto refundido',
    discriminating_cue:
      'La ley de bases delimita objeto, alcance, principios y criterios para formar un texto articulado nuevo; la ley ordinaria autoriza refundir varios textos en uno precisando el ámbito y si cabe regularizar, aclarar y armonizar.',
    common_trap:
      'Pedir a la ley de bases que una textos previos o a la de refundición que fije principios para un articulado nuevo.',
    legal_basis_a: 'Art. 82.2 y 82.4 CE',
    legal_basis_b: 'Art. 82.2 y 82.5 CE',
    severity: 'critical',
    status: 'validated',
  },
  {
    id: 'pair_t5g_titular_vs_adjuntos',
    topic_id: TOPIC,
    concept_a: 'Defensor del Pueblo (titular)',
    concept_b: 'Adjuntos Primero y Segundo',
    discriminating_cue:
      'Al titular lo eligen las Cortes por tres quintos de cada Cámara; a los Adjuntos los propone el propio Defensor, siendo idénticos por lo demás el procedimiento, las mayorías, los requisitos y la publicación.',
    common_trap:
      'Atribuir la propuesta de los Adjuntos a las Cortes, al Gobierno o al Rey, o eximirles del procedimiento reforzado.',
    legal_basis_a: 'LO 3/1981, Defensor del Pueblo (elección)',
    legal_basis_b: 'LO 3/1981, Defensor del Pueblo y Adjuntos',
    severity: 'high',
    status: 'validated',
  },
  {
    id: 'pair_t5g_rechazo_obligatorio_vs_facultativo',
    topic_id: TOPIC,
    concept_a: 'Rechazo obligatorio de quejas',
    concept_b: 'Rechazo potestativo de quejas',
    discriminating_cue:
      'Las quejas anónimas se rechazan siempre; la Defensoría podrá rechazar las de mala fe, carencia de fundamento, inexistencia de pretensión o perjuicio legítimo a un tercero.',
    common_trap:
      'Hacer facultativo el rechazo de las anónimas u obligatorio el de las infundadas, o investigar siempre la mala fe a fondo.',
    legal_basis_a: 'LO 3/1981, Defensor del Pueblo (rechazo obligatorio)',
    legal_basis_b: 'LO 3/1981, Defensor del Pueblo (rechazo potestativo)',
    severity: 'high',
    status: 'validated',
  },
];

export const seedAtomsTema5General: Atom[] = [
  {
    id: 'atom-t5g-1',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'Las Cortes Generales representan al pueblo español, están formadas por el Congreso y el Senado, ejercen la potestad legislativa, aprueban sus Presupuestos, controlan la acción del Gobierno y son inviolables.',
    legal_basis: 'Art. 66 CE',
    cluster_id: 'cluster_t5g_cortes_mandato',
    tags: ['cortes_generales', 'inviolabilidad', 'potestad_legislativa'],
    difficulty: 1,
    status: 'validated',
  },
  {
    id: 'atom-t5g-2',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'Nadie puede ser miembro de las dos Cámaras simultáneamente ni acumular el acta de una Asamblea de Comunidad Autónoma con la de Diputado al Congreso; esta última acumulación sí es posible con la de Senador.',
    legal_basis: 'Art. 67.1 CE',
    cluster_id: 'cluster_t5g_cortes_mandato',
    confusion_pair_id: 'pair_t5g_autonomica_congreso_vs_senado',
    tags: ['doble_escaño', 'acta_autonomica', 'congreso', 'senado'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t5g-3',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'Los miembros de las Cortes no están ligados por mandato imperativo, su voto es personal e indelegable y las reuniones sin convocatoria reglamentaria no vinculan a las Cámaras.',
    legal_basis: 'Arts. 67.2, 67.3 y 79.3 CE',
    cluster_id: 'cluster_t5g_cortes_mandato',
    tags: ['mandato_imperativo', 'voto_personal', 'convocatoria'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t5g-4',
    topic_id: TOPIC,
    atom_type: 'number',
    text: 'El Congreso se compone de entre 300 y 400 Diputados; la LOREG fija 350, con un mínimo inicial de dos por provincia y uno para Ceuta y para Melilla.',
    legal_basis: 'Art. 68.1 y 68.2 CE; LOREG, art. 162',
    cluster_id: 'cluster_t5g_congreso',
    tags: ['350', 'circunscripcion', 'ceuta_melilla'],
    difficulty: 1,
    status: 'validated',
  },
  {
    id: 'atom-t5g-5',
    topic_id: TOPIC,
    atom_type: 'procedure',
    text: 'Las elecciones al Congreso se celebran entre 30 y 60 días desde la terminación del mandato y el Congreso electo debe convocarse dentro de los 25 días siguientes a los comicios.',
    legal_basis: 'Art. 68.6 CE',
    cluster_id: 'cluster_t5g_congreso',
    tags: ['plazos', 'dias_naturales', 'convocatoria'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t5g-6',
    topic_id: TOPIC,
    atom_type: 'number',
    text: 'La campaña electoral comienza el día 38.º posterior a la convocatoria, dura 15 días y termina a las cero horas del día inmediatamente anterior a la votación.',
    legal_basis: 'LOREG, art. 51',
    cluster_id: 'cluster_t5g_congreso',
    tags: ['campaña', 'dia_38', 'reflexion'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t5g-7',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'Las candidaturas al Congreso deben tener composición paritaria y alternancia por sexo; no se tienen en cuenta las que no alcancen el 3 % de los votos válidos emitidos en la circunscripción.',
    legal_basis: 'LOREG, arts. 44 bis y 163.1.a',
    cluster_id: 'cluster_t5g_congreso',
    tags: ['paridad', 'barrera_3_por_ciento'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t5g-8',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'El Senado es la Cámara de representación territorial: cuatro Senadores por provincia, tres en cada isla mayor, uno en cada isla menor y dos en Ceuta y en Melilla.',
    legal_basis: 'Art. 69.1 a 69.4 CE',
    cluster_id: 'cluster_t5g_senado',
    tags: ['territorialidad', 'islas', 'ceuta_melilla'],
    difficulty: 1,
    status: 'validated',
  },
  {
    id: 'atom-t5g-9',
    topic_id: TOPIC,
    atom_type: 'procedure',
    text: 'Las Comunidades Autónomas designan un Senador y otro más por cada millón de habitantes, por su Asamblea legislativa o, en su defecto, por el órgano colegiado superior.',
    legal_basis: 'Art. 69.5 CE',
    cluster_id: 'cluster_t5g_senado',
    tags: ['designacion_autonomica', 'millon_habitantes'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t5g-10',
    topic_id: TOPIC,
    atom_type: 'exception',
    text: 'La reforma del art. 69.3 CE de 2026 reconoce una circunscripción propia a Ibiza y otra a Formentera, pero su disposición transitoria única difiere la eficacia a las primeras elecciones al Senado convocadas tras su entrada en vigor.',
    legal_basis: 'BOE-A-2026-10881 y BOE-A-2026-14329',
    cluster_id: 'cluster_t5g_senado',
    tags: ['ibiza', 'formentera', 'rigor_boe'],
    difficulty: 3,
    status: 'validated',
  },
  {
    id: 'atom-t5g-11',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'Carecen de sufragio los condenados por sentencia judicial firme a privación del derecho de sufragio durante el tiempo de su cumplimiento; el voto se ejerce personalmente y nadie puede votar más de una vez ni revelar su voto.',
    legal_basis: 'LOREG, arts. 3.1.a, 4 y 5',
    cluster_id: 'cluster_t5g_sufragio_inelegibilidad',
    tags: ['sufragio_pasivo', 'voto_personal', 'sentencia_firme'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t5g-12',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'La ley electoral determina las inelegibilidades e incompatibilidades de Diputados y Senadores, comprendiendo a los componentes del Tribunal Constitucional, altos cargos —excepto los miembros del Gobierno—, Defensor del Pueblo, Jueces y Fiscales en activo, militares y miembros de las Juntas Electorales.',
    legal_basis: 'Art. 70 CE',
    cluster_id: 'cluster_t5g_sufragio_inelegibilidad',
    tags: ['reserva_constitucional', 'control_judicial'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t5g-13',
    topic_id: TOPIC,
    atom_type: 'exception',
    text: 'El art. 6.1.f LOREG declara inelegibles a los Subsecretarios, Secretarios generales y Directores generales de los Departamentos Ministeriales y equiparados, pero no a los Ministros ni a los Secretarios de Estado.',
    legal_basis: 'LOREG, art. 6.1.f; art. 70.1.b CE',
    cluster_id: 'cluster_t5g_sufragio_inelegibilidad',
    tags: ['altos_cargos', 'ministros', 'rigor_boe'],
    difficulty: 3,
    status: 'validated',
  },
  {
    id: 'atom-t5g-14',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'Son inelegibles los condenados por sentencia firme a pena privativa de libertad y, aunque la sentencia no sea firme, los condenados por rebelión, terrorismo, contra la Administración Pública o contra las Instituciones del Estado con inhabilitación o suspensión; las causas de inelegibilidad lo son también de incompatibilidad.',
    legal_basis: 'LOREG, arts. 6.2 y 6.4',
    cluster_id: 'cluster_t5g_sufragio_inelegibilidad',
    tags: ['condena', 'rebelion', 'conversion'],
    difficulty: 3,
    status: 'validated',
  },
  {
    id: 'atom-t5g-15',
    topic_id: TOPIC,
    atom_type: 'classification',
    text: 'La pérdida de la condición de Diputado comprende la decisión judicial firme que anule la elección, el fallecimiento o incapacitación judicial firme, la extinción del mandato y la renuncia ante la Mesa del Congreso; la de Senador añade la inhabilitación, la pérdida de requisitos y la incompatibilidad.',
    legal_basis: 'Reglamento del Congreso y Reglamento del Senado, art. 18',
    cluster_id: 'cluster_t5g_perdida_prerrogativas',
    confusion_pair_id: 'pair_t5g_perdida_diputado_vs_senador',
    tags: ['perdida_escaño', 'renuncia', 'incompatibilidad'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t5g-16',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'Diputados y Senadores gozan de inviolabilidad por sus opiniones, de inmunidad durante el mandato con detención solo en flagrante delito, de suplicatorio para ser inculpados o procesados y de fuero ante la Sala de lo Penal del Tribunal Supremo.',
    legal_basis: 'Art. 71 CE',
    cluster_id: 'cluster_t5g_perdida_prerrogativas',
    tags: ['inviolabilidad', 'inmunidad', 'suplicatorio', 'fuero'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t5g-17',
    topic_id: TOPIC,
    atom_type: 'procedure',
    text: 'Cada Cámara aprueba su Reglamento por votación final sobre el total con mayoría absoluta; las sesiones conjuntas las preside el Presidente del Congreso y se rigen por un Reglamento aprobado por mayoría absoluta de cada Cámara.',
    legal_basis: 'Art. 72 CE',
    cluster_id: 'cluster_t5g_funcionamiento',
    tags: ['autonomia_reglamentaria', 'sesiones_conjuntas'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t5g-18',
    topic_id: TOPIC,
    atom_type: 'number',
    text: 'Los períodos ordinarios de sesiones son septiembre-diciembre y febrero-junio; las extraordinarias se convocan a petición del Gobierno, de la Diputación Permanente o por mayoría absoluta de los miembros de cualquiera de las Cámaras.',
    legal_basis: 'Art. 73 CE',
    cluster_id: 'cluster_t5g_funcionamiento',
    tags: ['sesiones', 'cualquiera_camara', 'rigor_boe'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t5g-19',
    topic_id: TOPIC,
    atom_type: 'procedure',
    text: 'Las decisiones de los arts. 94.1, 145.2 y 158.2 CE se adoptan por mayoría de cada Cámara; se inician por el Congreso los tratados y por el Senado los convenios autonómicos y el Fondo de Compensación Interterritorial, con Comisión Mixta y decisión final del Congreso por mayoría absoluta.',
    legal_basis: 'Art. 74.2 CE',
    cluster_id: 'cluster_t5g_funcionamiento',
    tags: ['comision_mixta', 'mayoria', 'fci'],
    difficulty: 3,
    status: 'validated',
  },
  {
    id: 'atom-t5g-20',
    topic_id: TOPIC,
    atom_type: 'exception',
    text: 'No pueden delegarse en Comisiones Legislativas Permanentes la reforma constitucional, las cuestiones internacionales, las leyes orgánicas y de bases ni los Presupuestos Generales del Estado.',
    legal_basis: 'Art. 75.3 CE',
    cluster_id: 'cluster_t5g_funcionamiento',
    tags: ['pleno', 'comisiones', 'materias_excluidas'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t5g-21',
    topic_id: TOPIC,
    atom_type: 'legal_effect',
    text: 'Las peticiones a las Cámaras son siempre escritas y el Gobierno está obligado a explicarse sobre su contenido, no a cumplir lo solicitado; la Diputación Permanente tiene al menos 21 miembros y continúa hasta la constitución de las nuevas Cortes.',
    legal_basis: 'Arts. 77 y 78 CE',
    cluster_id: 'cluster_t5g_funcionamiento',
    tags: ['peticiones', 'diputacion_permanente'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t5g-22',
    topic_id: TOPIC,
    atom_type: 'procedure',
    text: 'Los acuerdos de las Cámaras requieren asistencia de la mayoría de sus miembros y se aprueban por mayoría de los presentes; el voto es personal e indelegable y el Pleno es público salvo acuerdo en contrario por mayoría absoluta o según el Reglamento.',
    legal_basis: 'Arts. 79 y 80 CE',
    cluster_id: 'cluster_t5g_funcionamiento',
    tags: ['quorum', 'publicidad', 'voto'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t5g-23',
    topic_id: TOPIC,
    atom_type: 'exception',
    text: 'La delegación legislativa la otorgan las Cortes Generales por ley de bases para textos articulados o por ley ordinaria para textos refundidos; el decreto-ley lo dicta el Gobierno y el Congreso se pronuncia sobre su convalidación o derogación.',
    legal_basis: 'Arts. 82, 86 y 134 CE',
    cluster_id: 'cluster_t5g_funciones',
    confusion_pair_id: 'pair_t5g_delegacion_vs_decreto_ley',
    tags: ['ley_de_bases', 'texto_refundido', 'decreto_ley'],
    difficulty: 3,
    status: 'validated',
  },
  {
    id: 'atom-t5g-24',
    topic_id: TOPIC,
    atom_type: 'classification',
    text: 'Corresponde al Congreso elegir al Presidente del Gobierno; la moción de censura la presentan los diputados de la oposición y la cuestión de confianza la plantea el propio Presidente.',
    legal_basis: 'Arts. 99, 100 y 101 CE',
    cluster_id: 'cluster_t5g_funciones',
    confusion_pair_id: 'pair_t5g_mocion_vs_confianza',
    tags: ['investidura', 'mocion', 'confianza'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t5g-25',
    topic_id: TOPIC,
    atom_type: 'legal_effect',
    text: 'Los Presupuestos Generales los elabora el Gobierno y las Cortes los examinan, enmiendan y aprueban; son anuales, no pueden crear tributos, pueden modificarlos si una ley sustantiva lo prevé y se prorrogan automáticamente si no se aprueban antes del ejercicio.',
    legal_basis: 'Art. 134 CE',
    cluster_id: 'cluster_t5g_funciones',
    tags: ['pge', 'tributos', 'prorroga'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t5g-26',
    topic_id: TOPIC,
    atom_type: 'number',
    text: 'En el Congreso se requieren al menos 15 diputados para grupo parlamentario, o 5 escaños más el 15 % de los votos de las circunscripciones presentadas o el 5 % nacional hasta el fin de la legislatura actual; desde la XVI legislatura la alternativa es una media del 10 % o el 3 % nacional.',
    legal_basis: 'Reglamento del Congreso, art. 23.1; BOE-A-2026-16353',
    cluster_id: 'cluster_t5g_organos_grupos',
    confusion_pair_id: 'pair_t5g_grupos_antes_vs_despues',
    tags: ['grupos', '15_5', '10_3', 'rigor_boe'],
    difficulty: 3,
    status: 'validated',
  },
  {
    id: 'atom-t5g-27',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'Todas las Administraciones se adecuarán a la estabilidad presupuestaria; una ley orgánica fija el déficit estructural máximo del Estado y de las Comunidades Autónomas en relación con el PIB y las Entidades Locales presentarán equilibrio presupuestario.',
    legal_basis: 'Art. 135.1 y 135.2 CE',
    cluster_id: 'cluster_t5g_funciones',
    tags: ['art135', 'estabilidad', 'déficit_estructural', 'equilibrio_local'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t5g-28',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'Los límites de déficit y deuda solo se superan por catástrofes naturales, recesión económica o emergencia extraordinaria que escape al control del Estado, apreciadas por mayoría absoluta del Congreso.',
    legal_basis: 'Art. 135.4 CE',
    cluster_id: 'cluster_t5g_funciones',
    tags: ['art135', 'superación_límites', 'mayoría_absoluta_congreso'],
    difficulty: 3,
    status: 'validated',
  },
  {
    id: 'atom-t5g-29',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'El Estado podrá transferir o delegar en las Comunidades Autónomas, mediante ley orgánica, facultades susceptibles por su propia naturaleza, con transferencia de medios financieros y reserva de control estatal.',
    legal_basis: 'Art. 150.2 CE',
    cluster_id: 'cluster_t5g_funciones',
    tags: ['transferencias', 'ley_orgánica', 'medios_financieros'],
    difficulty: 3,
    status: 'validated',
  },
  {
    id: 'atom-t5g-30',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'Son Comisiones Permanentes no Legislativas del Senado las que deben constituirse en virtud de una disposición legal, y de Investigación o Especiales las creadas para un objetivo determinado no asignado a otro órgano permanente.',
    legal_basis: 'Reglamento del Senado, Comisiones Permanentes',
    cluster_id: 'cluster_t5g_comisiones_tcuentas',
    confusion_pair_id: 'pair_t5g_permanentes_vs_especiales',
    tags: ['comisiones_senado', 'no_legislativas', 'especiales'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t5g-31',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'El Tribunal de Cuentas es el supremo órgano fiscalizador de las cuentas y la gestión económica del Estado y del sector público, depende directamente de las Cortes y actúa por delegación de ellas, con la independencia, inamovilidad e incompatibilidades de los Jueces.',
    legal_basis: 'Art. 136 CE',
    cluster_id: 'cluster_t5g_comisiones_tcuentas',
    tags: ['tribunal_cuentas', 'art136', 'fiscalización'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t5g-32',
    topic_id: TOPIC,
    atom_type: 'definition',
    text: 'El voto de cada portavoz en la Junta de Portavoces se pondera según el número de miembros de su grupo parlamentario.',
    legal_basis: 'Reglamento del Congreso, Junta de Portavoces',
    cluster_id: 'cluster_t5g_organos_grupos',
    tags: ['junta_portavoces', 'voto_ponderado'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t5g-33',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'El proyecto de ley, aprobado por el Consejo de Ministros, es iniciativa exclusiva del Gobierno; la proposición en el Congreso exige un diputado y catorce firmas más y en el Senado veinticinco senadores o un grupo suscrito por todos si agrupa a varias organizaciones.',
    legal_basis: 'Arts. 87.1 y 88 CE; Reglamentos de las Cámaras',
    cluster_id: 'cluster_t5g_elaboracion_leyes',
    confusion_pair_id: 'pair_t5g_iniciativa_congreso_vs_senado',
    tags: ['proyecto', 'proposición', 'iniciativa'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t5g-34',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'La iniciativa popular exige no menos de 500.000 firmas acreditadas y no procede en materias propias de ley orgánica, tributarias o internacionales ni en la prerrogativa de gracia.',
    legal_basis: 'Art. 87.3 CE',
    cluster_id: 'cluster_t5g_elaboracion_leyes',
    tags: ['iniciativa_popular', '500000', 'exclusiones'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t5g-35',
    topic_id: TOPIC,
    atom_type: 'procedure',
    text: 'El Senado veta por mayoría absoluta o enmienda en dos meses (veinte días naturales si hay urgencia); el Congreso supera el veto por mayoría absoluta o simple tras dos meses y decide las enmiendas por mayoría simple.',
    legal_basis: 'Art. 90 CE',
    cluster_id: 'cluster_t5g_elaboracion_leyes',
    confusion_pair_id: 'pair_t5g_veto_vs_enmiendas',
    tags: ['veto', 'enmiendas', 'art90', 'plazos'],
    difficulty: 3,
    status: 'validated',
  },
  {
    id: 'atom-t5g-36',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'Son leyes orgánicas las de derechos fundamentales y libertades públicas, Estatutos y régimen electoral general y las demás previstas en la Constitución, aprobadas por mayoría absoluta del Congreso en votación final sobre el conjunto; el resto son ordinarias por mayoría simple.',
    legal_basis: 'Art. 81 CE',
    cluster_id: 'cluster_t5g_elaboracion_leyes',
    confusion_pair_id: 'pair_t5g_org_vs_ordinaria',
    tags: ['ley_orgánica', 'mayoría_absoluta', 'votación_final'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t5g-37',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'El decreto‑ley por extraordinaria y urgente necesidad no puede afectar a instituciones básicas, derechos del Título I, régimen autonómico ni Derecho electoral general, y el Congreso lo convalida o deroga en treinta días.',
    legal_basis: 'Art. 86 CE',
    cluster_id: 'cluster_t5g_elaboracion_leyes',
    tags: ['decreto_ley', 'límites', 'treinta_días'],
    difficulty: 2,
    status: 'validated',
  },
  {
    id: 'atom-t5g-38',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'La delegación legislativa es expresa, concreta y con plazo, sobre materias no orgánicas y sin subdelegación; la ley de bases delimita objeto, alcance, principios y criterios y no puede autorizar su propia modificación ni la retroactividad.',
    legal_basis: 'Arts. 82 y 83 CE',
    cluster_id: 'cluster_t5g_elaboracion_leyes',
    confusion_pair_id: 'pair_t5g_bases_vs_refundido',
    tags: ['delegación', 'ley_bases', 'art83'],
    difficulty: 3,
    status: 'validated',
  },
  {
    id: 'atom-t5g-39',
    topic_id: TOPIC,
    atom_type: 'condition',
    text: 'La cesión a organismos internacionales exige ley orgánica; cinco tratados exigen autorización previa de las Cortes y uno contrario a la Constitución, revisión previa; publicado el tratado, solo se deroga en su forma o según el Derecho internacional general.',
    legal_basis: 'Arts. 93 a 96 CE',
    cluster_id: 'cluster_t5g_tratados',
    tags: ['tratados', 'autorización_previa', 'revisión_previa', 'fuerza_pasiva'],
    difficulty: 3,
    status: 'validated',
  },
  {
    id: 'atom-t5g-40',
    topic_id: TOPIC,
    atom_type: 'procedure',
    text: 'El Defensor del Pueblo, alto comisionado de las Cortes, es elegido por tres quintos de cada Cámara por cinco años; propone a dos Adjuntos con idéntico procedimiento y cesa por renuncia, expiración, muerte o incapacidad, notoria negligencia o delito doloso firme.',
    legal_basis: 'Art. 54 CE; LO 3/1981',
    cluster_id: 'cluster_t5g_defensor',
    confusion_pair_id: 'pair_t5g_titular_vs_adjuntos',
    tags: ['defensor', 'elección', 'adjuntos', 'internal_source'],
    difficulty: 2,
    status: 'validated',
  },
];

type OptionSpec = { text: string; trap: TrapType; why: string };

type Question = {
  stem: string;
  prompt: string;
  key: 'A' | 'B' | 'C' | 'D';
  correct: { text: string; rule: string };
  distractors: [OptionSpec, OptionSpec, OptionSpec];
  legal: string;
  cluster: string;
  pair?: string;
  difficulty: number;
};

const questionBank: Question[] = [
  // 1-4 — Cortes Generales y mandato
  {
    stem: 'Conforme al artículo 66 CE, ¿cómo se configuran las Cortes Generales y qué competencias se les atribuyen?',
    prompt: 'Atiende a la composición y a las competencias que el precepto atribuye al conjunto de las Cámaras.',
    key: 'A',
    correct: {
      text: 'Son Congreso y Senado, representan al pueblo y ejercen la potestad legislativa, los Presupuestos y el control del Gobierno.',
      rule: 'El art. 66 CE configura las Cortes Generales como representantes del pueblo español, integradas por el Congreso de los Diputados y el Senado, y les atribuye la potestad legislativa del Estado, la aprobación de sus Presupuestos, el control de la acción del Gobierno y las demás competencias que la Constitución les reconoce.',
    },
    distractors: [
      {
        text: 'Son un órgano consultivo del Rey, formado por el Congreso y el Tribunal de Cuentas, con funciones de propuesta legislativa.',
        trap: 'conceptual_merger',
        why: 'El Tribunal de Cuentas no es una de las dos Cámaras y las Cortes no son un órgano consultivo, sino el titular de la potestad legislativa.',
      },
      {
        text: 'Representan a las Comunidades Autónomas y las integran el Senado y la Diputación Permanente, limitándose a aprobar los Presupuestos.',
        trap: 'wrong_competent_body',
        why: 'La Diputación Permanente es un órgano de cada Cámara, no una Cámara, y las Cortes representan al pueblo español, no solo a las Comunidades Autónomas.',
      },
      {
        text: 'Ejercen la potestad ejecutiva junto al Consejo de Ministros y controlan la actuación del Poder Judicial y del Tribunal Constitucional.',
        trap: 'factual_misapplication',
        why: 'La potestad ejecutiva corresponde al Gobierno y el control de la constitucionalidad al Tribunal Constitucional, no a las Cortes.',
      },
    ],
    legal: 'Art. 66 CE',
    cluster: 'cluster_t5g_cortes_mandato',
    difficulty: 1,
  },
  {
    stem: '¿Qué limitación impone el artículo 67.1 CE a quien ya es miembro de una de las Cámaras?',
    prompt: 'Piensa en la pertenencia simultánea a los dos órganos que integran las Cortes.',
    key: 'A',
    correct: {
      text: 'No puede ser miembro del Congreso y del Senado al mismo tiempo.',
      rule: 'El art. 67.1 CE dispone que nadie podrá ser miembro de las dos Cámaras simultáneamente; la condición de congresista y la de senador son incompatibles entre sí.',
    },
    distractors: [
      {
        text: 'Puede pertenecer a ambas si los grupos parlamentarios a los que se incorpora son distintos.',
        trap: 'overbroad_statement',
        why: 'La prohibición es absoluta y no se modera por la pertenencia a grupos parlamentarios diferentes.',
      },
      {
        text: 'Solo está prohibida la simultaneidad durante la legislatura constituyente, no en las ordinarias.',
        trap: 'temporal_confusion',
        why: 'El precepto no distingue entre legislaturas: rige de manera permanente desde la entrada en vigor de la Constitución.',
      },
      {
        text: 'La restricción se aplica únicamente a los senadores designados por las Asambleas de las Comunidades Autónomas.',
        trap: 'hyper_narrow_statement',
        why: 'La regla comprende a todos los miembros de las dos Cámaras, con independencia de cómo hayan sido elegidos o designados.',
      },
    ],
    legal: 'Art. 67.1 CE',
    cluster: 'cluster_t5g_cortes_mandato',
    difficulty: 1,
  },
  {
    stem: 'Un parlamentario autonómico quiere compatibilizar su escaño con las Cortes Generales. ¿Qué combinación le permite el artículo 67.1 CE?',
    prompt: 'La respuesta cambia según la Cámara; contrasta con cuidado las dos situaciones.',
    key: 'A',
    correct: {
      text: 'Puede ser senador, pero no diputado al Congreso.',
      rule: 'El art. 67.1 CE prohíbe acumular el acta de una Asamblea de Comunidad Autónoma con la de Diputado al Congreso, pero no extiende la prohibición a la condición de Senador.',
    },
    distractors: [
      {
        text: 'Puede ser diputado al Congreso, pero no senador, porque la Cámara Alta es la representación territorial.',
        trap: 'rule_exception_swap',
        why: 'Invierte la regla: el precepto prohíbe expresamente la acumulación con el acta de Diputado al Congreso, no con la de Senador.',
      },
      {
        text: 'No puede compatibilizar su condición con ninguna de las dos Cámaras en ningún supuesto.',
        trap: 'absolute_relative_confusion',
        why: 'La prohibición constitucional se refiere solo al Congreso; afirmar que alcanza también al Senado es generalizar indebidamente el precepto.',
      },
      {
        text: 'Puede ser diputado si la Asamblea autonómica de la que forma parte autoriza expresamente la acumulación.',
        trap: 'factual_misapplication',
        why: 'La Constitución no prevé autorización autonómica alguna que permita la acumulación con el escaño de Diputado al Congreso.',
      },
    ],
    legal: 'Art. 67.1 CE',
    cluster: 'cluster_t5g_cortes_mandato',
    pair: 'pair_t5g_autonomica_congreso_vs_senado',
    difficulty: 2,
  },
  {
    stem: '¿Qué dos reglas sobre el mandato y el ejercicio del sufragio interior de las Cámaras establecen los artículos 67.2 y 79.3 CE?',
    prompt: 'Separa la vinculación del representante de la naturaleza del voto que emite en la Cámara.',
    key: 'A',
    correct: {
      text: 'Los miembros no están ligados por mandato imperativo y el voto es personal e indelegable.',
      rule: 'El art. 67.2 CE prohíbe el mandato imperativo de los miembros de las Cortes Generales, y el art. 79.3 CE declara que el voto de Senadores y Diputados es personal e indelegable.',
    },
    distractors: [
      {
        text: 'Los miembros siguen las instrucciones de su grupo y pueden delegar el voto en otro compañero de Cámara.',
        trap: 'conceptual_merger',
        why: 'El mandato imperativo está prohibido y el voto no puede delegarse, de modo que ninguna de las dos afirmaciones es conforme a la Constitución.',
      },
      {
        text: 'El mandato imperativo solo se admite en el Senado y el voto de los diputados puede delegarse por escrito.',
        trap: 'partial_rule_accuracy',
        why: 'La prohibición del mandato imperativo comprende a todas las Cortes Generales y el carácter personal del voto no admite delegación escrita.',
      },
      {
        text: 'El mandato imperativo lo fija el Reglamento de cada Cámara y el voto se emite por el grupo parlamentario mayoritario.',
        trap: 'wrong_competent_body',
        why: 'Ni los Reglamentos pueden establecer un mandato imperativo ni el voto corresponde al grupo, sino a cada parlamentario individualmente.',
      },
    ],
    legal: 'Arts. 67.2 y 79.3 CE',
    cluster: 'cluster_t5g_cortes_mandato',
    difficulty: 2,
  },

  // 5-13 — Congreso
  {
    stem: '¿Entre qué límites constitucionales se mueve el número de diputados y qué cifra ha fijado la ley electoral?',
    prompt: 'Separa el marco que marca la Constitución del desarrollo que hace la ley orgánica.',
    key: 'A',
    correct: {
      text: 'Entre 300 y 400; la LOREG fija 350 diputados.',
      rule: 'El art. 68.1 CE establece un mínimo de 300 y un máximo de 400 Diputados; en desarrollo de ese marco, el art. 162 LOREG fija la cifra de 350.',
    },
    distractors: [
      {
        text: 'Entre 200 y 300; la ley electoral ha fijado definitivamente 250 diputados.',
        trap: 'numeric_substitution',
        why: 'Sustituye tanto los límites constitucionales como la cifra legal por valores que no figuran en la Constitución ni en la LOREG.',
      },
      {
        text: 'Entre 350 y 450; la ley electoral ha fijado 400 diputados, el máximo constitucional.',
        trap: 'numeric_precision',
        why: 'Confunde el máximo constitucional con la cifra legal efectivamente fijada y desplaza el mínimo por encima del permitido.',
      },
      {
        text: 'Entre 300 y 400; la ley electoral ha fijado 300, es decir, el mínimo constitucional.',
        trap: 'partial_rule_accuracy',
        why: 'Acierta el marco constitucional pero erra el desarrollo legal: la LOREG no elige el mínimo, sino 350 Diputados.',
      },
    ],
    legal: 'Art. 68.1 CE; LOREG, art. 162.1',
    cluster: 'cluster_t5g_congreso',
    difficulty: 1,
  },
  {
    stem: '¿Cuál es la circunscripción electoral para el Congreso y qué representación tienen Ceuta y Melilla?',
    prompt: 'Piensa en el ámbito territorial del reparto y en la situación singular de las ciudades autónomas.',
    key: 'A',
    correct: {
      text: 'La provincia; cada una de las dos ciudades tiene un diputado.',
      rule: 'El art. 68.2 CE establece que la circunscripción electoral es la provincia y que las poblaciones de Ceuta y Melilla están representadas cada una por un Diputado.',
    },
    distractors: [
      {
        text: 'La Comunidad Autónoma; cada una de las ciudades autónomas elige dos diputados.',
        trap: 'conceptual_merger',
        why: 'La circunscripción del Congreso es provincial, no autonómica, y Ceuta y Melilla eligen un Diputado cada una, no dos.',
      },
      {
        text: 'El municipio; ambas ciudades comparten un único diputado en una circunscripción conjunta.',
        trap: 'wrong_competent_body',
        why: 'Ni el municipio es la circunscripción ni las dos ciudades comparten representación: cada una tiene su propio Diputado.',
      },
      {
        text: 'La provincia; Ceuta y Melilla carecen de representación propia y dependen de la provincia vecina.',
        trap: 'absolute_relative_confusion',
        why: 'La Constitución reconoce expresamente un Diputado a cada una de las dos ciudades, por lo que no carecen de representación.',
      },
    ],
    legal: 'Art. 68.2 CE',
    cluster: 'cluster_t5g_congreso',
    difficulty: 1,
  },
  {
    stem: '¿Qué notas tiene el sufragio para elegir el Congreso y quiénes son electores y elegibles?',
    prompt: 'Atiende por separado a las cualidades del voto y a la condición exigida a los españoles.',
    key: 'A',
    correct: {
      text: 'Universal, libre, igual, directo y secreto; todos los españoles en pleno uso de sus derechos políticos.',
      rule: 'El art. 68.1 CE exige sufragio universal, libre, igual, directo y secreto, y el art. 68.5 reconoce la condición de electores y elegibles a todos los españoles que estén en pleno uso de sus derechos políticos.',
    },
    distractors: [
      {
        text: 'Universal, libre, igual, indirecto y público; únicamente los españoles avecindados en la capital de provincia pueden votar.',
        trap: 'factual_misapplication',
        why: 'El sufragio es directo y secreto, y la condición de elector no depende de la residencia en la capital provincial.',
      },
      {
        text: 'Restringido, libre, desigual, directo y secreto; solo los españoles con ingresos superiores a una cuantía determinada son elegibles.',
        trap: 'overbroad_statement',
        why: 'La Constitución no establece restricciones económicas ni censitarias para el sufragio en las elecciones al Congreso.',
      },
      {
        text: 'Universal, libre, igual, directo y secreto; también lo son los extranjeros residentes en España desde hace cinco años.',
        trap: 'partial_rule_accuracy',
        why: 'La regla constitucional se refiere a los españoles; los extranjeros solo pueden votar en elecciones municipales en los términos legales.',
      },
    ],
    legal: 'Arts. 68.1 y 68.5 CE',
    cluster: 'cluster_t5g_congreso',
    difficulty: 1,
  },
  {
    stem: '¿Cuánto dura el mandato de los diputados y en qué momento termina conforme al artículo 68.4 CE?',
    prompt: 'Distingue el plazo ordinario del hecho que puede cortarlo anticipadamente.',
    key: 'A',
    correct: {
      text: 'Cuatro años, o el día en que se disuelve la Cámara.',
      rule: 'El art. 68.4 CE dispone que el Congreso es elegido por cuatro años y que el mandato de los Diputados termina cuatro años después de su elección o el día de la disolución de la Cámara.',
    },
    distractors: [
      {
        text: 'Cinco años, o el día en que se disuelve la Cámara, sin que la renuncia individual afecte al mandato.',
        trap: 'numeric_substitution',
        why: 'El plazo constitucional es de cuatro años, no de cinco; la renuncia es una de las causas de pérdida de la condición de diputado.',
      },
      {
        text: 'Cuatro años, y solo termina por la renuncia voluntaria de cada diputado ante la Mesa del Congreso.',
        trap: 'absolute_relative_confusion',
        why: 'Además del transcurso del plazo, la disolución de la Cámara pone fin al mandato de todos los diputados.',
      },
      {
        text: 'Tres años, o cuando se constituyen las nuevas Cortes Generales tras las elecciones generales.',
        trap: 'temporal_confusion',
        why: 'Ni el plazo es de tres años ni la constitución de las nuevas Cortes es el hecho que la Constitución señala como término del mandato.',
      },
    ],
    legal: 'Art. 68.4 CE',
    cluster: 'cluster_t5g_congreso',
    difficulty: 1,
  },
  {
    stem: '¿En qué plazo han de celebrarse las elecciones al Congreso desde la terminación del mandato?',
    prompt: 'Recuerda que en este bloque los plazos se cuentan en días naturales salvo indicación en contrario.',
    key: 'A',
    correct: {
      text: 'Entre los 30 y los 60 días naturales siguientes.',
      rule: 'El art. 68.6 CE establece que las elecciones tendrán lugar entre los treinta y los sesenta días desde la terminación del mandato; en el bloque general se cuentan como días naturales.',
    },
    distractors: [
      {
        text: 'Entre los 60 y los 90 días naturales siguientes a la terminación del mandato.',
        trap: 'numeric_substitution',
        why: 'Sustituye los límites constitucionales por otros que no corresponden al art. 68.6 CE.',
      },
      {
        text: 'Antes de los 30 días naturales, sin que quepa prórroga ni cómputo distinto.',
        trap: 'absolute_relative_confusion',
        why: 'La Constitución fija una horquilla de treinta a sesenta días, no un plazo máximo de treinta.',
      },
      {
        text: 'Entre los 30 y los 60 días hábiles, descontando sábados, domingos y festivos.',
        trap: 'factual_misapplication',
        why: 'La regla del bloque general es días naturales; los días hábiles son la regla de la parte específica de Seguridad Social.',
      },
    ],
    legal: 'Art. 68.6 CE',
    cluster: 'cluster_t5g_congreso',
    difficulty: 2,
  },
  {
    stem: '¿Dentro de qué plazo debe convocarse el Congreso electo después de celebradas las elecciones?',
    prompt: 'No mezcles este plazo con el que media hasta la celebración de los comicios.',
    key: 'A',
    correct: {
      text: 'Dentro de los 25 días naturales siguientes a los comicios.',
      rule: 'El art. 68.6 CE ordena que el Congreso electo sea convocado dentro de los veinticinco días siguientes a la celebración de las elecciones.',
    },
    distractors: [
      {
        text: 'Dentro de los 60 días naturales siguientes a los comicios, junto con la constitución del Senado.',
        trap: 'numeric_substitution',
        why: ' sesenta días es el límite superior del plazo electoral, no el de convocatoria del Congreso electo.',
      },
      {
        text: 'Dentro de los 15 días hábiles posteriores a la proclamación de los resultados por la Junta Electoral.',
        trap: 'wrong_start_date',
        why: 'El cómputo se cuenta en días naturales desde la celebración de las elecciones, no en días hábiles desde la proclamación.',
      },
      {
        text: 'Dentro de los 25 días naturales, pero solo si el Gobierno lo solicita al Presidente del Congreso.',
        trap: 'rule_exception_swap',
        why: 'La convocatoria es un mandato constitucional directo, no una actuación condicionada a petición del Gobierno.',
      },
    ],
    legal: 'Art. 68.6 CE',
    cluster: 'cluster_t5g_congreso',
    difficulty: 2,
  },
  {
    stem: '¿Cómo se inicia y cuándo termina la campaña electoral conforme a la LOREG?',
    prompt: 'Atiende al día de comienzo, a la duración y al instante exacto del cierre.',
    key: 'A',
    correct: {
      text: 'Empieza el día 38.º tras la convocatoria, dura 15 días y acaba a las 00:00 del día anterior a votar.',
      rule: 'El art. 51 LOREG dispone que la campaña electoral comienza el día trigésimo octavo posterior a la convocatoria, que su duración será de quince días y que termina en todo caso a las cero horas del día inmediatamente anterior a la votación.',
    },
    distractors: [
      {
        text: 'Empieza el día 30.º tras la convocatoria, dura 15 días y acaba al medianoche del mismo día de la votación.',
        trap: 'numeric_substitution',
        why: 'El día de inicio es el 38.º y el cierre se produce antes de la votación, no durante ella.',
      },
      {
        text: 'Empieza el día 38.º tras la convocatoria, dura 30 días y termina a las cero horas del día de reflexión.',
        trap: 'numeric_precision',
        why: 'La duración legal es de quince días; el día de reflexión es el inmediatamente anterior a la votación, en el que ya ha cesado la campaña.',
      },
      {
        text: 'Empieza el día de la convocatoria, dura 15 días hábiles y se prolonga hasta la proclamación de los electos.',
        trap: 'wrong_start_date',
        why: 'Ni el inicio coincide con la convocatoria ni el cómputo es de días hábiles ni la campaña se extiende hasta la proclamación.',
      },
    ],
    legal: 'LOREG, art. 51',
    cluster: 'cluster_t5g_congreso',
    difficulty: 2,
  },
  {
    stem: '¿Qué exigencia establece la LOREG sobre la composición de las candidaturas al Congreso?',
    prompt: 'Piensa en el criterio de género y en el orden en que se integran las listas.',
    key: 'A',
    correct: {
      text: 'Deben ser paritarias, con mujeres y hombres alternados en la lista.',
      rule: 'El art. 44 bis LOREG impone a las candidaturas al Congreso una composición paritaria de mujeres y hombres, integrándose las listas por personas de uno y otro sexo ordenadas de forma alternativa.',
    },
    distractors: [
      {
        text: 'Deben reservar un tercio de los puestos a cada sexo, sin exigir alternancia en la ordenación de la lista.',
        trap: 'numeric_substitution',
        why: 'La ley no habla de un tercio, sino de paridad, y exige expresamente la alternancia de sexos en la lista.',
      },
      {
        text: 'Deben incluir paridad solo en las listas de las Comunidades Autónomas, no en las candidaturas al Congreso.',
        trap: 'wrong_legal_object',
        why: 'El art. 44 bis LOREG se refiere de forma expresa a las candidaturas para las elecciones de Diputados al Congreso.',
      },
      {
        text: 'Deben ser paritarias únicamente cuando lo acuerde la Junta Electoral Central antes de proclamarlas.',
        trap: 'factual_misapplication',
        why: 'La paridad es una exigencia legal directa, no una facultad dejada a la decisión de la Junta Electoral Central.',
      },
    ],
    legal: 'LOREG, art. 44 bis.1',
    cluster: 'cluster_t5g_congreso',
    difficulty: 2,
  },
  {
    stem: '¿Qué consecuencia tiene para una candidatura no alcanzar el mínimo de votos válidos exigido en la circunscripción?',
    prompt: 'Recuerda el umbral aplicable en el reparto de escaños del Congreso.',
    key: 'A',
    correct: {
      text: 'No se tiene en cuenta a la hora de atribuir los escaños de esa circunscripción.',
      rule: 'El art. 163.1.a LOREG excluye del reparto a las candidaturas que no hubieran obtenido al menos el 3 % de los votos válidos emitidos en la circunscripción.',
    },
    distractors: [
      {
        text: 'Conserva un escaño por el resto más alto de la circunscripción, aunque no alcance el umbral exigido.',
        trap: 'rule_exception_swap',
        why: 'Quien no supera el 3 % queda fuera del reparto, por lo que no puede recibir escaño algún por restos.',
      },
      {
        text: 'Se le atribuyen tantos escaños como votos válidos haya obtenido, sin aplicar ningún divisor.',
        trap: 'numeric_precision',
        why: 'La atribución sigue el sistema de divisores del art. 163 LOREG y solo interviene después de superar el umbral.',
      },
      {
        text: 'Puede participar en el reparto si la Junta Electoral Provincial autoriza una excepción motivada.',
        trap: 'factual_misapplication',
        why: 'El umbral del 3 % es una regla legal imperativa que no admite excepción por decisión de la Junta Electoral.',
      },
    ],
    legal: 'LOREG, art. 163.1.a',
    cluster: 'cluster_t5g_congreso',
    difficulty: 2,
  },

  // 14-19 — Senado
  {
    stem: '¿Qué tipo de representación encarna el Senado según el artículo 69 CE?',
    prompt: 'Contrasta el fundamento de la Cámara Alta con el de la Cámara Baja.',
    key: 'A',
    correct: {
      text: 'La representación territorial de los territorios del Estado.',
      rule: 'El art. 69.1 CE declara que el Senado es la Cámara de representación territorial, frente al Congreso, que representa al pueblo español.',
    },
    distractors: [
      {
        text: 'La representación corporativa de los grupos económicos y sindicales con implantación nacional.',
        trap: 'conceptual_merger',
        why: 'El Senado no representa intereses económicos o sindicales, sino el territorio de provincias, islas y Comunidades Autónomas.',
      },
      {
        text: 'La representación directa del pueblo español, igual que el Congreso, sin ningún matiz territorial.',
        trap: 'partial_rule_accuracy',
        why: 'La representación directa del pueblo es propia de las Cortes en su conjunto y del Congreso; el rasgo definitorio del Senado es la territorialidad.',
      },
      {
        text: 'La representación exclusiva de las Comunidades Autónomas, sin intervención de los electores de las provincias.',
        trap: 'wrong_competent_body',
        why: 'La mayoría de los senadores se elige por sufragio en las provincias e islas; solo una parte es designada por las Comunidades Autónomas.',
      },
    ],
    legal: 'Art. 69.1 CE',
    cluster: 'cluster_t5g_senado',
    difficulty: 1,
  },
  {
    stem: '¿Cuántos senadores se eligen en cada provincia y mediante qué sistema de sufragio?',
    prompt: 'Piensa en el reparto provincial y en las notas que acompañan a la elección.',
    key: 'A',
    correct: {
      text: 'Cuatro por provincia, por sufragio universal, libre, igual, directo y secreto.',
      rule: 'El art. 69.2 CE establece que en cada provincia se elegirán cuatro Senadores por sufragio universal, libre, igual, directo y secreto por los votantes de cada una de ellas.',
    },
    distractors: [
      {
        text: 'Tres por provincia, por sufragio universal, libre, igual, indirecto y secreto.',
        trap: 'numeric_substitution',
        why: 'El número es cuatro y el sufragio es directo, no indirecto.',
      },
      {
        text: 'Cuatro por provincia, pero designados por las Asambleas autonómicas y no elegidos por los ciudadanos.',
        trap: 'wrong_competent_body',
        why: 'Los cuatro senadores provinciales se eligen por los votantes; la designación autonómica se añade además, con otro criterio.',
      },
      {
        text: 'Dos por provincia, por sufragio restringido a los electores con residencia permanente en la capital.',
        trap: 'overbroad_statement',
        why: 'Ni el número ni el sistema de sufragio se corresponden con el art. 69.2 CE.',
      },
    ],
    legal: 'Art. 69.2 CE',
    cluster: 'cluster_t5g_senado',
    difficulty: 1,
  },
  {
    stem: '¿Cómo se reparte el número de senadores entre los dos grupos de circunscripciones insulares?',
    prompt: 'Separa los dos grupos de circunscripciones insulares y recuerda los ejemplos que se citan.',
    key: 'A',
    correct: {
      text: 'Tres en cada isla mayor; uno en cada una de las islas menores.',
      rule: 'El art. 69.3 CE atribuye tres Senadores a cada una de las islas mayores —Gran Canaria, Mallorca y Tenerife— y uno a cada una de las islas menores enumeradas, entre ellas Ibiza, Formentera, Menorca, Fuerteventura, La Gomera, El Hierro, Lanzarote y La Palma.',
    },
    distractors: [
      {
        text: 'Cuatro en cada isla mayor y dos en cada isla menor, con independencia del Cabildo o Consejo Insular.',
        trap: 'numeric_substitution',
        why: 'La Constitución distingue tres para las mayores y uno para las menores, no cuatro y dos.',
      },
      {
        text: 'Tres en cada isla mayor y uno en las menores, pero solo mientras el Gobierno no declare la excepción insular.',
        trap: 'factual_misapplication',
        why: 'El reparto es constitucional y no está sujeto a una declaración gubernamental de excepción.',
      },
      {
        text: 'Un senador por cada isla, sin distinción entre mayores y menores, más uno por cada millón de habitantes.',
        trap: 'conceptual_merger',
        why: 'Existe una diferencia clara entre islas mayores y menores, y el criterio del millón de habitantes se aplica a las Comunidades Autónomas.',
      },
    ],
    legal: 'Art. 69.3 CE',
    cluster: 'cluster_t5g_senado',
    difficulty: 2,
  },
  {
    stem: '¿Cuántos senadores eligen Ceuta y Melilla en cada caso?',
    prompt: 'No confundas la representación de estas ciudades en el Congreso con la que tienen en el Senado.',
    key: 'A',
    correct: {
      text: 'Dos senadores cada una.',
      rule: 'El art. 69.4 CE dispone que las poblaciones de Ceuta y Melilla elegirán cada una de ellas dos Senadores, frente al Diputado único que les corresponde en el Congreso.',
    },
    distractors: [
      {
        text: 'Un senador cada una, igual que el número de diputados que les corresponde en la Cámara Baja.',
        trap: 'numeric_substitution',
        why: 'En el Senado son dos por ciudad; el Diputado único es la cifra del Congreso.',
      },
      {
        text: 'Tres senadores cada una, por tratarse de circunscripciones insulares asimiladas a las islas mayores.',
        trap: 'wrong_legal_object',
        why: 'Ceuta y Melilla no son circunscripciones insulares y su representación senatorial es de dos, no de tres.',
      },
      {
        text: 'Cuatro senadores en total, repartidos entre ambas ciudades según la población de cada una.',
        trap: 'partial_rule_accuracy',
        why: 'Cada ciudad elige dos senadores, de modo que el total es cuatro, pero no se reparten entre ambas según su población.',
      },
    ],
    legal: 'Art. 69.4 CE',
    cluster: 'cluster_t5g_senado',
    difficulty: 1,
  },
  {
    stem: '¿Qué senadores designan las Comunidades Autónomas además de los elegidos en provincias e islas?',
    prompt: 'Atiende al número y a qué órgano autonómico hace la designación en defecto del legislativo.',
    key: 'A',
    correct: {
      text: 'Uno más por cada millón de habitantes, por su Asamblea legislativa o, en su defecto, órgano colegiado superior.',
      rule: 'El art. 69.5 CE atribuye a las Comunidades Autónomas la designación de un Senador y otro más por cada millón de habitantes de su territorio, correspondiendo la designación a la Asamblea legislativa o, en su defecto, al órgano colegiado superior.',
    },
    distractors: [
      {
        text: 'Dos por cada millón de habitantes, designados por el Presidente de la Comunidad Autónoma sin intervención de la Asamblea.',
        trap: 'numeric_substitution',
        why: 'La regla es un Senador más por cada millón y la designación no corresponde en exclusiva al Presidente autonómico.',
      },
      {
        text: 'Uno por cada medio millón de habitantes, elegido directamente por los ciudadanos de la Comunidad Autónoma.',
        trap: 'factual_misapplication',
        why: 'El criterio es un millón de habitantes y la designación es autonómica, no una elección directa separada.',
      },
      {
        text: 'Uno por cada millón de habitantes, pero solo si el Tribunal Constitucional autoriza la designación previa.',
        trap: 'wrong_competent_body',
        why: 'La Constitución no somete la designación autonómica a autorización previa del Tribunal Constitucional.',
      },
    ],
    legal: 'Art. 69.5 CE',
    cluster: 'cluster_t5g_senado',
    difficulty: 2,
  },
  {
    stem: '¿Qué efecto tiene sobre Ibiza y Formentera la reforma del artículo 69.3 CE de mayo de 2026?',
    prompt: 'No confundas el reconocimiento de la circunscripción propia con el momento en que empieza a surtir efecto.',
    key: 'A',
    correct: {
      text: 'Les reconoce un senador propio, pero su eficacia se difiere a las primeras elecciones al Senado posteriores.',
      rule: 'La Reforma constitucional de 19 de mayo de 2026 (BOE-A-2026-10881), adaptada por la LO 2/2026 (BOE-A-2026-14329), reconoce una circunscripción propia a Ibiza y otra a Formentera, si bien su disposición transitoria única pospone la eficacia hasta las primeras elecciones al Senado convocadas tras su entrada en vigor.',
    },
    distractors: [
      {
        text: 'Les atribuye tres senadores a cada una desde el mismo día de la publicación de la reforma en el BOE.',
        trap: 'temporal_confusion',
        why: 'Ni el número es tres ni la eficacia es inmediata: la disposición transitoria única la difiere a las primeras elecciones al Senado.',
      },
      {
        text: 'Las integra en la circunscripción de Mallorca, suprimiendo su representación separada hasta nueva ley orgánica.',
        trap: 'conceptual_merger',
        why: 'La reforma hace lo contrario: reconoce circunscripciones separadas para Ibiza y para Formentera.',
      },
      {
        text: 'No altera su representación, porque el único cambio de la reforma afectó al Congreso y a la barrera electoral.',
        trap: 'wrong_legal_object',
        why: 'La reforma de mayo de 2026 modificó expresamente el art. 69.3 CE, referido al Senado y a las circunscripciones insulares.',
      },
    ],
    legal: 'Art. 69.3 CE; BOE-A-2026-10881 y BOE-A-2026-14329',
    cluster: 'cluster_t5g_senado',
    difficulty: 3,
  },

  // 20-26 — Sufragio, inelegibilidad e incompatibilidad
  {
    stem: '¿Quiénes carecen de derecho de sufragio activo conforme al artículo 3 LOREG?',
    prompt: 'Fíjate en la condición de la resolución penal que produce la privación.',
    key: 'A',
    correct: {
      text: 'Los condenados por sentencia firme a privación del sufragio, mientras se cumple la pena.',
      rule: 'El art. 3.1.a LOREG priva del derecho de sufragio a los condenados por sentencia judicial firme a la pena principal o accesoria de privación del derecho de sufragio, durante el tiempo de su cumplimiento.',
    },
    distractors: [
      {
        text: 'Los condenados por sentencia no firme a cualquier pena, desde el auto de procesamiento.',
        trap: 'absolute_relative_confusion',
        why: 'La privación del sufragio exige sentencia judicial firme, no un auto de procesamiento ni una resolución no firme.',
      },
      {
        text: 'Los investigados por delitos electorales, aunque no hayan sido enjuiciados ni condenados.',
        trap: 'factual_misapplication',
        why: 'La mera investigación no priva del derecho de sufragio; hace falta condena firme con la pena prevista.',
      },
      {
        text: 'Todos los presos, con independencia del delito y de la pena que se les haya impuesto.',
        trap: 'overbroad_statement',
        why: 'No basta la situación de prisión: se requiere una sentencia firme que imponga la pena de privación del sufragio.',
      },
    ],
    legal: 'LOREG, art. 3.1.a',
    cluster: 'cluster_t5g_sufragio_inelegibilidad',
    difficulty: 2,
  },
  {
    stem: '¿Dónde y cómo debe ejercerse el derecho de sufragio según los artículos 4 y 5 LOREG?',
    prompt: 'Piensa en la sección censal, en la Mesa y en lo que nadie puede hacer en las elecciones.',
    key: 'A',
    correct: {
      text: 'Personalmente en la sección y Mesa correspondientes; nadie puede votar dos veces ni revelar su voto.',
      rule: 'Los arts. 4 y 5 LOREG disponen que el sufragio se ejerce personalmente en la sección censal y en la Mesa Electoral correspondiente, que nadie puede votar más de una vez en las mismas elecciones y que nadie puede ser obligado o coaccionado ni a revelar su voto.',
    },
    distractors: [
      {
        text: 'En cualquier Mesa del país, tantas veces como se quiera, y el voto puede hacerse público voluntariamente.',
        trap: 'overbroad_statement',
        why: 'El elector vota en la Mesa que le corresponde por el censo, una sola vez, y la ley protege el secreto del voto.',
      },
      {
        text: 'Personalmente en la Mesa que elija el elector, sin atender al censo, aunque vaya acompañado de otra persona.',
        trap: 'wrong_competent_body',
        why: 'La Mesa no es libre elección del votante: viene determinada por la inscripción censal en una sección.',
      },
      {
        text: 'En la sección censal, pero el voto puede delegarse por escrito a un interventor designado por el partido.',
        trap: 'factual_misapplication',
        why: 'El sufragio es personal; la ley solo admite el voto por correspondencia y el de los interventores en sus propias Mesas.',
      },
    ],
    legal: 'LOREG, arts. 4 y 5',
    cluster: 'cluster_t5g_sufragio_inelegibilidad',
    difficulty: 2,
  },
  {
    stem: '¿Qué materias comprende “en todo caso” la reserva del artículo 70 CE sobre inelegibilidades?',
    prompt: 'Recuerda que la Constitución fija un núcleo mínimo y deja el resto a la ley electoral.',
    key: 'A',
    correct: {
      text: 'Componentes del TC, altos cargos salvo miembros del Gobierno, Defensor, Jueces y Fiscales activos, militares y Juntas Electorales.',
      rule: 'El art. 70.1 CE comprende en todo caso a los componentes del Tribunal Constitucional, los altos cargos de la Administración del Estado que determine la ley con excepción de los miembros del Gobierno, el Defensor del Pueblo, los Magistrados, Jueces y Fiscales en activo, los militares profesionales y miembros de las Fuerzas y Cuerpos de Seguridad y Policía en activo, y los miembros de las Juntas Electorales.',
    },
    distractors: [
      {
        text: 'Solo a los miembros del Gobierno y a los Presidentes de las Comunidades Autónomas, por ser cargos de elección popular.',
        trap: 'wrong_legal_object',
        why: 'Los miembros del Gobierno están expresamente exceptuados y los Presidentes autonómicos no figuran en el núcleo constitucional.',
      },
      {
        text: 'A todos los funcionarios públicos, con independencia de su cuerpo, situación administrativa o rango.',
        trap: 'overbroad_statement',
        why: 'La reserva no comprende a todos los funcionarios, sino a los altos cargos que determine la ley y a los colectivos enumerados.',
      },
      {
        text: 'A los componentes del TC, al Defensor y a los Jueces en activo, pero no a los militares ni a las Juntas Electorales.',
        trap: 'partial_rule_accuracy',
        why: 'La enumeración constitucional incluye también a los militares profesionales y a los miembros de las Juntas Electorales.',
      },
    ],
    legal: 'Art. 70 CE',
    cluster: 'cluster_t5g_sufragio_inelegibilidad',
    difficulty: 3,
  },
  {
    stem: '¿Qué papel tienen la ley electoral y el poder judicial en el régimen de las credenciales parlamentarias?',
    prompt: 'No desplaces a los órganos que intervienen en la calificación de las credenciales.',
    key: 'A',
    correct: {
      text: 'La ley electoral las determina; la validez de las actas está sometida al control judicial.',
      rule: 'El art. 70 CE remite a la ley electoral la determinación de las causas de inelegibilidad e incompatibilidad de Diputados y Senadores y somete la validez de sus actas y credenciales al control judicial.',
    },
    distractors: [
      {
        text: 'El propio Reglamento de cada Cámara las determina y la Mesa correspondiente controla la validez de las credenciales sin recurso.',
        trap: 'wrong_competent_body',
        why: 'La reserva de la materia es de ley electoral y el control de la validez de las actas es judicial, no exclusivamente de la Mesa.',
      },
      {
        text: 'El Tribunal Constitucional las fija por vía interpretativa y controla de oficio todas las actas electorales.',
        trap: 'conceptual_merger',
        why: 'El Tribunal Constitucional no determina las causas de inelegibilidad: la Constitución las reserva a la ley electoral.',
      },
      {
        text: 'La ley orgánica las determina, pero la validez de las actas solo puede revisarla el Pleno de las Cortes Generales.',
        trap: 'factual_misapplication',
        why: 'El art. 70.2 CE somete la validez de las actas y credenciales al control judicial, no al Pleno.',
      },
    ],
    legal: 'Art. 70 CE',
    cluster: 'cluster_t5g_sufragio_inelegibilidad',
    difficulty: 2,
  },
  {
    stem: 'Según el artículo 6.1.f LOREG, ¿qué puestos de la Administración son inelegibles por razón de su rango?',
    prompt: 'Distinguir los órganos directivos de los órganos superiores del Ministerio.',
    key: 'A',
    correct: {
      text: 'Subsecretarios, Secretarios generales y Directores generales, no Ministros ni Secretarios de Estado.',
      rule: 'El art. 6.1.f LOREG declara inelegibles a los Subsecretarios, Secretarios generales y Directores generales de los Departamentos Ministeriales y equiparados, en particular los Directores de Gabinetes de Ministros y Secretarios de Estado. Los Ministros y los Secretarios de Estado son órganos superiores y no se incluyen en esta causa, en coherencia con el art. 70.1.b CE.',
    },
    distractors: [
      {
        text: 'Los Ministros y los Secretarios de Estado, por ser órganos superiores, quedando excluidos los Subsecretarios.',
        trap: 'rule_exception_swap',
        why: 'La excepción constitucional se refiere a los miembros del Gobierno y el precepto legal enumeró a los Subsecretarios y Directores generales.',
      },
      {
        text: 'Todos los empleados públicos de la Administración General del Estado, sin distinción de cuerpo o puesto.',
        trap: 'overbroad_statement',
        why: 'La inelegibilidad se limita a los puestos determinados por la ley, no a todo el personal de la Administración.',
      },
      {
        text: 'Solo los Directores generales, sin incluir a los Subsecretarios ni a los Secretarios generales de los Departamentos.',
        trap: 'hyper_narrow_statement',
        why: 'La enumeración legal comprende expresamente a los tres niveles: Subsecretarios, Secretarios generales y Directores generales.',
      },
    ],
    legal: 'LOREG, art. 6.1.f; art. 70.1.b CE',
    cluster: 'cluster_t5g_sufragio_inelegibilidad',
    difficulty: 3,
  },
  {
    stem: '¿En qué supuesto basta una sentencia penal que aún no sea firme para declarar la inelegibilidad?',
    prompt: 'Piensa en el contexto delictivo especial que la ley distingue del resto de condenas.',
    key: 'A',
    correct: {
      text: 'En los delitos de rebelión, terrorismo, contra la Administración Pública o las Instituciones del Estado.',
      rule: 'El art. 6.2.b LOREG declara inelegibles, aunque la sentencia no sea firme, a los condenados por rebelión, terrorismo, contra la Administración Pública o contra las Instituciones del Estado cuando se imponga inhabilitación para el sufragio pasivo, inhabilitación absoluta o especial o suspensión para empleo o cargo público.',
    },
    distractors: [
      {
        text: 'En cualquier delito, porque toda sentencia condenatoria produce inelegibilidad aunque pueda recurrirse.',
        trap: 'overbroad_statement',
        why: 'La regla general exige sentencia firme; la excepción se limita a los delitos expresamente enumerados.',
      },
      {
        text: 'En los delitos electorales y contra la seguridad vial, con independencia de la pena impuesta en la sentencia.',
        trap: 'wrong_legal_object',
        why: 'La ley no incluye esos delitos en el supuesto de sentencia no firme y exige además una pena de inhabilitación o suspensión.',
      },
      {
        text: 'En los delitos de terrorismo, pero solo si la sentencia impone una pena privativa de libertad.',
        trap: 'partial_rule_accuracy',
        why: 'No basta cualquier pena: se requiere inhabilitación para el sufragio pasivo, inhabilitación absoluta o especial o suspensión para empleo o cargo público.',
      },
    ],
    legal: 'LOREG, art. 6.2',
    cluster: 'cluster_t5g_sufragio_inelegibilidad',
    difficulty: 3,
  },
  {
    stem: '¿Qué conexión hay en la LOREG entre los dos regímenes que impiden o privan la condición de representante?',
    prompt: 'Recuerda la regla de conversión que el profesor destacó al explicar el catálogo.',
    key: 'A',
    correct: {
      text: 'Las causas de inelegibilidad lo son también de incompatibilidad.',
      rule: 'El art. 6.4 LOREG establece que las causas de inelegibilidad lo son también de incompatibilidad, remitiendo el régimen de estas a lo dispuesto para cada tipo de proceso electoral.',
    },
    distractors: [
      {
        text: 'Son categorías independientes: una causa de inelegibilidad nunca puede operar como incompatibilidad.',
        trap: 'absolute_relative_confusion',
        why: 'La ley establece expresamente la conversión de unas en otras, por lo que no son categorías separadas.',
      },
      {
        text: 'Solo las causas relativas a los miembros de las Juntas Electorales se convierten en incompatibilidad.',
        trap: 'hyper_narrow_statement',
        why: 'La regla de conversión es general y no se limita a un colectivo concreto.',
      },
      {
        text: 'La incompatibilidad se rige por el Reglamento de cada Cámara, sin que la ley electoral establezca regla común alguna.',
        trap: 'wrong_competent_body',
        why: 'La LOREG sí contiene la regla común de conversión, sin perjuicio de las particularidades de cada proceso electoral.',
      },
    ],
    legal: 'LOREG, art. 6.4',
    cluster: 'cluster_t5g_sufragio_inelegibilidad',
    difficulty: 2,
  },

  // 27-32 — Pérdida y prerrogativas
  {
    stem: '¿Cuáles son las causas de pérdida de la condición de diputado que destacó el profesor en clase?',
    prompt: 'Contrasta la lista del Congreso con la de la Cámara Alta; no las des por idénticas.',
    key: 'A',
    correct: {
      text: 'Anulación judicial firme, fallecimiento o incapacitación, extinción del mandato y renuncia ante la Mesa.',
      rule: 'Son causas de pérdida de la condición de Diputado la decisión judicial firme que anule la elección o la proclamación, el fallecimiento o la incapacitación declarada por decisión judicial firme, la extinción del mandato por expiración del plazo o disolución de la Cámara y la renuncia presentada ante la Mesa del Congreso.',
    },
    distractors: [
      {
        text: 'Anulación judicial firme, condena a inhabilitación, fallecimiento, extinción, renuncia e incompatibilidad sobrevenida.',
        trap: 'conceptual_merger',
        why: 'La condena a inhabilitación y la incompatibilidad son causas propias de la pérdida de la condición de Senador, no del Diputado.',
      },
      {
        text: 'Únicamente la renuncia y el fallecimiento; las demás causas solo se aplican a los senadores designados.',
        trap: 'hyper_narrow_statement',
        why: 'La lista del Congreso comprende también la anulación judicial, la incapacitación y la extinción del mandato.',
      },
      {
        text: 'La disolución de la Cámara, la renuncia ante el Presidente del Gobierno y la pérdida de la condición de elector.',
        trap: 'wrong_competent_body',
        why: 'La renuncia se presenta ante la Mesa del Congreso, no ante el Presidente del Gobierno, y la pérdida de requisitos es propia del Senado.',
      },
    ],
    legal: 'Reglamento del Congreso; arts. 66 a 68 CE',
    cluster: 'cluster_t5g_perdida_prerrogativas',
    difficulty: 2,
  },
  {
    stem: '¿Qué causas se añaden en la pérdida de la condición de senador respecto de la de diputado?',
    prompt: 'Piensa en lo que el profesor resumió diciendo que unas y otras eran “primas o hermanas”.',
    key: 'A',
    correct: {
      text: 'Condena a inhabilitación, pérdida de requisitos de elegibilidad e incompatibilidad.',
      rule: 'La pérdida de la condición de Senador añade a las comunes la condena a inhabilitación absoluta o especial para cargo público, la pérdida de los requisitos generales de elegibilidad y las causas de incompatibilidad, conforme al art. 18 del Reglamento del Senado.',
    },
    distractors: [
      {
        text: 'La renuncia ante la Mesa del Congreso y la expiración del plazo de cuatro años, que no figuran entre las causas comunes.',
        trap: 'rule_exception_swap',
        why: 'Renuncia y extinción del mandato son causas comunes; lo específico del Senado son la inhabilitación, los requisitos y la incompatibilidad.',
      },
      {
        text: 'La disolución de la Cámara y la decisión judicial firme que anule la elección, exclusivas de la Cámara Alta.',
        trap: 'partial_rule_accuracy',
        why: 'Ambas figuran también entre las causas de pérdida de la condición de Diputado.',
      },
      {
        text: 'La incapacitación judicial firme y el fallecimiento, que la Constitución no reconoce en el Congreso.',
        trap: 'factual_misapplication',
        why: 'Fallecimiento e incapacitación judicial firme son causas comunes a las dos Cámaras.',
      },
    ],
    legal: 'Reglamento del Senado, art. 18; arts. 66 a 69 CE',
    cluster: 'cluster_t5g_perdida_prerrogativas',
    pair: 'pair_t5g_perdida_diputado_vs_senador',
    difficulty: 2,
  },
  {
    stem: '¿Por qué manifestaciones gozan de inviolabilidad los diputados y senadores?',
    prompt: 'Atiende al ámbito material y funcional de la prerrogativa.',
    key: 'A',
    correct: {
      text: 'Por las opiniones manifestadas en el ejercicio de sus funciones.',
      rule: 'El art. 71.1 CE reconoce la inviolabilidad de Diputados y Senadores por las opiniones manifestadas en el ejercicio de sus funciones, sin que puedan ser juzgados por ellas.',
    },
    distractors: [
      {
        text: 'Por cualquier opinión que expresen, incluso fuera del ejercicio de su cargo y en el ámbito estrictamente privado.',
        trap: 'overbroad_statement',
        why: 'La inviolabilidad no cubre todas las manifestaciones, sino solo las realizadas en el ejercicio de las funciones parlamentarias.',
      },
      {
        text: 'Por los votos que emitan en el Pleno, pero no por las opiniones expresadas en las Comisiones.',
        trap: 'hyper_narrow_statement',
        why: 'La prerrogativa comprende las opiniones en el ejercicio de las funciones, sin limitarla al Pleno ni excluir las Comisiones.',
      },
      {
        text: 'Por los escritos que presenten a la Mesa, siempre que hayan sido aprobados por el grupo parlamentario.',
        trap: 'factual_misapplication',
        why: 'La inviolabilidad no depende de la aprobación del grupo parlamentario ni se limita a los escritos dirigidos a la Mesa.',
      },
    ],
    legal: 'Art. 71.1 CE',
    cluster: 'cluster_t5g_perdida_prerrogativas',
    difficulty: 1,
  },
  {
    stem: '¿Qué permite la inmunidad de los parlamentarios durante el período de su mandato?',
    prompt: 'Piensa en el único supuesto en que la detención es posible y en su duración.',
    key: 'A',
    correct: {
      text: 'Solo pueden ser detenidos en caso de flagrante delito mientras dure el mandato.',
      rule: 'El art. 71.2 CE establece que, durante el período del mandato, Diputados y Senadores gozan de inmunidad y solo pueden ser detenidos en caso de flagrante delito.',
    },
    distractors: [
      {
        text: 'Pueden ser detenidos libremente en cualquier momento, pues la inmunidad solo opera después del mandato.',
        trap: 'rule_exception_swap',
        why: 'La inmunidad opera precisamente durante el mandato y solo se exceptúa la detención en flagrante delito.',
      },
      {
        text: 'No pueden ser detenidos ni en flagrante delito, salvo autorización del Tribunal Constitucional.',
        trap: 'absolute_relative_confusion',
        why: 'El propio art. 71.2 CE prevé la excepción de flagrante delito sin exigir autorización del Tribunal Constitucional.',
      },
      {
        text: 'Solo pueden ser detenidos en flagrante delito si el delito se comete dentro del recinto de la Cámara.',
        trap: 'hyper_narrow_statement',
        why: 'La Constitución no limita la excepción al interior de la sede parlamentaria.',
      },
    ],
    legal: 'Art. 71.2 CE',
    cluster: 'cluster_t5g_perdida_prerrogativas',
    difficulty: 2,
  },
  {
    stem: '¿Cómo se denomina la previa autorización de la Cámara para inculpar o procesar a uno de sus miembros?',
    prompt: 'El profesor recalcó en clase el término técnico que una alumna preguntó por el chat.',
    key: 'A',
    correct: {
      text: 'Suplicatorio.',
      rule: 'La previa autorización de la Cámara respectiva para inculpar o procesar a un Diputado o Senador se denomina técnicamente suplicatorio, y está prevista en el art. 71.2 CE.',
    },
    distractors: [
      {
        text: 'Exequátur, que es la autorización que el Rey da a los cónsules extranjeros para ejercer en España.',
        trap: 'wrong_legal_object',
        why: 'El exequátur es una figura del derecho consular, no una autorización parlamentaria para procesar a un miembro de las Cortes.',
      },
      {
        text: 'Placet, que es el consentimiento que el Gobierno presta para la instalación de un embajador extranjero.',
        trap: 'familiar_wording_trap',
        why: 'El placet pertenece al ámbito diplomático y no guarda relación con la inmunidad parlamentaria.',
      },
      {
        text: 'Suplicio procesal, que exige además el informe previo del Fiscal General del Estado.',
        trap: 'conceptual_merger',
        why: 'El término correcto es suplicatorio y la Constitución no exige informe previo del Fiscal General para esta autorización.',
      },
    ],
    legal: 'Art. 71.2 CE',
    cluster: 'cluster_t5g_perdida_prerrogativas',
    difficulty: 2,
  },
  {
    stem: '¿Qué órgano es competente en las causas judiciales contra diputados y senadores?',
    prompt: 'El profesor lo presentaba como factor común de casi toda la clase de Constitución.',
    key: 'A',
    correct: {
      text: 'La Sala de lo Penal del Tribunal Supremo.',
      rule: 'El art. 71.3 CE atribuye a la Sala de lo Penal del Tribunal Supremo la competencia en las causas contra Diputados y Senadores.',
    },
    distractors: [
      {
        text: 'La Sala de lo Contencioso-Administrativo de la Audiencia Nacional, por tratarse de cargo público.',
        trap: 'wrong_competent_body',
        why: 'La competencia no corresponde a la Audiencia Nacional ni a la jurisdicción contencioso-administrativa.',
      },
      {
        text: 'El Tribunal Constitucional, en única instancia, por afectar a las funciones representativas.',
        trap: 'conceptual_merger',
        why: 'El Tribunal Constitucional no conoce de las causas penales contra parlamentarios; las reserva el art. 71.3 al Tribunal Supremo.',
      },
      {
        text: 'La Sala de lo Civil del Tribunal Supremo, con independencia de la naturaleza de la causa.',
        trap: 'partial_rule_accuracy',
        why: 'La Sala competente es la de lo Penal, no la de lo Civil, y la regla se refiere a las causas en general.',
      },
    ],
    legal: 'Art. 71.3 CE',
    cluster: 'cluster_t5g_perdida_prerrogativas',
    difficulty: 1,
  },

  // 33-41 — Funcionamiento
  {
    stem: '¿Qué mayoría exige la Constitución para la reforma del Reglamento de cada Cámara?',
    prompt: 'No lo confundas con la mayoría que basta para los acuerdos ordinarios de cada Cámara.',
    key: 'A',
    correct: {
      text: 'Mayoría absoluta, en votación final sobre la totalidad.',
      rule: 'El art. 72.1 CE somete los Reglamentos y su reforma a una votación final sobre su totalidad que requiere mayoría absoluta.',
    },
    distractors: [
      {
        text: 'Mayoría simple de los miembros presentes, como cualquier otro acuerdo de la Cámara.',
        trap: 'absolute_relative_confusion',
        why: 'La reforma reglamentaria está sujeta a una mayoría especial: la absoluta, con votación final sobre el total.',
      },
      {
        text: 'Mayoría de dos tercios de los grupos parlamentarios, con informe previo de la Junta de Portavoces.',
        trap: 'numeric_substitution',
        why: 'La Constitución no exige dos tercios ni un informe de la Junta de Portavoces para reformar el Reglamento.',
      },
      {
        text: 'Mayoría absoluta de cada Cámara reunida en sesión conjunta, bajo la presidencia del Presidente del Congreso.',
        trap: 'wrong_competent_body',
        why: 'Cada Cámara reforma su propio Reglamento por separado; la sesión conjunta es un órgano distinto con su propio Reglamento.',
      },
    ],
    legal: 'Art. 72.1 CE',
    cluster: 'cluster_t5g_funcionamiento',
    difficulty: 2,
  },
  {
    stem: '¿Quién preside las sesiones conjuntas de las Cortes Generales y por qué reglamento se rigen?',
    prompt: 'Piensa en la Cámara cuyo Presidente asume la dirección y en el texto que regula esa reunión.',
    key: 'A',
    correct: {
      text: 'El Presidente del Congreso, con un Reglamento de las Cortes aprobado por mayoría absoluta de cada Cámara.',
      rule: 'El art. 72.2 CE atribuye la presidencia de las sesiones conjuntas al Presidente del Congreso y las somete a un Reglamento de las Cortes Generales aprobado por mayoría absoluta de cada Cámara.',
    },
    distractors: [
      {
        text: 'El Presidente del Senado, con el Reglamento del Senado aprobado por mayoría simple de los presentes.',
        trap: 'wrong_competent_body',
        why: 'La presidencia corresponde al Presidente del Congreso y el Reglamento aplicable es el de las Cortes Generales, no el del Senado.',
      },
      {
        text: 'Los Presidentes de ambas Cámaras, alternativamente, con el Reglamento que cada una apruebe por separado.',
        trap: 'conceptual_merger',
        why: 'La presidencia no es alterna ni compartida: la Constitución la atribuye en exclusiva al Presidente del Congreso.',
      },
      {
        text: 'El Presidente del Congreso, con el Reglamento del Congreso aprobado por mayoría absoluta de esa Cámara.',
        trap: 'partial_rule_accuracy',
        why: 'Acierta la presidencia, pero el Reglamento es el común de las Cortes Generales y requiere mayoría absoluta de las dos Cámaras.',
      },
    ],
    legal: 'Art. 72.2 CE',
    cluster: 'cluster_t5g_funcionamiento',
    difficulty: 2,
  },
  {
    stem: '¿Cuáles son los dos períodos ordinarios de sesiones de las Cámaras?',
    prompt: 'El profesor advirtió que esta pregunta ya cayó en un examen anterior.',
    key: 'A',
    correct: {
      text: 'Septiembre a diciembre y febrero a junio.',
      rule: 'El art. 73.1 CE establece dos períodos ordinarios anuales: el primero de septiembre a diciembre y el segundo de febrero a junio.',
    },
    distractors: [
      {
        text: 'Enero a abril y julio a octubre, con una interrupción en el período estival.',
        trap: 'temporal_confusion',
        why: 'Los períodos constitucionales son septiembre-diciembre y febrero-junio, no los que se indican.',
      },
      {
        text: 'Septiembre a diciembre y enero a junio, incluyendo el mes de enero en el segundo período.',
        trap: 'numeric_substitution',
        why: 'El segundo período comienza en febrero; enero queda fuera de los períodos ordinarios.',
      },
      {
        text: 'Un único período continuo de septiembre a junio, sin subdivisiones ni recesos parlamentarios.',
        trap: 'overbroad_statement',
        why: 'La Constitución establece expresamente dos períodos ordinarios diferenciados.',
      },
    ],
    legal: 'Art. 73.1 CE',
    cluster: 'cluster_t5g_funcionamiento',
    difficulty: 1,
  },
  {
    stem: '¿Quiénes pueden pedir la convocatoria de sesiones extraordinarias según el texto consolidado del BOE?',
    prompt: 'Aquí el profesor y el PDF dijeron una cosa y el precepto dice otra; quédate con el precepto.',
    key: 'A',
    correct: {
      text: 'El Gobierno, la Diputación Permanente o la mayoría absoluta de los miembros de cualquiera de las Cámaras.',
      rule: 'El art. 73.2 CE permite reunir las Cámaras en sesiones extraordinarias a petición del Gobierno, de la Diputación Permanente o de la mayoría absoluta de los miembros de cualquiera de las Cámaras. Basta, por tanto, la mayoría absoluta de una sola de ellas; no se exige petición conjunta de ambas.',
    },
    distractors: [
      {
        text: 'El Gobierno, la Diputación Permanente o la mayoría absoluta de cada una de las Cámaras de forma conjunta.',
        trap: 'partial_rule_accuracy',
        why: 'El texto consolidado dice «cualquiera de las Cámaras», no «cada Cámara»: basta la mayoría absoluta de una sola.',
      },
      {
        text: 'Solo el Gobierno y el Presidente del Congreso, sin intervención de la Diputación Permanente.',
        trap: 'wrong_competent_body',
        why: 'La Diputación Permanente es uno de los tres actores legitimados por el art. 73.2 CE.',
      },
      {
        text: 'Cualquier grupo parlamentario, con independencia de su tamaño, mediante solicitud dirigida a la Mesa.',
        trap: 'overbroad_statement',
        why: 'No basta la iniciativa de un grupo: se requiere mayoría absoluta de los miembros de una Cámara o petición de los otros dos actores.',
      },
    ],
    legal: 'Art. 73.2 CE (BOE-A-1978-31229, texto consolidado)',
    cluster: 'cluster_t5g_funcionamiento',
    difficulty: 3,
  },
  {
    stem: '¿Cómo se adoptan las decisiones de las Cortes previstas en los artículos 94.1, 145.2 y 158.2 CE y quién las inicia?',
    prompt: 'Separa el régimen de mayoría del órgano que empieza el procedimiento en cada supuesto.',
    key: 'A',
    correct: {
      text: 'Por mayoría de cada Cámara; los tratados los inicia el Congreso y los convenios y el Fondo, el Senado.',
      rule: 'El art. 74.2 CE dispone que esas decisiones se adoptan por mayoría de cada una de las Cámaras; el procedimiento se inicia por el Congreso en el primer caso y por el Senado en los otros dos, con Comisión Mixta paritaria en caso de desacuerdo y decisión final del Congreso por mayoría absoluta.',
    },
    distractors: [
      {
        text: 'Por mayoría absoluta de cada Cámara; todos los procedimientos se inician por el Senado y decide el Congreso por mayoría simple.',
        trap: 'rule_exception_swap',
        why: 'El texto no exige mayoría absoluta en cada Cámara, los tratados los inicia el Congreso y el desempate exige mayoría absoluta del Congreso.',
      },
      {
        text: 'Por mayoría de cada Cámara; los convenios entre Comunidades Autónomas los inicia el Congreso y los tratados el Senado.',
        trap: 'conceptual_merger',
        why: 'Invierte los órganos de iniciación: los tratados corresponden al Congreso y los convenios y el Fondo al Senado.',
      },
      {
        text: 'Por mayoría simple conjunta en sesión de las dos Cámaras, sin Comisión Mixta ni intervención posterior del Congreso.',
        trap: 'factual_misapplication',
        why: 'La decisión se adopta por cada Cámara, se prevé una Comisión Mixta y el Congreso decide en último término por mayoría absoluta.',
      },
    ],
    legal: 'Art. 74.2 CE',
    cluster: 'cluster_t5g_funcionamiento',
    difficulty: 3,
  },
  {
    stem: '¿Qué materias no pueden delegarse en las Comisiones Legislativas Permanentes?',
    prompt: 'Piensa en las materias reservadas al Pleno por su importancia y por su régimen especial.',
    key: 'A',
    correct: {
      text: 'Reforma constitucional, cuestiones internacionales, leyes orgánicas y de bases y Presupuestos Generales del Estado.',
      rule: 'El art. 75.3 CE exceptúa de la delegación en Comisiones Legislativas Permanentes la reforma constitucional, las cuestiones internacionales, las leyes orgánicas y de bases y los Presupuestos Generales del Estado.',
    },
    distractors: [
      {
        text: 'Solo la reforma constitucional y los Presupuestos Generales del Estado; el resto puede delegarse libremente.',
        trap: 'hyper_narrow_statement',
        why: 'La lista constitucional comprende también las cuestiones internacionales y las leyes orgánicas y de bases.',
      },
      {
        text: 'Todas las proposiciones de ley, sin excepción, porque el Pleno no puede delegar ninguna aprobación normativa.',
        trap: 'absolute_relative_confusion',
        why: 'El art. 75.2 CE admite la delegación de proyectos y proposiciones de ley; solo excluye las materias del apartado 3.',
      },
      {
        text: 'Las leyes ordinarias y los decretos-leyes, pero no las cuestiones internacionales ni las leyes de bases.',
        trap: 'wrong_legal_object',
        why: 'Las leyes ordinarias sí pueden delegarse y los decretos-leyes no son objeto de delegación parlamentaria, mientras que sí lo están las materias citadas.',
      },
    ],
    legal: 'Art. 75 CE',
    cluster: 'cluster_t5g_funcionamiento',
    difficulty: 2,
  },
  {
    stem: '¿Cómo pueden presentarse las peticiones a las Cámaras y qué obligación tiene el Gobierno al recibirlas?',
    prompt: 'Fíjate en el verbo que el profesor subrayó al explicar este punto.',
    key: 'A',
    correct: {
      text: 'Solo por escrito; el Gobierno está obligado a explicarse sobre su contenido.',
      rule: 'El art. 77 CE admite peticiones individuales y colectivas siempre por escrito, prohíbe la presentación directa por manifestaciones ciudadanas y obliga al Gobierno a explicarse sobre el contenido de las que las Cámaras le remitan.',
    },
    distractors: [
      {
        text: 'Pueden presentarse en manifestación ciudadana y el Gobierno está obligado a cumplir lo solicitado en el plazo de un mes.',
        trap: 'rule_exception_swap',
        why: 'La presentación directa por manifestaciones está prohibida y el Gobierno se limita a explicarse, no a cumplir la petición.',
      },
      {
        text: 'Solo por escrito, pero el Gobierno puede responder que no dará explicación alguna si la petición no viene firmada por un diputado.',
        trap: 'factual_misapplication',
        why: 'La obligación de explicarse se activa cuando las Cámaras lo exigen, sin que se requiera firma de un diputado.',
      },
      {
        text: 'Solo por vía telemática y el Gobierno debe ejecutar la petición en el siguiente período ordinario de sesiones.',
        trap: 'overbroad_statement',
        why: 'La Constitución exige forma escrita, no necesariamente telemática, y no impone al Gobierno una obligación de ejecución.',
      },
    ],
    legal: 'Art. 77 CE',
    cluster: 'cluster_t5g_funcionamiento',
    difficulty: 2,
  },
  {
    stem: '¿Hasta cuándo ejerce sus funciones la Diputación Permanente si se disuelven las Cámaras?',
    prompt: 'El profesor insistió en que no se disuelve el día de las elecciones, sino en otro momento posterior.',
    key: 'A',
    correct: {
      text: 'Hasta que se constituyen las nuevas Cortes Generales.',
      rule: 'El art. 78.3 CE dispone que, expirado el mandato o en caso de disolución, las Diputaciones Permanentes siguen ejerciendo sus funciones hasta la constitución de las nuevas Cortes Generales.',
    },
    distractors: [
      {
        text: 'Hasta el día mismo de la celebración de las elecciones generales.',
        trap: 'temporal_confusion',
        why: 'La Constitución fija como término la constitución de las nuevas Cortes, no la fecha de los comicios.',
      },
      {
        text: 'Hasta que el Rey nombra al Presidente del Gobierno, sin esperar a la constitución de las Cortes.',
        trap: 'wrong_competent_body',
        why: 'El nombramiento del Presidente no es el momento señalado por el art. 78.3 CE.',
      },
      {
        text: 'Hasta que la Junta Electoral Central proclama los resultados definitivos de las elecciones.',
        trap: 'factual_misapplication',
        why: 'La proclamación de resultados no sustituye al hecho constitucionalmente previsto: la constitución de las nuevas Cortes.',
      },
    ],
    legal: 'Art. 78 CE',
    cluster: 'cluster_t5g_funcionamiento',
    difficulty: 2,
  },
  {
    stem: '¿Qué mayorías exige el artículo 79 CE para reunir y aprobar acuerdos en las Cámaras?',
    prompt: 'Separa el quórum de constitución de la mayoría necesaria para aprobar, sin olvidar el carácter del voto.',
    key: 'A',
    correct: {
      text: 'Asistencia de la mayoría de los miembros y aprobación por mayoría de los presentes; el voto es personal.',
      rule: 'El art. 79 CE exige reunión reglamentaria con asistencia de la mayoría de los miembros para adoptar acuerdos y su aprobación por mayoría de los miembros presentes, sin perjuicio de las mayorías especiales; el voto de Senadores y Diputados es personal e indelegable.',
    },
    distractors: [
      {
        text: 'Asistencia de la mayoría de los presentes y aprobación por mayoría absoluta de todos los miembros, con voto delegable.',
        trap: 'rule_exception_swap',
        why: 'Invierte los términos: el quórum se refiere a la mayoría de los miembros y la aprobación a la de los presentes; además, el voto no es delegable.',
      },
      {
        text: 'Asistencia de un tercio de los miembros y aprobación por mayoría simple de ese tercio, salvo en las Comisiones.',
        trap: 'numeric_substitution',
        why: 'El quórum constitucional es la mayoría de los miembros, no un tercio, y la regla se aplica a las Cámaras.',
      },
      {
        text: 'No se exige quórum alguno y basta la mayoría de los votos emitidos, pudiendo delegar el voto en otro parlamentario.',
        trap: 'absolute_relative_confusion',
        why: 'La Constitución impone un quórum de asistencia y declara el voto personal e indelegable.',
      },
    ],
    legal: 'Art. 79 CE',
    cluster: 'cluster_t5g_funcionamiento',
    difficulty: 2,
  },

  // 42-48 — Funciones
  {
    stem: '¿Cómo pueden delegar las Cortes Generales en el Gobierno la potestad de dictar normas con rango de ley para formar textos articulados?',
    prompt: 'Contrasta las dos formas de delegación según el tipo de texto que se pretende obtener.',
    key: 'A',
    correct: {
      text: 'Mediante ley de bases; la ley ordinaria se reserva para refundir textos.',
      rule: 'El art. 82 CE permite la delegación por ley de bases para la formación de textos articulados y por ley ordinaria para refundir varios textos legales en uno solo; la delegación la otorgan las Cortes Generales, no el Congreso en solitario.',
    },
    distractors: [
      {
        text: 'Mediante ley ordinaria; la ley de bases se reserva para la refundición de textos legales.',
        trap: 'rule_exception_swap',
        why: 'Invierte los instrumentos: la ley de bases produce textos articulados y la ley ordinaria, textos refundidos.',
      },
      {
        text: 'Mediante resolución de la Mesa del Congreso, sin intervención del Senado ni ley habilitante alguna.',
        trap: 'wrong_competent_body',
        why: 'La delegación legislativa exige una ley; no puede hacerla la Mesa de una Cámara por resolución.',
      },
      {
        text: 'Mediante ley orgánica, por tratarse de una materia reservada a mayoría absoluta en las dos Cámaras.',
        trap: 'wrong_legal_object',
        why: 'La Constitución no exige ley orgánica para delegar: distingue entre ley de bases y ley ordinaria.',
      },
    ],
    legal: 'Art. 82 CE',
    cluster: 'cluster_t5g_funciones',
    pair: 'pair_t5g_delegacion_vs_decreto_ley',
    difficulty: 2,
  },
  {
    stem: '¿Quién dicta un decreto-ley y qué Cámara ejerce el control parlamentario posterior sobre esa norma?',
    prompt: 'Separa el contexto de la delegación del contexto de la urgencia unilateral del Ejecutivo.',
    key: 'A',
    correct: {
      text: 'Lo dicta el Gobierno y lo controla el Congreso, pronunciándose sobre su convalidación o derogación.',
      rule: 'El art. 86 CE faculta al Gobierno para dictar decretos-leyes por extraordinaria y urgente necesidad y exige que sean sometidos a debate y votación de la totalidad del Congreso, que se pronuncia expresamente sobre su convalidación o derogación.',
    },
    distractors: [
      {
        text: 'Lo dictan las Cortes Generales por delegación y lo convalida el Senado en el plazo de dos meses.',
        trap: 'conceptual_merger',
        why: 'El decreto-ley no es una delegación de las Cortes: lo dicta el Gobierno y su control corresponde al Congreso.',
      },
      {
        text: 'Lo dicta el Gobierno y lo convalida el Tribunal Constitucional a petición del Presidente del Congreso.',
        trap: 'wrong_competent_body',
        why: 'El control parlamentario del decreto-ley corresponde al Congreso, no al Tribunal Constitucional.',
      },
      {
        text: 'Lo dicta el Rey a propuesta del Gobierno y lo deroga la Diputación Permanente si las Cámaras están disueltas.',
        trap: 'factual_misapplication',
        why: 'El decreto-ley es una disposición del Gobierno; la Diputación Permanente solo asume las facultades del art. 86 en caso de disolución.',
      },
    ],
    legal: 'Art. 86 CE',
    cluster: 'cluster_t5g_funciones',
    pair: 'pair_t5g_delegacion_vs_decreto_ley',
    difficulty: 3,
  },
  {
    stem: '¿A quién corresponde elegir al Presidente del Gobierno según la función de control que vimos en clase?',
    prompt: 'Recuerda la distinción entre quien decide políticamente y quien da forma jurídica a la decisión.',
    key: 'A',
    correct: {
      text: 'Al Congreso de los Diputados; el Rey solo materializa lo ya decidido.',
      rule: 'El art. 99 CE atribuye al Congreso la elección del Presidente del Gobierno; el Rey propone al candidato en el procedimiento constitucional, pero no elige libremente, sino que da forma a lo decidido por la Cámara.',
    },
    distractors: [
      {
        text: 'Al Rey, que designa libremente al candidato sin necesidad de la ratificación del Congreso.',
        trap: 'wrong_competent_body',
        why: 'El Rey no elige al Presidente: el art. 99 CE atribuye la elección al Congreso y el refrendo de la propuesta y nombramiento al Presidente del Congreso.',
      },
      {
        text: 'A las Cortes Generales en sesión conjunta, por mayoría absoluta de cada Cámara.',
        trap: 'conceptual_merger',
        why: 'La investidura es competencia del Congreso, no de una sesión conjunta de las dos Cámaras.',
      },
      {
        text: 'Al Tribunal Constitucional, que designa al candidato con mayor apoyo parlamentario tras un incidente de filtración.',
        trap: 'factual_misapplication',
        why: 'Ninguna función de investidura corresponde al Tribunal Constitucional.',
      },
    ],
    legal: 'Art. 99 CE',
    cluster: 'cluster_t5g_funciones',
    difficulty: 2,
  },
  {
    stem: '¿Quién toma la iniciativa en la moción de censura y quién en la cuestión de confianza?',
    prompt: 'El profesor lo resumió diciendo que lo que cambiaba era quién presentaba cada figura.',
    key: 'A',
    correct: {
      text: 'La moción la presentan los diputados de la oposición; la confianza la plantea el propio Presidente del Gobierno.',
      rule: 'El art. 100 CE atribuye la iniciativa de la moción de censura a los diputados, mientras que el art. 101 CE permite al Presidente del Gobierno plantear la cuestión de confianza sobre su programa o una decisión política.',
    },
    distractors: [
      {
        text: 'La moción la presenta el Presidente del Gobierno y la confianza la oposición, invirtiendo los papeles.',
        trap: 'rule_exception_swap',
        why: 'Es exactamente al revés: la oposición presenta la moción y el Presidente plantea la cuestión de confianza.',
      },
      {
        text: 'Ambas figuras las presenta el Presidente del Congreso, previo acuerdo de la Junta de Portavoces.',
        trap: 'wrong_competent_body',
        why: 'Ni el Presidente del Congreso ni la Junta de Portavoces toman la iniciativa de estas figuras de control.',
      },
      {
        text: 'La moción la presenta el Grupo Parlamentario mayoritario y la confianza cualquier diputado con el apoyo de diez miembros.',
        trap: 'conceptual_merger',
        why: 'La moción es una iniciativa de los diputados opositor y la confianza es exclusivamente del Presidente del Gobierno.',
      },
    ],
    legal: 'Arts. 100 y 101 CE',
    cluster: 'cluster_t5g_funciones',
    pair: 'pair_t5g_mocion_vs_confianza',
    difficulty: 2,
  },
  {
    stem: '¿Qué facultad tiene el Congreso en materia de estados de alarma, excepción y sitio?',
    prompt: 'No mezcles los tres estados ni el papel del Gobierno con el de la Cámara.',
    key: 'A',
    correct: {
      text: 'Autoriza la prórroga del alarma, autoriza el excepción o su prórroga y declara el sitio.',
      rule: 'El art. 116 CE atribuye al Congreso la autorización de la prórroga del estado de alarma, la autorización del estado de excepción o su prórroga y la declaración del estado de sitio; el Gobierno declara el alarma y propone los otros dos.',
    },
    distractors: [
      {
        text: 'Declara los tres estados y el Gobierno solo ejecuta las medidas que el Congreso le ordene.',
        trap: 'overbroad_statement',
        why: 'El Gobierno declara el estado de alarma y propone la excepción; el Congreso no declara los tres estados.',
      },
      {
        text: 'Autoriza la declaración del alarma y declara el excepción, pero no interviene en el sitio.',
        trap: 'rule_exception_swap',
        why: 'Es al revés: el Gobierno declara el alarma, el Congreso autoriza la excepción y declara el sitio.',
      },
      {
        text: 'Solo recibe información del Gobierno, sin poder de autorización ni declaración en ninguno de los tres estados.',
        trap: 'absolute_relative_confusion',
        why: 'El art. 116 CE reconoce al Congreso facultades decisivas de autorización y declaración en los estados de excepción y sitio.',
      },
    ],
    legal: 'Art. 116 CE',
    cluster: 'cluster_t5g_funciones',
    difficulty: 3,
  },
  {
    stem: '¿Qué órgano elabora los Presupuestos Generales del Estado y cuál es la función de las Cortes sobre ellos?',
    prompt: 'Separar la iniciativa presupuestaria del examen y aprobación parlamentarios.',
    key: 'A',
    correct: {
      text: 'Los elabora el Gobierno; las Cortes los examinan, enmiendan y aprueban.',
      rule: 'El art. 134.1 CE atribuye al Gobierno la elaboración de los Presupuestos Generales del Estado y a las Cortes Generales su examen, enmienda y aprobación; el art. 134.3 exige presentarlos al menos tres meses antes de la expiración de los del año anterior.',
    },
    distractors: [
      {
        text: 'Los elabora el Congreso y el Gobierno se limita a ejecutarlos sin poder de enmienda ni observación.',
        trap: 'wrong_competent_body',
        why: 'La iniciativa presupuestaria es del Gobierno y el control parlamentario corresponde a las Cortes Generales.',
      },
      {
        text: 'Los elabora el Ministerio de Hacienda y las Cortes solo pueden aprobarlos o rechazarlos en bloque, sin enmiendas.',
        trap: 'hyper_narrow_statement',
        why: 'Las Cortes pueden examinarlos y enmendarlos, no solo votarlos en bloque.',
      },
      {
        text: 'Los elabora el Gobierno y los aprueba el Senado en solitario, con el informe previo del Tribunal de Cuentas.',
        trap: 'conceptual_merger',
        why: 'La aprobación corresponde a las Cortes Generales, no al Senado en solitario, y no se exige informe previo del Tribunal de Cuentas.',
      },
    ],
    legal: 'Art. 134.1 y 134.3 CE',
    cluster: 'cluster_t5g_funciones',
    difficulty: 2,
  },
  {
    stem: '¿Qué regla establece el artículo 134 CE sobre los tributos en la ley de Presupuestos y sobre su prórroga?',
    prompt: 'Piensa en la diferencia entre crear y modificar, y en lo que ocurre si no se aprueban a tiempo.',
    key: 'A',
    correct: {
      text: 'No puede crear tributos; sí puede modificarlos si una ley sustantiva lo prevé, y se prorrogan automáticamente.',
      rule: 'El art. 134.7 CE prohíbe a la Ley de Presupuestos crear tributos y le permite modificarlos cuando una ley tributaria sustantiva así lo prevea; el art. 134.4 establece la prórroga automática de los presupuestos anteriores si no se aprueban los nuevos antes del primer día del ejercicio.',
    },
    distractors: [
      {
        text: 'Puede crear tributos, pero no modificarlos, y los presupuestos caducan si no se aprueban en el plazo legal.',
        trap: 'rule_exception_swap',
        why: 'Invierte la regla: no puede crear tributos, sí modificarlos con habilitación legal, y los anteriores se prorrogan automáticamente.',
      },
      {
        text: 'No puede crear ni modificar tributos en ningún supuesto, y el Gobierno debe dictar un decreto-ley de prórroga.',
        trap: 'absolute_relative_confusion',
        why: 'Sí se admiten modificaciones previstas por ley sustantiva y la prórroga es automática, sin decreto-ley.',
      },
      {
        text: 'Puede crear tributos de carácter anual y la prórroga requiere mayoría absoluta del Congreso para cada ejercicio.',
        trap: 'factual_misapplication',
        why: 'La Constitución prohíbe crear tributos en la ley de presupuestos y la prórroga no exige una votación específica.',
      },
    ],
    legal: 'Art. 134.4 y 134.7 CE',
    cluster: 'cluster_t5g_funciones',
    difficulty: 3,
  },

  // 49-50 — Órganos internos y grupos parlamentarios
  {
    stem: '¿Cómo se compone la Mesa del Congreso y en qué se diferencia de la del Senado?',
    prompt: 'Recuerda los cargos y el número de Vicepresidencias de cada Cámara.',
    key: 'A',
    correct: {
      text: 'Congreso: un Presidente, cuatro Vicepresidencias y cuatro Secretarías; Senado: dos Vicepresidencias.',
      rule: 'La Mesa del Congreso se compone de un Presidente, cuatro Vicepresidentes y cuatro Secretarios, mientras que la del Senado tiene un Presidente, dos Vicepresidentes y cuatro Secretarios.',
    },
    distractors: [
      {
        text: 'Congreso: un Presidente, dos Vicepresidencias y cuatro Secretarías; Senado: cuatro Vicepresidencias.',
        trap: 'numeric_substitution',
        why: 'Invierte el número de Vicepresidencias: el Congreso tiene cuatro y el Senado dos.',
      },
      {
        text: 'Ambas Mesas tienen un Presidente, tres Vicepresidencias y tres Secretarías, con idéntica composición.',
        trap: 'conceptual_merger',
        why: 'Las composiciones no son idénticas: difieren en el número de Vicepresidencias y coinciden en las Secretarías.',
      },
      {
        text: 'Congreso: un Presidente y cuatro Vicepresidencias, sin Secretarías; Senado: dos Vicepresidencias y seis Secretarías.',
        trap: 'partial_rule_accuracy',
        why: 'Ambas Mesas incluyen cuatro Secretarías; la diferencia está en las Vicepresidencias.',
      },
    ],
    legal: 'Reglamento del Congreso y Reglamento del Senado',
    cluster: 'cluster_t5g_organos_grupos',
    difficulty: 2,
  },
  {
    stem: '¿Qué umbrales alternativos permiten constituir grupo parlamentario en el Congreso desde la próxima legislatura?',
    prompt: 'El profesor advirtió que los tribunales suelen preguntar lo modificado hace poco; compara el antes y el después.',
    key: 'A',
    correct: {
      text: 'Cinco escaños y una media del 10 % en circunscripciones con representación o el 3 % nacional.',
      rule: 'La reforma del art. 23.1 del Reglamento del Congreso de 23 de julio de 2026 (BOE-A-2026-16353), con entrada en vigor en la XVI legislatura, mantiene el mínimo de 15 diputados y de 5 escaños, pero sustituye el 15 % de los votos de las circunscripciones presentadas o el 5 % nacional por una media del 10 % en las circunscripciones donde se obtuvo representación o el 3 % de los votos válidos del conjunto de la Nación.',
    },
    distractors: [
      {
        text: 'Cinco escaños y el 15 % de los votos de las circunscripciones presentadas o el 5 % de los emitidos en la Nación.',
        trap: 'temporal_confusion',
        why: 'Es el régimen aplicable hasta el final de la legislatura actual; desde la próxima se aplican la media del 10 % y el 3 %.',
      },
      {
        text: 'Quince diputados y una media del 10 % en todas las circunscripciones, sin alternativa nacional alguna.',
        trap: 'partial_rule_accuracy',
        why: 'El umbral del 10 % es una media de las circunscripciones donde se obtuvo representación y existe la alternativa del 3 % nacional.',
      },
      {
        text: 'Cinco escaños y el 3 % de los votos de cada provincia en la que se haya presentado la formación política.',
        trap: 'numeric_precision',
        why: 'El 3 % se refiere al conjunto de la Nación; en las circunscripciones con representación se exige una media del 10 %.',
      },
    ],
    legal: 'Reglamento del Congreso, art. 23.1; BOE-A-2026-16353',
    cluster: 'cluster_t5g_organos_grupos',
    pair: 'pair_t5g_grupos_antes_vs_despues',
    difficulty: 3,
  },

  // 51-55 — Art. 135 CE y leyes de transferencia (clase 30-11, resto de 1.13 C/E)
  {
    stem: '¿Qué regla de disciplina presupuestaria imponen los artículos 135.1 y 135.2 CE al Estado y a las Comunidades Autónomas?',
    prompt: 'Piensa en quién fija el margen permitido y en relación con qué magnitud económica.',
    key: 'A',
    correct: {
      text: 'Adecuarse a la estabilidad; un texto orgánico fija su margen de déficit en relación con el PIB.',
      rule: 'El art. 135.1 CE obliga a todas las Administraciones Públicas a adecuar sus actuaciones al principio de estabilidad presupuestaria; el art. 135.2 CE prohíbe al Estado y a las Comunidades Autónomas incurrir en un déficit estructural que supere los márgenes establecidos, en su caso, por la Unión Europea, y encarga a una ley orgánica fijar el déficit estructural máximo permitido en relación con el producto interior bruto.',
    },
    distractors: [
      {
        text: 'Su margen de déficit lo fija cada ley anual de cuentas sin límite orgánico previo ni referencia al producto interior.',
        trap: 'factual_misapplication',
        why: 'El margen no lo fija la ley anual de presupuestos: lo fija una ley orgánica en relación con el PIB.',
      },
      {
        text: 'Solo el Estado debe ajustarse a esa disciplina; cada Comunidad Autónoma determina libremente su propio margen.',
        trap: 'absolute_relative_confusion',
        why: 'La regla obliga también a las Comunidades Autónomas, cuyo déficit estructural tiene el máximo fijado por ley orgánica.',
      },
      {
        text: 'El margen se determina por la deuda agregada de todas las Administraciones y lo aprueba el Senado por mayoría simple.',
        trap: 'wrong_competent_body',
        why: 'El parámetro es el déficit estructural en relación con el PIB, fijado por ley orgánica; no lo aprueba el Senado en solitario.',
      },
    ],
    legal: 'Arts. 135.1 y 135.2 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_funciones',
    difficulty: 2,
  },
  {
    stem: '¿Qué exigencia contempla el artículo 135.2 CE para las Entidades Locales?',
    prompt: 'No confundas el régimen local con el margen de déficit del Estado y de las Comunidades Autónomas.',
    key: 'A',
    correct: {
      text: 'Presentar sus cuentas en equilibrio presupuestario.',
      rule: 'El art. 135.2 CE, tras fijar el déficit estructural máximo del Estado y de las Comunidades Autónomas, dispone que las Entidades Locales deberán presentar equilibrio presupuestario.',
    },
    distractors: [
      {
        text: 'Ajustarse al mismo margen de déficit estructural que el Estado, fijado también en relación con el PIB nacional.',
        trap: 'conceptual_merger',
        why: 'Ese margen en relación con el PIB es el del Estado y las Comunidades Autónomas; a las Entidades Locales se les exige equilibrio.',
      },
      {
        text: 'Emitir deuda solo con autorización de su asamblea y sin ningún objetivo de equilibrio enunciado en la Constitución.',
        trap: 'factual_misapplication',
        why: 'La Constitución sí enuncia para ellas el equilibrio presupuestario; la autorización de deuda es la regla del apartado 3 para Estado y Comunidades.',
      },
      {
        text: 'Compensar cualquier desequilibrio con transferencias procedentes del Fondo de Compensación Interterritorial.',
        trap: 'wrong_legal_object',
        why: 'El Fondo de Compensación Interterritorial no es el instrumento del equilibrio local del art. 135.2 CE.',
      },
    ],
    legal: 'Art. 135.2 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_funciones',
    difficulty: 2,
  },
  {
    stem: '¿Quién debe autorizar la emisión de deuda pública o la contracción de crédito por el Estado y las Comunidades Autónomas?',
    prompt: 'Fíjate en el instrumento habilitante, no en el órgano que luego ejecuta la operación.',
    key: 'A',
    correct: {
      text: 'Haber obtenido una autorización legal previa para ambas operaciones.',
      rule: 'El art. 135.3 CE dispone que el Estado y las Comunidades Autónomas habrán de estar autorizados por ley para emitir deuda pública o contraer crédito.',
    },
    distractors: [
      {
        text: 'El Congreso por ley orgánica y, además, el Senado con una autorización anual para cada emisión concreta.',
        trap: 'hyper_narrow_statement',
        why: 'El precepto exige autorización por ley, sin ley orgánica ni autorización senatorial por emisión.',
      },
      {
        text: 'Su propio gobierno autonómico o el Consejo de Ministros, sin intervención de ninguna ley habilitante.',
        trap: 'factual_misapplication',
        why: 'Sin la previa autorización legal no cabe emitir deuda ni contraer crédito en los términos del art. 135.3 CE.',
      },
      {
        text: 'El Tribunal de Cuentas, mediante informe previo favorable sobre la sostenibilidad de cada operación concreta.',
        trap: 'wrong_competent_body',
        why: 'La habilitación es legal y previa; el Tribunal de Cuentas fiscaliza, pero no autoriza la deuda.',
      },
    ],
    legal: 'Art. 135.3 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_funciones',
    difficulty: 2,
  },
  {
    stem: '¿En qué tres situaciones pueden superarse los límites de déficit y deuda del artículo 135.4 CE?',
    prompt: 'Recuerda el catálogo cerrado y que su apreciación queda en manos del Congreso.',
    key: 'A',
    correct: {
      text: 'Catástrofe natural, recesión económica o emergencia extraordinaria fuera del control estatal.',
      rule: 'El art. 135.4 CE solo permite superar los límites de déficit estructural y de volumen de deuda pública en caso de catástrofes naturales, recesión económica o situaciones de emergencia extraordinaria que escapen al control del Estado y perjudiquen considerablemente la situación financiera o la sostenibilidad económica o social del Estado, apreciadas por la mayoría absoluta de los miembros del Congreso de los Diputados.',
    },
    distractors: [
      {
        text: 'Catástrofe natural, crecimiento elevado y superávit público sostenido durante tres ejercicios presupuestarios seguidos.',
        trap: 'rule_exception_swap',
        why: 'Solo coincide la catástrofe: el crecimiento y el superávit no son supuestos de superación de los límites.',
      },
      {
        text: 'Recesión económica, emergencia extraordinaria declarada por el Gobierno y sentencia del Tribunal Constitucional.',
        trap: 'true_but_irrelevant',
        why: 'La sentencia no es uno de los tres supuestos del art. 135.4 CE, y la emergencia debe escapar al control del Estado.',
      },
      {
        text: 'Emergencia extraordinaria que escape al control del Estado únicamente durante un mes natural de crisis.',
        trap: 'hyper_narrow_statement',
        why: 'El precepto no limita la emergencia extraordinaria a un mes: exige que escape al control estatal y perjudique considerablemente.',
      },
    ],
    legal: 'Art. 135.4 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_funciones',
    difficulty: 3,
  },
  {
    stem: '¿Mediante qué instrumento puede el Estado transferir o delegar facultades a una Comunidad Autónoma conforme al artículo 150.2 CE?',
    prompt: 'Atiende al rango de la norma habilitante y al tipo de facultades que pueden ser objeto de la operación.',
    key: 'A',
    correct: {
      text: 'Por ley orgánica, solo si la materia es susceptible por su propia naturaleza.',
      rule: 'El art. 150.2 CE permite al Estado transferir o delegar en las Comunidades Autónomas, mediante ley orgánica, facultades correspondientes a materia de titularidad estatal que por su propia naturaleza sean susceptibles de transferencia o delegación; la ley preverá en cada caso la correspondiente transferencia de medios financieros y las formas de control que se reserve el Estado.',
    },
    distractors: [
      {
        text: 'Por ley ordinaria, bastando que la Comunidad lo solicite en su Estatuto y acepte los medios financieros.',
        trap: 'wrong_legal_object',
        why: 'El instrumento es la ley orgánica; la solicitud estatutaria no sustituye ese rango ni el requisito de susceptibilidad.',
      },
      {
        text: 'Por decreto del Gobierno, con comunicación posterior a las Cortes y sin reserva de control estatal alguno.',
        trap: 'wrong_competent_body',
        why: 'No es un decreto gubernativo: exige ley orgánica, transferencia de medios y reserva de control por el Estado.',
      },
      {
        text: 'Por cualquier ley, aunque la materia sea exclusiva por naturaleza y sin transferir medios financieros.',
        trap: 'absolute_relative_confusion',
        why: 'Solo caben facultades de titularidad estatal susceptibles por su naturaleza, con medios financieros previstos en la ley.',
      },
    ],
    legal: 'Art. 150.2 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_funciones',
    difficulty: 3,
  },

  // 56-60 — Comisiones Permanentes del Senado y Tribunal de Cuentas (1.15-1.16)
  {
    stem: '¿Cómo se constituyen las demás Comisiones Permanentes Legislativas del Senado, además de las dos generales previstas?',
    prompt: 'Piensa en el momento de constitución de la Cámara y en la mayoría exigida para el acuerdo.',
    key: 'A',
    correct: {
      text: 'Por acuerdo del Pleno al comenzar la legislatura, con mayoría absoluta.',
      rule: 'Junto a la Comisión General de las Comunidades Autónomas y la Comisión General de las Entidades Locales, el Senado constituye al inicio de cada legislatura las demás Comisiones Permanentes Legislativas que aprueba su Pleno, requiriéndose para ese acuerdo mayoría absoluta.',
    },
    distractors: [
      {
        text: 'Por acuerdo de la Mesa al finalizar la legislatura, con mayoría simple de los miembros de la Cámara.',
        trap: 'temporal_confusion',
        why: 'El momento es el inicio de la legislatura y la mayoría exigida es absoluta, no simple.',
      },
      {
        text: 'Por designación del Presidente del Senado al constituirse cada grupo parlamentario de la Cámara Alta.',
        trap: 'wrong_competent_body',
        why: 'No las designa el Presidente: las aprueba el Pleno de la Cámara al inicio de la legislatura.',
      },
      {
        text: 'Por ley orgánica posterior, a propuesta de la Junta de Portavoces de la Cámara territorial.',
        trap: 'factual_misapplication',
        why: 'No se exige ley orgánica ni propuesta de la Junta: basta el acuerdo plenario con mayoría absoluta al inicio.',
      },
    ],
    legal: 'Reglamento del Senado, Comisiones Permanentes Legislativas',
    cluster: 'cluster_t5g_comisiones_tcuentas',
    difficulty: 2,
  },
  {
    stem: '¿Qué rasgo define a una Comisión Permanente no legislativa del Senado?',
    prompt: 'Contrástala con las legislativas y con las de investigación o especiales.',
    key: 'A',
    correct: {
      text: 'Debe nacer de una disposición legal, para asuntos fuera de las legislativas.',
      rule: 'Las Comisiones Permanentes no Legislativas del Senado son las que, con tal carácter, deben constituirse en virtud de una disposición legal para tratar asuntos fuera de las Comisiones Permanentes Legislativas, como peticiones, reglamento, nombramientos, incompatibilidades o suplicatorios.',
    },
    distractors: [
      {
        text: 'Se aprueba al inicio de la legislatura por mayoría absoluta para legislar sobre un sector concreto.',
        trap: 'rule_exception_swap',
        why: 'Eso describe a las Permanentes Legislativas adicionales, no a las no legislativas constituidas por disposición legal.',
      },
      {
        text: 'Se crea para un objetivo determinado no cubierto por ninguna otra comisión permanente de la Cámara.',
        trap: 'conceptual_merger',
        why: 'Ese es el rasgo de las Comisiones de Investigación o Especiales, no el de las no legislativas.',
      },
      {
        text: 'La integra solo la Mesa de la Cámara y decide sin necesidad de ninguna disposición legal habilitante.',
        trap: 'hyper_narrow_statement',
        why: 'Su nota es precisamente constituirse en virtud de una disposición legal; no es un órgano de la Mesa.',
      },
    ],
    legal: 'Reglamento del Senado, Comisiones Permanentes no Legislativas',
    cluster: 'cluster_t5g_comisiones_tcuentas',
    pair: 'pair_t5g_permanentes_vs_especiales',
    difficulty: 2,
  },
  {
    stem: '¿Para qué se crean las Comisiones de Investigación o Especiales del Senado?',
    prompt: 'Distingue su finalidad puntual de la permanencia propia de los otros tipos de comisión.',
    key: 'A',
    correct: {
      text: 'Para un objetivo concreto que ningún órgano permanente tiene asignado.',
      rule: 'Las Comisiones de Investigación o Especiales del Senado son las que se crean para un objetivo determinado que previamente no haya sido regulado en otra comisión, con frecuencia como estudio previo para legislar sobre una materia.',
    },
    distractors: [
      {
        text: 'Para aprobar al inicio de la legislatura la lista de comisiones legislativas que funcionarán en la Cámara.',
        trap: 'temporal_confusion',
        why: 'Esa aprobación inicial, con mayoría absoluta, corresponde al Pleno respecto de las Permanentes Legislativas.',
      },
      {
        text: 'Para sustituir a la Diputación Permanente mientras las Cortes Generales permanezcan disueltas.',
        trap: 'wrong_competent_body',
        why: 'La Diputación Permanente no es sustituida por estas comisiones: sigue ejerciendo sus funciones hasta constituirse las nuevas Cortes.',
      },
      {
        text: 'Para ejercer por delegación la aprobación de leyes orgánicas en nombre del Pleno de la Cámara Alta.',
        trap: 'factual_misapplication',
        why: 'Las leyes orgánicas no son delegables en Comisiones Legislativas Permanentes, y menos en comisiones especiales.',
      },
    ],
    legal: 'Reglamento del Senado, Comisiones de Investigación o Especiales',
    cluster: 'cluster_t5g_comisiones_tcuentas',
    pair: 'pair_t5g_permanentes_vs_especiales',
    difficulty: 2,
  },
  {
    stem: '¿Qué posición ocupa el Tribunal de Cuentas respecto de las Cortes Generales y cuál es su función delegada?',
    prompt: 'No lo sitúes en el Poder Judicial: piensa en a quién fiscaliza y por encargo de quién.',
    key: 'A',
    correct: {
      text: 'Depende directamente de ellas y fiscaliza cuentas y gestión por delegación parlamentaria.',
      rule: 'El art. 136.1 CE lo configura como el supremo órgano fiscalizador de las cuentas y de la gestión económica del Estado y del sector público, que dependerá directamente de las Cortes Generales y ejercerá sus funciones por delegación de ellas en el examen y comprobación de la Cuenta General del Estado; las cuentas del Estado y del sector público estatal se rendirán al Tribunal de Cuentas.',
    },
    distractors: [
      {
        text: 'Es un órgano del Poder Judicial y solo verifica la legalidad penal de los gastos públicos ejecutados.',
        trap: 'conceptual_merger',
        why: 'Aunque se llame Tribunal, depende de las Cortes Generales y fiscaliza cuentas y gestión, no delitos.',
      },
      {
        text: 'Depende del Gobierno y le audita por iniciativa propia, sin rendir cuentas ante las Cortes Generales.',
        trap: 'wrong_competent_body',
        why: 'La dependencia directa es de las Cortes Generales y actúa por delegación de ellas, no del Gobierno.',
      },
      {
        text: 'Asesora a la Corona en su Casa y fiscaliza únicamente las cuentas anuales de la Casa del Rey cada año.',
        trap: 'wrong_legal_object',
        why: 'Fiscaliza las cuentas y la gestión económica del Estado y del sector público; la auditoría de la Casa Real es solo una aplicación.',
      },
    ],
    legal: 'Art. 136.1 y 136.2 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_comisiones_tcuentas',
    difficulty: 2,
  },
  {
    stem: '¿Qué estatuto comparten los miembros de ese órgano fiscalizador según el artículo 136.3 CE?',
    prompt: 'Busca la equiparación expresa que hace la Constitución con otro poder del Estado.',
    key: 'A',
    correct: {
      text: 'Independencia e inamovilidad, con incompatibilidades equiparadas a la judicatura.',
      rule: 'El art. 136.3 CE dispone que los miembros del Tribunal de Cuentas gozarán de la misma independencia e inamovilidad y estarán sometidos a las mismas incompatibilidades que los Jueces.',
    },
    distractors: [
      {
        text: 'Permanencia temporal renovable y dedicación compatible con cualquier cargo político o administrativo.',
        trap: 'rule_exception_swap',
        why: 'La Constitución les reconoce independencia e inamovilidad como a los Jueces, no una permanencia a disposición política.',
      },
      {
        text: 'Nombramiento vitalicio y ausencia de incompatibilidades, como corresponde a un asesor externo eventual.',
        trap: 'absolute_relative_confusion',
        why: 'No hay vitaliciedad ni ausencia de incompatibilidades: están sometidos a las mismas que los Jueces.',
      },
      {
        text: 'Subordinación al Ministro de Hacienda y revisión anual de su mandato por acuerdo del Congreso.',
        trap: 'wrong_competent_body',
        why: 'Su equiparación es con los Jueces en independencia, inamovilidad e incompatibilidades, no una subordinación ministerial.',
      },
    ],
    legal: 'Art. 136.3 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_comisiones_tcuentas',
    difficulty: 2,
  },

  // 61 — Voto ponderado en la Junta de Portavoces (repaso 1.14)
  {
    stem: '¿Cómo se valora el voto emitido por cada portavoz en la Junta de Portavoces de su Cámara?',
    prompt: 'Piensa en el peso relativo de un grupo numeroso frente a uno mínimo.',
    key: 'A',
    correct: {
      text: 'Según los miembros que integran el grupo al que representa.',
      rule: 'En la Junta de Portavoces el análisis se hace siempre en función del criterio de voto ponderado: el voto de cada portavoz vale en proporción al número de diputados o miembros que forma su grupo parlamentario.',
    },
    distractors: [
      {
        text: 'Vale exactamente lo mismo para todos los grupos, con independencia de su tamaño parlamentario.',
        trap: 'factual_misapplication',
        why: 'No es un voto igualitario entre portavoces: se pondera por el tamaño del grupo representado.',
      },
      {
        text: 'Lo emite el Presidente de la Cámara ponderando la antigüedad de cada formación política representada.',
        trap: 'wrong_competent_body',
        why: 'El voto es de cada portavoz y se pondera por miembros del grupo, no por antigüedad ni lo emite el Presidente por ellos.',
      },
      {
        text: 'Se duplica cuando el grupo obtuvo representación en varias circunscripciones en las elecciones generales.',
        trap: 'numeric_precision',
        why: 'La ponderación atiende al número de miembros del grupo, no a las circunscripciones donde obtuvo escaños.',
      },
    ],
    legal: 'Reglamento del Congreso, Junta de Portavoces (voto ponderado)',
    cluster: 'cluster_t5g_organos_grupos',
    difficulty: 2,
  },

  // 62-85 — Elaboración de las leyes: iniciativa, tramitación, normas con rango de ley y referéndum (Bloque 2)
  {
    stem: 'Un texto normativo llega a las Cortes aprobado en el Consejo de Ministros. ¿Por qué vía de iniciativa entra?',
    prompt: 'Fíjate en quién ha aprobado el texto antes de remitirlo a la Cámara Baja.',
    key: 'A',
    correct: {
      text: 'Como proyecto de ley, iniciativa exclusiva del Gobierno.',
      rule: 'El art. 87.1 CE atribuye la iniciativa legislativa al Gobierno, al Congreso y al Senado, y el art. 88 CE dispone que los proyectos de ley serán aprobados por el Consejo de Ministros y se someterán al Congreso de los Diputados. El proyecto es la vía propia del Ejecutivo.',
    },
    distractors: [
      {
        text: 'Como proposición de ley suscrita por un diputado con catorce firmas adicionales de la Cámara Baja.',
        trap: 'rule_exception_swap',
        why: 'Esa es la proposición parlamentaria, no el texto aprobado por el Consejo de Ministros.',
      },
      {
        text: 'Como proposición de una Asamblea autonómica delegando a tres miembros para su defensa en el Pleno.',
        trap: 'conceptual_merger',
        why: 'La vía de las Asambleas del art. 87.2 CE no pasa por la aprobación previa en Consejo de Ministros.',
      },
      {
        text: 'Como iniciativa popular acreditada con las firmas exigidas para presentar proposiciones ciudadanas ante la Mesa.',
        trap: 'wrong_legal_object',
        why: 'La iniciativa popular desemboca en proposición, no en proyecto aprobado por el Gobierno en Consejo de Ministros.',
      },
    ],
    legal: 'Arts. 87.1 y 88 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_elaboracion_leyes',
    pair: 'pair_t5g_proyecto_vs_proposicion',
    difficulty: 2,
  },
  {
    stem: '¿Qué apoyo inicial exige la vía de proposición en la Cámara Baja?',
    prompt: 'Cuenta al promotor y a quienes deben acompañar su firma según el Reglamento.',
    key: 'A',
    correct: {
      text: 'La firma de otros catorce parlamentarios además del promotor.',
      rule: 'La proposición de ley en el Congreso se presenta por un diputado con la firma de catorce miembros más de la Cámara, de modo que el impulso inicial suma quince voluntades.',
    },
    distractors: [
      {
        text: 'La firma de veinticinco parlamentarios o, en su defecto, la de un grupo parlamentario completo.',
        trap: 'rule_exception_swap',
        why: 'Ese es el umbral de la Cámara Alta, no el del Congreso.',
      },
      {
        text: 'El acuerdo favorable del Consejo de Ministros antes de registrar el texto en la Mesa de la Cámara.',
        trap: 'wrong_competent_body',
        why: 'El acuerdo en Consejo de Ministros es propio del proyecto gubernamental, no de la proposición parlamentaria.',
      },
      {
        text: 'La delegación en tres miembros de una Asamblea para defender el texto ante el Pleno reunido en sesión.',
        trap: 'conceptual_merger',
        why: 'Los tres delegados son la figura de las Asambleas autonómicas del art. 87.2 CE, no un requisito de la proposición del Congreso.',
      },
    ],
    legal: 'Reglamento del Congreso, proposiciones de ley',
    cluster: 'cluster_t5g_elaboracion_leyes',
    pair: 'pair_t5g_iniciativa_congreso_vs_senado',
    difficulty: 2,
  },
  {
    stem: '¿Qué alternativas de impulso contempla la proposición en la Cámara Alta?',
    prompt: 'Compara el número exigido con el de la Cámara Baja y atiende a la vía de grupo.',
    key: 'A',
    correct: {
      text: 'Veinticinco senadores, o un grupo parlamentario que la suscriba.',
      rule: 'En el Senado la proposición puede partir de veinticinco senadores o de un grupo parlamentario; si el grupo está conformado por senadores de distintas organizaciones políticas, la iniciativa deberá ser suscrita por todos los senadores del grupo.',
    },
    distractors: [
      {
        text: 'Un único senador promotor y la firma adicional de otros catorce miembros de su misma Cámara territorial.',
        trap: 'numeric_substitution',
        why: 'Sustituye los veinticinco senadores o el grupo por el esquema de uno más catorce propio del Congreso.',
      },
      {
        text: 'Catorce diputados firmantes y la aprobación previa del Presidente de esa Cámara antes de su registro.',
        trap: 'wrong_legal_object',
        why: 'Los catorce firmantes corresponden a la proposición del Congreso, no a la de senadores.',
      },
      {
        text: 'Tres miembros delegados por una Asamblea autonómica para defenderla ante el Pleno de la Cámara Alta.',
        trap: 'conceptual_merger',
        why: 'Los tres delegados son la defensa de la proposición remitida por una Asamblea, no la iniciativa senatorial.',
      },
    ],
    legal: 'Reglamento del Senado, proposiciones de ley',
    cluster: 'cluster_t5g_elaboracion_leyes',
    pair: 'pair_t5g_iniciativa_congreso_vs_senado',
    difficulty: 2,
  },
  {
    stem: '¿Qué dos vías de impulso legislativo abre el artículo 87.2 CE a las Asambleas de las Comunidades Autónomas?',
    prompt: 'Una vía pide actuar al Gobierno; la otra deposita directamente el texto en el Congreso.',
    key: 'A',
    correct: {
      text: 'Solicitar un proyecto al Gobierno o remitir una proposición al Congreso.',
      rule: 'El art. 87.2 CE permite a las Asambleas de las Comunidades Autónomas solicitar del Gobierno la adopción de un proyecto de ley o remitir a la Mesa del Congreso una proposición de ley, delegando ante dicha Cámara un máximo de tres miembros de la Asamblea encargados de su defensa.',
    },
    distractors: [
      {
        text: 'Aprobar directamente la ley estatal y exigir su publicación en el Boletín Oficial del Estado.',
        trap: 'factual_misapplication',
        why: 'Las Asambleas no aprueban leyes estatales: solicitan un proyecto o remiten una proposición al Congreso.',
      },
      {
        text: 'Presentar el texto en el Senado con veinticinco firmas y vetarlo si la Cámara Alta lo rechaza.',
        trap: 'wrong_competent_body',
        why: 'La remisión del art. 87.2 CE se hace a la Mesa del Congreso, no al Senado, y sin facultad de veto.',
      },
      {
        text: 'Convocar un referéndum autonómico previo y remitir su resultado a la Mesa del Congreso para su debate.',
        trap: 'wrong_legal_object',
        why: 'El art. 87.2 CE contempla solicitar un proyecto o remitir una proposición con hasta tres defensores, no un referéndum.',
      },
    ],
    legal: 'Art. 87.2 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_elaboracion_leyes',
    difficulty: 3,
  },
  {
    stem: '¿Qué garantía cuantitativa exige en todo caso la iniciativa popular del artículo 87.3 CE?',
    prompt: 'Recuerda que una ley orgánica regula formas y requisitos, pero este mínimo es constitucional.',
    key: 'A',
    correct: {
      text: 'No menos de quinientas mil firmas acreditadas.',
      rule: 'El art. 87.3 CE remite a una ley orgánica las formas de ejercicio y requisitos de la iniciativa popular y exige en todo caso no menos de 500.000 firmas acreditadas para la presentación de proposiciones de ley.',
    },
    distractors: [
      {
        text: 'Al menos cincuenta mil firmas de electores censados en la circunscripción del promotor inicial del texto.',
        trap: 'numeric_substitution',
        why: 'El mínimo constitucional acreditado es de 500.000 firmas, no de cincuenta mil circunscritas.',
      },
      {
        text: 'La firma de todos los miembros de un grupo parlamentario y el aval expreso de una Asamblea autonómica.',
        trap: 'factual_misapplication',
        why: 'La iniciativa popular se acredita con firmas ciudadanas acreditadas, no con avales parlamentarios o autonómicos.',
      },
      {
        text: 'Un millón de firmas acreditadas, sin que la ley orgánica pueda regular ningún requisito adicional.',
        trap: 'numeric_precision',
        why: 'Duplica el mínimo constitucional y niega la regulación por ley orgánica que el propio art. 87.3 CE prevé.',
      },
    ],
    legal: 'Art. 87.3 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_elaboracion_leyes',
    difficulty: 1,
  },
  {
    stem: '¿Qué ámbitos quedan fuera de la iniciativa popular según el artículo 87.3 CE?',
    prompt: 'Busca las cuatro exclusiones que el precepto enumera tras exigir las firmas acreditadas.',
    key: 'A',
    correct: {
      text: 'Ley orgánica, tributos, asuntos internacionales y prerrogativa de gracia.',
      rule: 'El art. 87.3 CE dispone que la iniciativa popular no procederá en materias propias de ley orgánica, tributarias o de carácter internacional, ni en lo relativo a la prerrogativa de gracia.',
    },
    distractors: [
      {
        text: 'Derecho electoral general, organización territorial, función pública y régimen local completo vigente.',
        trap: 'conceptual_merger',
        why: 'Ninguno de esos cuatro ámbitos integra la lista cerrada de exclusiones del art. 87.3 CE.',
      },
      {
        text: 'Salud, educación, vivienda y medio ambiente, por su carácter de principios rectores sociales y económicos.',
        trap: 'wrong_legal_object',
        why: 'Ser principios rectores no excluye la iniciativa popular: las exclusiones son las cuatro materias citadas en la regla.',
      },
      {
        text: 'Solo la prerrogativa de gracia, porque el resto de materias puede impulsarse libremente por firmas ciudadanas.',
        trap: 'hyper_narrow_statement',
        why: 'El precepto excluye también las materias propias de ley orgánica, las tributarias y las de carácter internacional.',
      },
    ],
    legal: 'Art. 87.3 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_elaboracion_leyes',
    difficulty: 2,
  },
  {
    stem: '¿Qué puede hacer la Cámara Alta en el plazo de dos meses desde la recepción de un texto aprobado?',
    prompt: 'Piensa en las dos reacciones posibles mediante mensaje motivado y en la mayoría propia del veto.',
    key: 'A',
    correct: {
      text: 'Oponer un veto motivado por mayoría absoluta o introducir enmiendas al texto.',
      rule: 'El art. 90.1 CE ordena al Presidente del Congreso dar inmediata cuenta del texto aprobado al Presidente del Senado, que lo someterá a deliberación; el art. 90.2 CE permite al Senado, en el plazo de dos meses a partir de la recepción, oponer mediante mensaje motivado su veto, que deberá aprobarse por mayoría absoluta, o introducir enmiendas.',
    },
    distractors: [
      {
        text: 'Sancionar la ley aprobada o devolverla al Congreso sin poder introducir cambio alguno en su texto.',
        trap: 'wrong_competent_body',
        why: 'La sanción es regia y el Senado sí puede vetar o enmendar mediante mensaje motivado.',
      },
      {
        text: 'Ratificar el texto inicial por mayoría simple y ordenar su publicación inmediata en el boletín oficial.',
        trap: 'rule_exception_swap',
        why: 'Ratificar tras el veto es función del Congreso en los términos del art. 90.2 CE, no de la Cámara Alta.',
      },
      {
        text: 'Aprobar el texto por mayoría simple sin posibilidad de veto ni de enmiendas al proyecto recibido.',
        trap: 'hyper_narrow_statement',
        why: 'El Senado puede oponer el veto por mayoría absoluta o introducir enmiendas en ese plazo.',
      },
    ],
    legal: 'Art. 90.1 y 90.2 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_elaboracion_leyes',
    pair: 'pair_t5g_veto_vs_enmiendas',
    difficulty: 2,
  },
  {
    stem: '¿Qué plazo tiene la Cámara Alta para pronunciarse en los proyectos declarados urgentes?',
    prompt: 'No mezcles este plazo reducido con el de sanción ni con el de control de los decretos‑leyes.',
    key: 'A',
    correct: {
      text: 'Veinte días naturales desde la recepción del texto.',
      rule: 'El art. 90.3 CE reduce el plazo de dos meses de que dispone el Senado para vetar o enmendar el proyecto a veinte días naturales en los proyectos declarados urgentes por el Gobierno o por el Congreso de los Diputados.',
    },
    distractors: [
      {
        text: 'Quince días naturales desde la aprobación inicial del texto en la Cámara Baja reunida en sesión.',
        trap: 'numeric_substitution',
        why: 'Los quince días son el plazo de sanción regia, no el plazo senatorial reducido por urgencia.',
      },
      {
        text: 'Dos meses desde la recepción, sin reducción posible por declaración alguna de urgencia en el proyecto.',
        trap: 'absolute_relative_confusion',
        why: 'La declaración de urgencia por el Gobierno o por el Congreso reduce el plazo a veinte días naturales.',
      },
      {
        text: 'Treinta días siguientes a la promulgación, para convalidar o derogar la norma gubernamental recibida.',
        trap: 'conceptual_merger',
        why: 'Ese plazo de treinta días es el control del Congreso sobre los decretos‑leyes, no el trámite senatorial ordinario.',
      },
    ],
    legal: 'Art. 90.3 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_elaboracion_leyes',
    difficulty: 2,
  },
  {
    stem: 'Superado el plazo sin acuerdo sobre un veto senatorial, ¿cómo puede salir adelante el texto en el Congreso?',
    prompt: 'Atiende a las dos mayorías sucesivas que el art. 90.2 CE reserva a la Cámara Baja.',
    key: 'A',
    correct: {
      text: 'Ratificándolo por mayoría absoluta o, tras dos meses, por mayoría simple.',
      rule: 'El art. 90.2 CE prohíbe someter el proyecto al Rey para sanción sin que el Congreso ratifique por mayoría absoluta, en caso de veto, el texto inicial, o por mayoría simple una vez transcurridos dos meses desde la interposición del veto.',
    },
    distractors: [
      {
        text: 'Solo por unanimidad de ambas Cámaras reunidas en sesión conjunta presidida por la Corona en persona.',
        trap: 'hyper_narrow_statement',
        why: 'La Constitución no exige unanimidad bicameral: basta la ratificación del Congreso en los términos del art. 90.2 CE.',
      },
      {
        text: 'Por mayoría absoluta del Senado en una segunda votación celebrada tras el veto inicial de la Cámara.',
        trap: 'wrong_competent_body',
        why: 'Quien ratifica el texto vetado es el Congreso; el Senado ya ejerció su veto por mayoría absoluta.',
      },
      {
        text: 'Directamente por el Gobierno, que puede promulgar el texto inicial sin pasar por la sanción regia.',
        trap: 'factual_misapplication',
        why: 'El Gobierno no promulga leyes ordinarias: hacen falta la ratificación congresual y la sanción del Rey.',
      },
    ],
    legal: 'Art. 90.2 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_elaboracion_leyes',
    difficulty: 3,
  },
  {
    stem: '¿Cómo resuelve el Congreso las modificaciones introducidas por la Cámara Alta a un proyecto?',
    prompt: 'No apliques aquí la mayoría reforzada del veto: la regla para las enmiendas es otra.',
    key: 'A',
    correct: {
      text: 'Aceptándolas o rechazándolas por mayoría simple.',
      rule: 'El art. 90.2 CE exige que el Congreso, sin el cual el proyecto no puede someterse a sanción, se pronuncie sobre las enmiendas senatariales aceptándolas o no por mayoría simple.',
    },
    distractors: [
      {
        text: 'Ratificándolas por mayoría absoluta de cada Cámara en votación final sobre el conjunto del proyecto.',
        trap: 'rule_exception_swap',
        why: 'La votación final por mayoría absoluta del Congreso es propia de las leyes orgánicas, no de las enmiendas senatoriales.',
      },
      {
        text: 'Devolviéndolas a una comisión de conciliación para que elabore un texto único sin nueva votación plenaria.',
        trap: 'wrong_competent_body',
        why: 'El Congreso decide por mayoría simple aceptando o no las enmiendas; no remite el texto a conciliación.',
      },
      {
        text: 'Sometiéndolas a referéndum consultivo antes de enviar el texto a la sanción de la Corona.',
        trap: 'wrong_legal_object',
        why: 'Ningún referéndum interviene en el pronunciamiento congresual sobre las enmiendas del Senado.',
      },
    ],
    legal: 'Art. 90.2 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_elaboracion_leyes',
    pair: 'pair_t5g_veto_vs_enmiendas',
    difficulty: 2,
  },
  {
    stem: '¿Qué plazo tiene la Corona para sancionar las leyes aprobadas por las Cortes Generales?',
    prompt: 'Separa este plazo del de entrada en vigor tras la publicación oficial.',
    key: 'A',
    correct: {
      text: 'Quince días para sancionar, promulgar y ordenar la publicación.',
      rule: 'El art. 91 CE dispone que el Rey sancionará en el plazo de quince días las leyes aprobadas por las Cortes Generales, y las promulgará y ordenará su inmediata publicación.',
    },
    distractors: [
      {
        text: 'Veinte días desde la publicación oficial de la ley en el diario oficial correspondiente del Estado.',
        trap: 'temporal_confusion',
        why: 'Los veinte días son la vacatio general tras la publicación, no el plazo de sanción regia.',
      },
      {
        text: 'Dos meses desde la recepción del texto por la Presidencia de la Cámara Alta reunida en sesión ordinaria.',
        trap: 'wrong_start_date',
        why: 'Ese plazo de dos meses es el que tiene el Senado para vetar o enmendar, no el Rey para sancionar.',
      },
      {
        text: 'Treinta días siguientes a su promulgación para someterse a debate y votación de la totalidad del Congreso.',
        trap: 'conceptual_merger',
        why: 'Ese control en treinta días es el de los decretos‑leyes ante el Congreso, no la sanción de las leyes.',
      },
    ],
    legal: 'Art. 91 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_elaboracion_leyes',
    difficulty: 1,
  },
  {
    stem: '¿Cuándo entra en vigor una ley que no dispone otra cosa en su propio texto?',
    prompt: 'Piensa en la regla general posterior a la publicación, no en la aprobación parlamentaria.',
    key: 'A',
    correct: {
      text: 'A los veinte días de publicarse oficialmente.',
      rule: 'Promulgada la ley y ordenada su inmediata publicación (art. 91 CE), la regla general de vacatio hace entrar en vigor las leyes a los veinte días naturales de su completa publicación en el Boletín Oficial del Estado, salvo que en ellas se disponga otra cosa.',
    },
    distractors: [
      {
        text: 'Al día siguiente de su aprobación en Consejo de Ministros, sin esperar publicación oficial alguna del texto.',
        trap: 'wrong_start_date',
        why: 'La aprobación gubernamental no hace entrar en vigor la ley: se requiere publicación oficial y transcurso de la vacatio.',
      },
      {
        text: 'A los quince días de la sanción regia, aunque su publicación oficial se retrase por causas técnicas.',
        trap: 'numeric_substitution',
        why: 'Los quince días son el plazo de sanción; la entrada en vigor general cuenta veinte días desde la publicación.',
      },
      {
        text: 'El primer día del ejercicio siguiente, salvo que el Gobierno anticipe por decreto su vigencia inicial.',
        trap: 'factual_misapplication',
        why: 'La regla general no difiere al ejercicio siguiente: son veinte días desde la publicación si la ley no dispone otra cosa.',
      },
    ],
    legal: 'Art. 91 CE y vacatio general de publicación oficial',
    cluster: 'cluster_t5g_elaboracion_leyes',
    difficulty: 2,
  },
  {
    stem: '¿Qué categorías nombra expresamente el artículo 81.1 CE antes de la remisión a las demás previstas en la Constitución?',
    prompt: 'Son tres menciones literales; rebate el resto de materias que no figuran en ese primer enunciado.',
    key: 'A',
    correct: {
      text: 'Derechos fundamentales, Estatutos de Autonomía y régimen electoral general.',
      rule: 'El art. 81.1 CE declara leyes orgánicas las relativas al desarrollo de los derechos fundamentales y de las libertades públicas, las que aprueben los Estatutos de Autonomía y el régimen electoral general, y las demás previstas en la Constitución.',
    },
    distractors: [
      {
        text: 'Presupuestos Generales, leyes de bases para textos articulados y delegación legislativa en el Gobierno.',
        trap: 'factual_misapplication',
        why: 'Los Presupuestos y la delegación legislativa no integran las tres categorías expresas del art. 81.1 CE.',
      },
      {
        text: 'Organización territorial, función pública estatal y régimen local, con independencia de su desarrollo legal.',
        trap: 'conceptual_merger',
        why: 'Confunde materias importantes con la reserva expresa: derechos fundamentales, Estatutos y régimen electoral general.',
      },
      {
        text: 'Salud, vivienda digna y medio ambiente adecuado, por su carácter de principios rectores sociales.',
        trap: 'wrong_legal_object',
        why: 'Los principios rectores del Capítulo III informan el ordenamiento, pero no son la reserva del art. 81.1 CE.',
      },
    ],
    legal: 'Art. 81.1 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_elaboracion_leyes',
    difficulty: 2,
  },
  {
    stem: '¿Qué mayoría exige la norma constitucional para aprobar una ley orgánica en la Cámara Baja?',
    prompt: 'Fíjate en que la votación decisiva no es cada artículo, sino el conjunto del proyecto.',
    key: 'A',
    correct: {
      text: 'Mayoría absoluta en votación final sobre el conjunto.',
      rule: 'El art. 81.2 CE exige que la aprobación, modificación o derogación de las leyes orgánicas requiera mayoría absoluta del Congreso, en una votación final sobre el conjunto del proyecto.',
    },
    distractors: [
      {
        text: 'Mayoría simple en cada votación parcial del articulado debatido en la comisión correspondiente.',
        trap: 'partial_rule_accuracy',
        why: 'Las votaciones parciales no bastan: la decisión exige mayoría absoluta en la votación final sobre el conjunto.',
      },
      {
        text: 'Mayoría de tres quintos en ambas Cámaras para cada título del texto remitido a la Cámara Alta.',
        trap: 'numeric_substitution',
        why: 'Tres quintos no es la mayoría del art. 81.2 CE, ni se vota título a título con ese quórum.',
      },
      {
        text: 'Unanimidad de los grupos presentes y ratificación posterior por la Cámara Alta reunida en pleno.',
        trap: 'hyper_narrow_statement',
        why: 'La Constitución pide mayoría absoluta congresual, no unanimidad ni una doble ratificación especial.',
      },
    ],
    legal: 'Art. 81.2 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_elaboracion_leyes',
    pair: 'pair_t5g_org_vs_ordinaria',
    difficulty: 2,
  },
  {
    stem: '¿Cómo se aprueban, por exclusión, las leyes no reservadas a la forma orgánica?',
    prompt: 'Contrasta su mayoría con la votación final reforzada de las leyes orgánicas.',
    key: 'A',
    correct: {
      text: 'Como leyes ordinarias, por mayoría simple en su votación.',
      rule: 'Todo lo que no debe regularse por ley orgánica conforme al art. 81 CE se regula por ley ordinaria, aprobada por mayoría simple, sin la votación final con mayoría absoluta reservada a las orgánicas.',
    },
    distractors: [
      {
        text: 'Por mayoría absoluta en votación final sobre el conjunto, igual que las leyes orgánicas reservadas.',
        trap: 'rule_exception_swap',
        why: 'Esa mayoría reforzada es la regla de las orgánicas; las ordinarias se aprueban por mayoría simple.',
      },
      {
        text: 'Por tres quintos de cada Cámara, al tratarse de la regla residual del sistema legislativo vigente.',
        trap: 'numeric_substitution',
        why: 'Tres quintos no es la mayoría residual: las leyes ordinarias se aprueban por mayoría simple.',
      },
      {
        text: 'Solo entrando en vigor como decreto legislativo tras una delegación del Gobierno en las Cortes.',
        trap: 'conceptual_merger',
        why: 'El decreto legislativo es producto de una delegación, no la forma general de aprobar las leyes ordinarias.',
      },
    ],
    legal: 'Arts. 79.2 y 81 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_elaboracion_leyes',
    pair: 'pair_t5g_org_vs_ordinaria',
    difficulty: 1,
  },
  {
    stem: '¿A qué cuatro ámbitos no puede afectar un decreto‑ley conforme al artículo 86.1 CE?',
    prompt: 'Aquí la Constitución enumera lo prohibido, al contrario que en la reserva de ley orgánica.',
    key: 'A',
    correct: {
      text: 'Instituciones básicas, derechos del Título I, régimen autonómico y derecho electoral general.',
      rule: 'El art. 86.1 CE faculta al Gobierno, en caso de extraordinaria y urgente necesidad, a dictar decretos‑leyes que no podrán afectar al ordenamiento de las instituciones básicas del Estado, a los derechos, deberes y libertades de los ciudadanos regulados en el Título I, al régimen de las Comunidades Autónomas ni al Derecho electoral general.',
    },
    distractors: [
      {
        text: 'Presupuestos Generales, leyes de bases, organización judicial y nombramientos de altos órganos del Estado.',
        trap: 'factual_misapplication',
        why: 'Ninguno de esos cuatro ámbitos integra la prohibición literal del art. 86.1 CE.',
      },
      {
        text: 'Función pública, régimen local, medio ambiente y Seguridad Social, por su fuerte impacto presupuestario.',
        trap: 'conceptual_merger',
        why: 'El impacto presupuestario no define el catálogo: son instituciones básicas, Título I, régimen autonómico y electoral general.',
      },
      {
        text: 'Solo al régimen electoral general, porque el resto puede regularse por urgencia gubernamental inmediata.',
        trap: 'hyper_narrow_statement',
        why: 'La prohibición alcanza también a instituciones básicas, derechos del Título I y régimen de las Comunidades Autónomas.',
      },
    ],
    legal: 'Art. 86.1 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_elaboracion_leyes',
    pair: 'pair_t5g_delegacion_vs_decreto_ley',
    difficulty: 2,
  },
  {
    stem: '¿En qué momento debe pronunciarse el Congreso sobre un decreto‑ley recién promulgado?',
    prompt: 'Recuerda el debate de totalidad inmediato y el pronunciamiento expreso que exige la Constitución.',
    key: 'A',
    correct: {
      text: 'En treinta días, debatiéndolo en totalidad para convalidarlo o derogarlo.',
      rule: 'El art. 86.2 CE exige someter los decretos‑leyes inmediatamente a debate y votación de totalidad al Congreso de los Diputados, convocado al efecto si no estuviere reunido, en el plazo de los treinta días siguientes a su promulgación, debiendo pronunciarse expresamente sobre su convalidación o derogación.',
    },
    distractors: [
      {
        text: 'En dos meses desde su recepción por el Senado, que lo ratifica por mayoría absoluta de sus miembros.',
        trap: 'wrong_competent_body',
        why: 'El control en treinta días corresponde al Congreso; el Senado no convalida los decretos‑leyes.',
      },
      {
        text: 'En quince días desde su publicación oficial, mediante sanción regia sin debate parlamentario previo.',
        trap: 'temporal_confusion',
        why: 'Quince días es el plazo de sanción de las leyes; el control del decreto‑ley es congresual y en treinta días.',
      },
      {
        text: 'En el plazo de un año, cuando las Cortes lo incluyan en el orden del día de un periodo ordinario.',
        trap: 'factual_misapplication',
        why: 'El plazo es de treinta días desde la promulgación, con convocatoria congresual al efecto si no está reunido.',
      },
    ],
    legal: 'Art. 86.2 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_elaboracion_leyes',
    difficulty: 2,
  },
  {
    stem: '¿Qué vía procedimental especial pueden seguir las Cortes con un decreto‑ley durante su control?',
    prompt: 'Ocurre dentro del mismo plazo del pronunciamiento congresual, no después de él.',
    key: 'A',
    correct: {
      text: 'Tramitarlo como proyecto de ley por el procedimiento de urgencia.',
      rule: 'El art. 86.3 CE permite que, durante el plazo del control congresual, las Cortes tramiten los decretos‑leyes como proyectos de ley por el procedimiento de urgencia.',
    },
    distractors: [
      {
        text: 'Transformarlo en proposición de ley orgánica con votación final por mayoría absoluta del Congreso reunido.',
        trap: 'wrong_legal_object',
        why: 'La vía especial es tramitarlo como proyecto por urgencia, no convertirlo en proposición orgánica.',
      },
      {
        text: 'Remitirlo al Senado para que lo vete o enmiende en dos meses antes de su pronunciamiento inicial.',
        trap: 'temporal_confusion',
        why: 'El control es inmediato ante el Congreso en treinta días; no se abre un trámite senatorial previo de dos meses.',
      },
      {
        text: 'Convertirlo en texto refundido mediante ley ordinaria de delegación aprobada por ambas Cámaras.',
        trap: 'conceptual_merger',
        why: 'Confunde la tramitación urgente del decreto‑ley con la delegación para refundir textos legales.',
      },
    ],
    legal: 'Art. 86.3 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_elaboracion_leyes',
    difficulty: 2,
  },
  {
    stem: '¿Sobre qué materias y con qué forma puede delegarse la potestad normativa según los artículos 82.1 y 82.3 CE?',
    prompt: 'Delimita primero el ámbito material excluido y después el modo de otorgar la delegación.',
    key: 'A',
    correct: {
      text: 'Sobre materia concreta no orgánica, de modo expreso y con plazo fijado.',
      rule: 'El art. 82.1 CE permite delegar en el Gobierno sobre materias determinadas no incluidas en el art. 81 CE, y el art. 82.3 CE exige que la delegación se otorgue de forma expresa, para materia concreta y con fijación del plazo para su ejercicio.',
    },
    distractors: [
      {
        text: 'Sobre cualquier materia, incluso orgánica, de modo implícito y por tiempo indeterminado de ejercicio.',
        trap: 'overbroad_statement',
        why: 'Quedan fuera las materias del art. 81 CE y el otorgamiento debe ser expreso, concreto y con plazo.',
      },
      {
        text: 'Solo sobre materias tributarias, mediante ley de bases y sin plazo alguno para elaborar el texto articulado.',
        trap: 'hyper_narrow_statement',
        why: 'El ámbito es toda materia determinada no orgánica y el plazo de ejercicio es requisito expreso del art. 82.3 CE.',
      },
      {
        text: 'Por costumbre parlamentaria, sin ley habilitante y con subdelegación posterior en autoridades autonómicas.',
        trap: 'factual_misapplication',
        why: 'La delegación exige ley habilitante expresa y no admite subdelegación en autoridades distintas del Gobierno.',
      },
    ],
    legal: 'Arts. 82.1 y 82.3 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_elaboracion_leyes',
    difficulty: 3,
  },
  {
    stem: '¿Qué límites rigen el ejercicio de la delegación una vez concedida conforme al artículo 82.3 CE?',
    prompt: 'Piensa en cómo se extingue la facultad delegada y en quién puede ejercerla.',
    key: 'A',
    correct: {
      text: 'Se agota al usarse; no cabe concesión tácita ni subdelegar en otros órganos.',
      rule: 'El art. 82.3 CE dispone que la delegación se agota por el uso que de ella haga el Gobierno mediante la publicación de la norma correspondiente, que no podrá entenderse concedida de modo implícito o por tiempo indeterminado, ni permitir la subdelegación a autoridades distintas del propio Gobierno.',
    },
    distractors: [
      {
        text: 'Puede subdelegarse en cualquier autoridad distinta y renovarse tácitamente tras cada publicación oficial.',
        trap: 'rule_exception_swap',
        why: 'El precepto veda la subdelegación a autoridades distintas del Gobierno y la concesión implícita.',
      },
      {
        text: 'Se entiende concedida por tiempo indefinido mientras el Gobierno no publique la norma correspondiente.',
        trap: 'temporal_confusion',
        why: 'Debe fijarse plazo de ejercicio y la delegación se agota con la publicación de la norma.',
      },
      {
        text: 'La agota el Senado si no la usa el Gobierno en la primera comisión permanente legislativa convocada.',
        trap: 'wrong_competent_body',
        why: 'La agota el propio Gobierno al publicar la norma delegada, no el Senado por inactividad en una comisión.',
      },
    ],
    legal: 'Art. 82.3 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_elaboracion_leyes',
    difficulty: 3,
  },
  {
    stem: '¿Qué debe delimitar con precisión una ley de bases al delegar en el Gobierno?',
    prompt: 'Distingue esta modalidad de la autorización para refundir textos ya vigentes.',
    key: 'A',
    correct: {
      text: 'Objeto y alcance de la delegación, principios y criterios de ejercicio.',
      rule: 'El art. 82.4 CE dispone que las leyes de bases delimitarán con precisión el objeto y alcance de la delegación legislativa y los principios y criterios que han de seguirse en su ejercicio, para la formación de textos articulados.',
    },
    distractors: [
      {
        text: 'El articulado completo del futuro texto, sin margen alguno para el Gobierno delegado en su redacción.',
        trap: 'hyper_narrow_statement',
        why: 'La ley de bases no redacta el articulado completo: delimita objeto, alcance, principios y criterios.',
      },
      {
        text: 'El ámbito de varios textos legales y si conviene regularizarlos, aclararlos y armonizarlos todos.',
        trap: 'rule_exception_swap',
        why: 'Eso es el contenido de la autorización para refundir, no la delimitación propia de la ley de bases.',
      },
      {
        text: 'La fecha de entrada en vigor del decreto‑ley y su plazo de convalidación ante el Congreso reunido.',
        trap: 'conceptual_merger',
        why: 'Confunde la delegación con el control del decreto‑ley, que sigue el plazo del art. 86.2 CE.',
      },
    ],
    legal: 'Art. 82.4 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_elaboracion_leyes',
    pair: 'pair_t5g_bases_vs_refundido',
    difficulty: 2,
  },
  {
    stem: '¿Qué autoriza una ley ordinaria de delegación cuando se trata de refundir textos?',
    prompt: 'Fíjate en el instrumento habilitante y en la precisión sobre el ámbito normativo exigible.',
    key: 'A',
    correct: {
      text: 'Unir varios textos en uno, precisando si solo se formulan o se armonizan.',
      rule: 'El art. 82.2 CE prevé la delegación por ley ordinaria cuando se trate de refundir varios textos legales en uno solo, y el art. 82.5 CE exige determinar el ámbito normativo, especificando si la autorización se circunscribe a la mera formulación de un texto único o incluye regularizar, aclarar y armonizar los textos que han de refundirse.',
    },
    distractors: [
      {
        text: 'Formar un texto articulado delimitando principios y criterios sin unir textos legales previos.',
        trap: 'rule_exception_swap',
        why: 'Eso es la ley de bases para textos articulados, no la autorización ordinaria para refundir.',
      },
      {
        text: 'Dictar un decreto‑ley provisional por urgencia sin pasar por el Congreso en los treinta días siguientes.',
        trap: 'conceptual_merger',
        why: 'El decreto‑ley es unilateral y urgente; la refundición exige ley ordinaria de delegación previa.',
      },
      {
        text: 'Autorizar la modificación de la propia ley habilitante y la retroactividad de la norma resultante final.',
        trap: 'factual_misapplication',
        why: 'Ese no es el objeto de la refundición: su contenido es unir textos precisando el ámbito y el alcance de la armonización.',
      },
    ],
    legal: 'Arts. 82.2 y 82.5 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_elaboracion_leyes',
    pair: 'pair_t5g_bases_vs_refundido',
    difficulty: 3,
  },
  {
    stem: '¿Qué dos autorizaciones vedan en todo caso las leyes de bases según el artículo 83 CE?',
    prompt: 'Son dos prohibiciones literales del precepto, distintas de los límites generales de la delegación.',
    key: 'A',
    correct: {
      text: 'Modificar la propia ley de bases o dictar normas con carácter retroactivo.',
      rule: 'El art. 83 CE dispone que las leyes de bases no podrán en ningún caso autorizar la modificación de la propia ley de bases ni facultar para dictar normas con carácter retroactivo.',
    },
    distractors: [
      {
        text: 'Subdelegar en autoridades autonómicas o conceder la delegación por tiempo indeterminado expreso y público.',
        trap: 'factual_misapplication',
        why: 'Esos límites son del art. 82.3 CE; las dos vedas del art. 83 son modificarse a sí misma y la retroactividad.',
      },
      {
        text: 'Formar textos articulados delegados o refundir varios textos legales en un solo cuerpo normativo.',
        trap: 'conceptual_merger',
        why: 'Formar articulados y refundir son los dos objetos posibles de la delegación, no las prohibiciones del art. 83 CE.',
      },
      {
        text: 'Regular materias reservadas a ley orgánica o afectar al régimen electoral general vigente en cada elección.',
        trap: 'wrong_legal_object',
        why: 'Esas vedas pertenecen a la delegación del art. 82.1 CE y al decreto‑ley del art. 86.1 CE, no al art. 83 CE.',
      },
    ],
    legal: 'Art. 83 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_elaboracion_leyes',
    difficulty: 2,
  },
  {
    stem: '¿Quién convoca un referéndum consultivo y con qué controles previos según el artículo 92 CE?',
    prompt: 'Separa quién convoca, quién propone y quién autoriza previamente la consulta.',
    key: 'A',
    correct: {
      text: 'El Rey, a propuesta del Presidente y previa autorización del Congreso.',
      rule: 'El art. 92.1 CE permite someter a referéndum consultivo de todos los ciudadanos las decisiones políticas de especial trascendencia, y el art. 92.2 CE dispone que el referéndum será convocado por el Rey, mediante propuesta del Presidente del Gobierno, previamente autorizada por el Congreso de los Diputados.',
    },
    distractors: [
      {
        text: 'El Presidente del Gobierno, por iniciativa propia y sin autorización previa de ninguna Cámara reunida.',
        trap: 'wrong_competent_body',
        why: 'Propone el Presidente, pero convoca el Rey y se exige la autorización previa del Congreso.',
      },
      {
        text: 'Las Cortes en sesión conjunta, que lo convoca y fija su fecha sin intervención de la Corona en ningún caso.',
        trap: 'rule_exception_swap',
        why: 'Las Cortes no convocan el referéndum del art. 92 CE: la autorización es del Congreso y la convocatoria regia.',
      },
      {
        text: 'El Tribunal Constitucional, tras declarar la especial trascendencia política de la decisión sometida a consulta.',
        trap: 'factual_misapplication',
        why: 'El Tribunal Constitucional no convoca referéndums ni declara esa trascendencia a estos efectos.',
      },
    ],
    legal: 'Art. 92 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_elaboracion_leyes',
    difficulty: 2,
  },

  // 86-89 — Tratados internacionales (Bloque 3, clase 30-11)
  {
    stem: '¿Qué requiere la Constitución para atribuir competencias a un organismo internacional conforme al artículo 93 CE?',
    prompt: 'Piensa en el instrumento habilitante y en qué tipo de competencias se ceden.',
    key: 'A',
    correct: {
      text: 'Una ley orgánica que autorice celebrar el tratado de cesión.',
      rule: 'El art. 93 CE permite, mediante ley orgánica, autorizar la celebración de tratados por los que se atribuya a una organización o institución internacional el ejercicio de competencias derivadas de la Constitución, correspondiendo a las Cortes Generales o al Gobierno, según los casos, la garantía de su cumplimiento.',
    },
    distractors: [
      {
        text: 'Una autorización previa de las Cortes por ley ordinaria en los cinco supuestos del artículo 94.',
        trap: 'wrong_legal_object',
        why: 'La autorización previa del art. 94 CE es para obligarse por tratados en cinco casos; la cesión del art. 93 exige ley orgánica.',
      },
      {
        text: 'Un decreto‑ley gubernamental por extraordinaria y urgente necesidad sin intervención parlamentaria alguna.',
        trap: 'wrong_competent_body',
        why: 'La cesión de competencias constitucionales no se hace por decreto‑ley unilateral del Gobierno.',
      },
      {
        text: 'La previa revisión constitucional declarada por el Tribunal Constitucional a petición de una de las Cámaras.',
        trap: 'conceptual_merger',
        why: 'Esa revisión previa es el control del art. 95 CE para tratados contrarios a la Constitución, no la habilitación del art. 93 CE.',
      },
    ],
    legal: 'Art. 93 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_tratados',
    difficulty: 2,
  },
  {
    stem: '¿En qué cinco supuestos la prestación del consentimiento estatal exige autorización previa de las Cortes?',
    prompt: 'Recuerda la lista cerrada del art. 94.1 CE, de lo político a lo que exige cambiar una ley.',
    key: 'A',
    correct: {
      text: 'Políticos, militares, integridad o derechos fundamentales, obligaciones financieras y modificación legal.',
      rule: 'El art. 94.1 CE exige previa autorización de las Cortes Generales para tratados o convenios: a) de carácter político; b) de carácter militar; c) que afecten a la integridad territorial del Estado o a los derechos y deberes fundamentales del Título I; d) que impliquen obligaciones financieras para la Hacienda Pública; e) que supongan modificación o derogación de alguna ley o exijan medidas legislativas para su ejecución.',
    },
    distractors: [
      {
        text: 'Solo tratados políticos y militares, porque el resto se informa a las Cámaras al concluirse siempre.',
        trap: 'hyper_narrow_statement',
        why: 'La autorización previa alcanza también a integridad/derechos, obligaciones financieras y modificación legal.',
      },
      {
        text: 'Presupuestarios anuales, de organización territorial, electorales generales y de función pública estatal.',
        trap: 'factual_misapplication',
        why: 'Ninguno de esos cuatro ámbitos integra la lista del art. 94.1 CE; la integridad territorial no es organización territorial.',
      },
      {
        text: 'Culturales, sanitarios, educativos, medioambientales y de vivienda, por su relevancia social interna inmediata.',
        trap: 'wrong_legal_object',
        why: 'La relevancia social no define los supuestos: son los cinco literales de político a modificación legal.',
      },
    ],
    legal: 'Art. 94.1 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_tratados',
    difficulty: 3,
  },
  {
    stem: '¿Qué exige la celebración de un tratado cuyas estipulaciones contradigan la Constitución?',
    prompt: 'La clave es temporal: qué debe ocurrir antes de poder celebrarlo.',
    key: 'A',
    correct: {
      text: 'Una revisión constitucional previa a su celebración.',
      rule: 'El art. 95.1 CE exige la previa revisión constitucional cuando un tratado internacional contenga estipulaciones contrarias a la Constitución, y el art. 95.2 CE permite al Gobierno o a cualquiera de las Cámaras requerir al Tribunal Constitucional para que declare si existe o no esa contradicción.',
    },
    distractors: [
      {
        text: 'Una ley orgánica posterior que adapte el ordenamiento interno sin revisar antes el texto constitucional.',
        trap: 'temporal_confusion',
        why: 'La revisión exigida es previa a la celebración, no una adaptación orgánica posterior sin reforma.',
      },
      {
        text: 'La autorización previa de las Cortes en los cinco supuestos del artículo 94 sin examen alguno del TC.',
        trap: 'conceptual_merger',
        why: 'La autorización del art. 94 CE no sustituye la revisión previa del art. 95 CE cuando hay contradicción constitucional.',
      },
      {
        text: 'La ratificación por referéndum consultivo convocado por el Rey a propuesta del Presidente del Gobierno.',
        trap: 'wrong_legal_object',
        why: 'El referéndum del art. 92 CE no es el requisito para tratados con estipulaciones contrarias a la Constitución.',
      },
    ],
    legal: 'Art. 95 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_tratados',
    difficulty: 2,
  },
  {
    stem: '¿Cómo pueden derogarse las disposiciones de un tratado internacional ya publicado en España?',
    prompt: 'Es la trampa clásica de examen: rechaza la vía interna que sustituya a la prevista en el propio tratado.',
    key: 'A',
    correct: {
      text: 'Solo en la forma del tratado o según el Derecho internacional general.',
      rule: 'El art. 96.1 CE dispone que los tratados internacionales válidamente celebrados, una vez publicados oficialmente en España, formarán parte del ordenamiento interno, y que sus disposiciones solo podrán ser derogadas, modificadas o suspendidas en la forma prevista en los propios tratados o de acuerdo con las normas generales del Derecho internacional.',
    },
    distractors: [
      {
        text: 'Por ley ordinaria del Congreso que las sustituya internamente sin atender al procedimiento del tratado.',
        trap: 'wrong_legal_object',
        why: 'Una ley interna ordinaria no basta: la derogación debe seguir la forma del tratado o el Derecho internacional general.',
      },
      {
        text: 'De acuerdo con las normas de la Constitución española, aunque el tratado prevea otra vía distinta de salida.',
        trap: 'familiar_wording_trap',
        why: 'Cambiar «Derecho internacional» por «Constitución española» es justo la opción incorrecta de la pregunta real citada en clase.',
      },
      {
        text: 'Por mayoría absoluta del Senado mediante mensaje motivado dirigido a la Presidencia de la Cámara Baja.',
        trap: 'wrong_competent_body',
        why: 'Ese mensaje motivado es el veto senatorial a los proyectos de ley, no la derogación de un tratado vigente.',
      },
    ],
    legal: 'Art. 96.1 CE (BOE-A-1978-31229)',
    cluster: 'cluster_t5g_tratados',
    difficulty: 3,
  },

  // 90-102 — Defensor del Pueblo: naturaleza, nombramiento, cese, prerrogativas e incompatibilidades (Bloque 4). Anclas LO 3/1981 internal-source, ver cabecera.
  {
    stem: '¿Qué institución regula el artículo 54 CE como alto comisionado de las Cortes Generales?',
    prompt: 'Piensa en su función de defensa y en qué actividad puede supervisar.',
    key: 'A',
    correct: {
      text: 'Un defensor de los derechos que supervisa a la Administración.',
      rule: 'El art. 54 CE ordena que una ley orgánica regule la institución del Defensor del Pueblo como alto comisionado de las Cortes Generales, designado por estas para la defensa de los derechos comprendidos en el Título I, a cuyo efecto podrá supervisar la actividad de la Administración, dando cuenta a las Cortes Generales.',
    },
    distractors: [
      {
        text: 'Un órgano jurisdiccional que anula los actos administrativos lesivos para los derechos de los ciudadanos.',
        trap: 'wrong_competent_body',
        why: 'No juzga ni anula actos: supervisa la actividad administrativa y da cuenta a las Cortes.',
      },
      {
        text: 'Un asesor del Rey para la Casa Real que vela por la inviolabilidad de la Corona y de su familia real.',
        trap: 'wrong_legal_object',
        why: 'Su cometido es la defensa de los derechos del Título I frente a la Administración, no el asesoramiento a la Corona.',
      },
      {
        text: 'Una comisión de las Cortes que ejecuta directamente las resoluciones contra la Administración pública.',
        trap: 'factual_misapplication',
        why: 'Es una institución independiente que supervisa; no ejecuta resoluciones en lugar de la Administración.',
      },
    ],
    legal: 'Art. 54 CE (BOE-A-1978-31229); LO 3/1981',
    cluster: 'cluster_t5g_defensor',
    difficulty: 1,
  },
  {
    stem: '¿Quién puede ser elegido para ese alto comisionado según la LO 3/1981?',
    prompt: 'Busca el requisito personal general, sin confundirlo con los de otros altos órganos.',
    key: 'A',
    correct: {
      text: 'Cualquier español mayor de edad en plenitud de sus derechos.',
      rule: 'La LO 3/1981 exige ser español mayor de edad y hallarse en el pleno disfrute de los derechos civiles y políticos para ser elegido Defensor del Pueblo.',
    },
    distractors: [
      {
        text: 'Solo un parlamentario en activo con cinco años de ejercicio en una de las dos Cámaras reunidas en sesión.',
        trap: 'hyper_narrow_statement',
        why: 'La ley no exige ser parlamentario en activo ni antigüedad en una Cámara.',
      },
      {
        text: 'Un juez o fiscal en servicio activo con quince años de ejercicio profesional acreditado de forma continuada.',
        trap: 'wrong_legal_object',
        why: 'Los quince años de jurista son requisito para el Tribunal Constitucional; además la carrera judicial es incompatible con el cargo.',
      },
      {
        text: 'Cualquier ciudadano europeo mayor de edad inscrito en el censo electoral de una circunscripción española.',
        trap: 'overbroad_statement',
        why: 'El requisito es ser español mayor de edad en pleno disfrute de derechos, no un sufragante europeo censado.',
      },
    ],
    legal: 'LO 3/1981, Defensor del Pueblo (requisitos)',
    cluster: 'cluster_t5g_defensor',
    difficulty: 1,
  },
  {
    stem: '¿Qué mayoría y mandato rigen la designación de ese comisionado por las Cortes Generales?',
    prompt: 'Compara esta elección con la de otros órganos que también eligen las Cortes por mayoría reforzada.',
    key: 'A',
    correct: {
      text: 'Tres quintos de cada Cámara, por un periodo de cinco años.',
      rule: 'El Defensor del Pueblo es elegido por las Cortes Generales por mayoría de tres quintos del Congreso y del Senado, para un periodo de cinco años, dirigiéndose a las Cámaras a través de sus Presidentes.',
    },
    distractors: [
      {
        text: 'Mayoría absoluta del Congreso y simple del Senado, renovable tácitamente cada legislatura ordinaria reunida.',
        trap: 'numeric_substitution',
        why: 'La mayoría es de tres quintos en ambas Cámaras y el mandato es de cinco años, no renovable tácitamente por legislatura.',
      },
      {
        text: 'Tres quintos solo del Congreso, con nombramiento directo por el Rey sin intervención senatorial alguna.',
        trap: 'partial_rule_accuracy',
        why: 'Acierta en los tres quintos pero omite al Senado: la elección y el mandato de cinco años son de ambas Cámaras.',
      },
      {
        text: 'Mayoría absoluta de ambas Cámaras en sesión conjunta presidida por el Presidente del Congreso reunido.',
        trap: 'wrong_competent_body',
        why: 'No hay sesión conjunta ni mayoría absoluta bicameral: son tres quintos de cada Cámara por separado.',
      },
    ],
    legal: 'LO 3/1981, Defensor del Pueblo (elección y mandato)',
    cluster: 'cluster_t5g_defensor',
    pair: 'pair_t5g_titular_vs_adjuntos',
    difficulty: 2,
  },
  {
    stem: 'Si en la primera designación no se alcanza la mayoría exigida, ¿qué mecanismo de segunda oportunidad prevé la ley?',
    prompt: 'Interviene la comisión específica de relación y un plazo breve para nuevas propuestas.',
    key: 'A',
    correct: {
      text: 'En un mes, con tres quintos del Congreso basta la absoluta del Senado.',
      rule: 'Si no se alcanza la mayoría de tres quintos, la Comisión Mixta Congreso‑Senado formulará en nueva sesión, en el plazo máximo de un mes, sucesivas propuestas; conseguida la mayoría de tres quintos del Congreso, la designación quedará realizada al alcanzarse la mayoría absoluta del Senado.',
    },
    distractors: [
      {
        text: 'Se repite la votación idéntica sin plazo y, si persiste el empate, elige directamente el Presidente del Gobierno.',
        trap: 'wrong_competent_body',
        why: 'No decide el Presidente del Gobierno ni falta plazo: hay un mes para propuestas de la Comisión Mixta.',
      },
      {
        text: 'Basta mayoría simple de ambas Cámaras en sesión conjunta sin intervención alguna de la Comisión Mixta prevista.',
        trap: 'numeric_substitution',
        why: 'La segunda ronda mantiene tres quintos del Congreso y exige absoluta del Senado, con intervención de la Comisión Mixta.',
      },
      {
        text: 'Se prorroga automáticamente el mandato anterior hasta la siguiente legislatura constituyente de las Cortes.',
        trap: 'temporal_confusion',
        why: 'No hay prórroga automática a la siguiente legislatura: el mecanismo es la nueva propuesta en un mes.',
      },
    ],
    legal: 'LO 3/1981, Defensor del Pueblo (segunda votación)',
    cluster: 'cluster_t5g_defensor',
    difficulty: 3,
  },
  {
    stem: '¿En qué se diferencian los Adjuntos del titular en su nombramiento?',
    prompt: 'Era la trampa anunciada por el profesor: quién propone a unos y a otros.',
    key: 'A',
    correct: {
      text: 'Los propone el Defensor; por lo demás, rige el mismo procedimiento.',
      rule: 'El Defensor del Pueblo propone a sus dos Adjuntos, Primero y Segundo, y en todo lo demás el procedimiento, las mayorías, los requisitos y la publicación oficial son los mismos que para el titular.',
    },
    distractors: [
      {
        text: 'Los elige el Congreso por mayoría simple entre parlamentarios cesantes de legislaturas anteriores reunidas.',
        trap: 'wrong_competent_body',
        why: 'No los elige el Congreso por mayoría simple: los propone el propio Defensor con el mismo procedimiento reforzado.',
      },
      {
        text: 'Los nombra el Rey a propuesta del Gobierno sin intervención alguna del Defensor ni de las Cortes.',
        trap: 'rule_exception_swap',
        why: 'Invierte el origen: la propuesta es del Defensor, no gubernamental, y intervienen las Cortes como en el titular.',
      },
      {
        text: 'Carecen de publicación oficial y de los requisitos personales exigidos para ejercer el cargo titular.',
        trap: 'absolute_relative_confusion',
        why: 'Sí se publican oficialmente y deben reunir los mismos requisitos personales que el titular.',
      },
    ],
    legal: 'LO 3/1981, Defensor del Pueblo y Adjuntos',
    cluster: 'cluster_t5g_defensor',
    pair: 'pair_t5g_titular_vs_adjuntos',
    difficulty: 2,
  },
  {
    stem: '¿Qué causas determinan el cese del alto comisionado durante su mandato?',
    prompt: 'Enumera la lista completa; rebate la que cambia la gravedad exigida en la causa de conducta.',
    key: 'A',
    correct: {
      text: 'Renuncia, fin del plazo, muerte o incapacidad, negligencia notoria o delito doloso firme.',
      rule: 'Son causas de cese: la renuncia; la expiración del plazo de su nombramiento; la muerte o incapacidad sobrevenida; actuar con notoria negligencia en el cumplimiento de las obligaciones y deberes del cargo; y haber sido condenado mediante sentencia firme por delito doloso.',
    },
    distractors: [
      {
        text: 'Solo por expiración del mandato, porque el cargo continúa vitalicio hasta la siguiente designación ordinaria.',
        trap: 'absolute_relative_confusion',
        why: 'Hay más causas tasadas además del fin del plazo, y el mandato ordinario es de cinco años.',
      },
      {
        text: 'Por pérdida de la confianza del Gobierno o por mayoría simple de la Comisión Mixta correspondiente reunida.',
        trap: 'wrong_competent_body',
        why: 'Ni el Gobierno ni la Comisión Mixta cesan al Defensor por mayoría simple: las causas son las cinco enunciadas.',
      },
      {
        text: 'Por condena por cualquier infracción administrativa leve cometida durante el ejercicio del cargo público.',
        trap: 'wrong_legal_object',
        why: 'La causa exige condena mediante sentencia firme por delito doloso, no una infracción administrativa leve.',
      },
    ],
    legal: 'LO 3/1981, Defensor del Pueblo (cese)',
    cluster: 'cluster_t5g_defensor',
    difficulty: 2,
  },
  {
    stem: '¿Quién declara la vacante en los supuestos de muerte, renuncia o expiración y en qué plazo se inicia el nombramiento?',
    prompt: 'Ojo: el declarante es una de las Presidencias, no el Gobierno ni la Comisión Mixta.',
    key: 'A',
    correct: {
      text: 'Su declaración corresponde a la Presidencia de la Cámara Baja, con inicio en un mes.',
      rule: 'La vacante se declarará por el Presidente del Congreso en los casos de muerte, renuncia y expiración del plazo del mandato, iniciándose el procedimiento para el nombramiento del nuevo Defensor en un plazo no superior a un mes; mientras tanto desempeñan interinamente los Adjuntos, por su orden.',
    },
    distractors: [
      {
        text: 'El Presidente del Gobierno, que abre el procedimiento en tres meses desde la declaración de vacante producida.',
        trap: 'wrong_competent_body',
        why: 'Declara la vacante el Presidente del Congreso y el inicio no debe superar un mes, no tres.',
      },
      {
        text: 'La Comisión Mixta, que propone al nuevo titular por mayoría simple sin plazo máximo de iniciación alguna.',
        trap: 'factual_misapplication',
        why: 'La Comisión Mixta no declara la vacante: la declara el Presidente del Congreso con inicio en un mes.',
      },
      {
        text: 'El Presidente del Senado, con acreditación conjunta de ambas Presidencias y publicación inmediata en boletín.',
        trap: 'partial_rule_accuracy',
        why: 'La acreditación conjunta de los Presidentes se refiere al nombramiento, no a la declaración de vacante, que es del Congreso.',
      },
    ],
    legal: 'LO 3/1981, Defensor del Pueblo (vacante e interinidad)',
    cluster: 'cluster_t5g_defensor',
    difficulty: 3,
  },
  {
    stem: '¿A qué mandato e instrucciones está sujeto el Defensor en el ejercicio de sus funciones?',
    prompt: 'La respuesta corta es la que buscaba el profesor: ninguna dependencia jerárquica.',
    key: 'A',
    correct: {
      text: 'A ninguno: actúa con autonomía según su propio criterio.',
      rule: 'El Defensor del Pueblo no está sujeto a mandato imperativo alguno ni recibirá instrucciones de ninguna autoridad; desempeñará sus funciones con autonomía y según su criterio.',
    },
    distractors: [
      {
        text: 'Al mandato imperativo de las Cortes que lo designaron y a las instrucciones del Gobierno en cada expediente.',
        trap: 'rule_exception_swap',
        why: 'Es justo lo contrario: sin mandato imperativo y sin instrucciones de autoridad alguna, con autonomía de criterio.',
      },
      {
        text: 'A las instrucciones de la Comisión Mixta, salvo cuando el asunto afecte a la Administración de Justicia ordinaria.',
        trap: 'wrong_competent_body',
        why: 'Tampoco la Comisión Mixta le da instrucciones: su relación con las Cortes no altera la autonomía funcional.',
      },
      {
        text: 'Solo a su propio criterio profesional, pero recibiendo instrucciones vinculantes de los presidentes de Cámara.',
        trap: 'partial_rule_accuracy',
        why: 'Acierta en la autonomía de criterio, pero añade unas instrucciones vinculantes que la ley excluye expresamente.',
      },
    ],
    legal: 'LO 3/1981, Defensor del Pueblo (independencia funcional)',
    cluster: 'cluster_t5g_defensor',
    difficulty: 2,
  },
  {
    stem: '¿Qué protección penal y judicial rodea al Defensor por opiniones y actos de su cargo?',
    prompt: 'Separa la protección por el ejercicio de la regla general para el resto de supuestos.',
    key: 'A',
    correct: {
      text: 'Inviolabilidad por ellos; fuera, detención solo en flagrante delito.',
      rule: 'El Defensor goza de inviolabilidad: no podrá ser detenido, expedientado, multado, perseguido ni juzgado por las opiniones o actos realizados en el ejercicio de sus competencias; en los demás casos no podrá ser detenido ni retenido sino en caso de flagrante delito, correspondiendo la inculpación, prisión y juicio a la Sala de lo Penal del Tribunal Supremo, con igual régimen para los Adjuntos en el ejercicio de sus funciones.',
    },
    distractors: [
      {
        text: 'Aforamiento ante el Tribunal Constitucional y detención preventiva libre con autorización gubernamental previa.',
        trap: 'wrong_competent_body',
        why: 'El fuero es la Sala de lo Penal del Tribunal Supremo y fuera del ejercicio solo cabe detención en flagrante delito.',
      },
      {
        text: 'Inmunidad solo durante el primer año de mandato y suplicatorio previo de la Cámara que lo eligió en su momento.',
        trap: 'temporal_confusion',
        why: 'La inviolabilidad no caduca al año ni se articula como suplicatorio parlamentario de los arts. 71 CE.',
      },
      {
        text: 'Responsabilidad plena por cualquier opinión emitida, sin fuero ni inviolabilidad alguna por el ejercicio del cargo.',
        trap: 'absolute_relative_confusion',
        why: 'Por opiniones y actos del ejercicio precisamente goza de inviolabilidad, con fuero en el Supremo para lo demás.',
      },
    ],
    legal: 'LO 3/1981, Defensor del Pueblo (inviolabilidad e inmunidad)',
    cluster: 'cluster_t5g_defensor',
    difficulty: 3,
  },
  {
    stem: '¿Qué seis situaciones resultan incompatibles con el cargo según la LO 3/1981?',
    prompt: 'Es una lista cerrada de seis; rebate las que sustituyen algún supuesto por otro no previsto.',
    key: 'A',
    correct: {
      text: 'Mandato representativo, cargo político, servicio activo, afiliación partidaria, carrera judicial o fiscal y actividad profesional.',
      rule: 'Son incompatibles: todo mandato representativo; todo cargo político o actividad de propaganda política; la permanencia en el servicio activo de cualquier Administración pública; la afiliación a un partido político o el desempeño de funciones directivas en partido, sindicato, asociación o fundación y el empleo a su servicio; el ejercicio de las carreras judicial y fiscal; y cualquier actividad profesional, liberal, mercantil o laboral.',
    },
    distractors: [
      {
        text: 'Mandato representativo, cargo político, servicio activo, actividad sindical, docencia reglada y voluntariado organizado.',
        trap: 'factual_misapplication',
        why: 'Sustituye supuestos tasados por otros: la lista es mandato, cargo político, servicio activo, afiliación, carreras y actividad profesional.',
      },
      {
        text: 'Cargo político, propaganda, servicio activo, carrera judicial, empresa familiar propia y residencia en el extranjero.',
        trap: 'hyper_narrow_statement',
        why: 'La residencia en el extranjero no es causa y la empresa familiar se subsume en actividad mercantil, pero faltan mandato y afiliación.',
      },
      {
        text: 'Solo el servicio activo y la carrera judicial, porque el resto de actividades son compatibles con el cargo.',
        trap: 'absolute_relative_confusion',
        why: 'La ley incompatibiliza también mandatos representativos, cargos políticos, afiliación/dirección y toda actividad profesional.',
      },
    ],
    legal: 'LO 3/1981, Defensor del Pueblo (incompatibilidades)',
    cluster: 'cluster_t5g_defensor',
    difficulty: 3,
  },
  {
    stem: '¿Qué plazo hay para apartar una incompatibilidad tras el nombramiento y qué efecto tiene la sobrevenida?',
    prompt: 'Atención al dies a quo: desde el nombramiento y antes de tomar posesión, no desde la posesión.',
    key: 'A',
    correct: {
      text: 'Diez días naturales antes de la posesión; la sobrevenida equivale a renuncia.',
      rule: 'El Defensor deberá cesar en las situaciones de incompatibilidad dentro de los diez días naturales siguientes a su nombramiento y antes de tomar posesión, entendiéndose en caso contrario que no acepta el nombramiento; si la incompatibilidad sobreviene, se entenderá que renuncia al cargo en la fecha en que aquella se hubiere producido.',
    },
    distractors: [
      {
        text: 'Un mes desde la publicación en el boletín oficial, y la sobrevenida se sanciona solo con suspensión temporal.',
        trap: 'numeric_substitution',
        why: 'El plazo es de diez días naturales desde el nombramiento y antes de la posesión, y la sobrevenida equivale a renuncia.',
      },
      {
        text: 'Diez días hábiles tras la posesión efectiva, pudiendo mantener el servicio activo durante ese periodo inicial.',
        trap: 'wrong_start_date',
        why: 'El cómputo es en días naturales desde el nombramiento y debe cesar antes de tomar posesión.',
      },
      {
        text: 'No hay plazo: puede compatibilizar el cargo hasta que las Cortes declaren la incompatibilidad por mayoría.',
        trap: 'absolute_relative_confusion',
        why: 'Sí hay plazo de diez días naturales y, sin cese, se entiende que no acepta el nombramiento.',
      },
    ],
    legal: 'LO 3/1981, Defensor del Pueblo (cese en incompatibilidades)',
    cluster: 'cluster_t5g_defensor',
    difficulty: 3,
  },
  {
    stem: '¿Quién puede dirigirse al Defensor o solicitar su intervención, y cómo en el caso de cargos parlamentarios?',
    prompt: 'Hay una vía ciudadana general y otra cauce cualificado para diputados, comisiones y la Comisión Mixta.',
    key: 'A',
    correct: {
      text: 'Persona con interés legítimo; parlamentarios y comisiones, por escrito motivado.',
      rule: 'Puede dirigirse al Defensor toda persona natural o jurídica que invoque un interés legítimo, sin restricción alguna; pueden solicitar su intervención mediante escrito motivado los Diputados y Senadores individualmente, las comisiones de investigación o relacionadas con la defensa de los derechos y la Comisión Mixta Congreso‑Senado. Ninguna autoridad administrativa podrá presentar quejas en asuntos de su competencia.',
    },
    distractors: [
      {
        text: 'Solo el interesado directo en el expediente, sin que ningún parlamentario pueda pedir su intervención motivada.',
        trap: 'hyper_narrow_statement',
        why: 'Junto a la persona interesada también pueden solicitarla parlamentarios, comisiones y la Comisión Mixta por escrito motivado.',
      },
      {
        text: 'Solo las Cortes en pleno mediante acuerdo adoptado por mayoría de tres quintos de ambas Cámaras reunidas.',
        trap: 'wrong_competent_body',
        why: 'La legitimación no exige acuerdo plenario reforzado: basta el interés legítimo y, en su caso, el escrito motivado.',
      },
      {
        text: 'Únicamente los españoles mayores de edad, quedando excluidas las personas jurídicas y las comisiones parlamentarias.',
        trap: 'absolute_relative_confusion',
        why: 'Pueden acudir personas naturales y jurídicas con interés legítimo, así como comisiones parlamentarias por escrito motivado.',
      },
    ],
    legal: 'LO 3/1981, Defensor del Pueblo (legitimación)',
    cluster: 'cluster_t5g_defensor',
    difficulty: 2,
  },
  {
    stem: '¿Qué forma, identificación y plazo máximo exige la queja ante el Defensor?',
    prompt: 'Rechaza la queja anónima y sin firma: estos dos rasgos formales son la primera trampa.',
    key: 'A',
    correct: {
      text: 'Firmada e identificada, razonada y en el plazo máximo de un año.',
      rule: 'Toda queja se presentará firmada por el interesado, indicando nombre, apellidos y domicilio, en escrito razonado y en el plazo máximo de un año desde que tuviera conocimiento de los hechos; las actuaciones son gratuitas y no será preceptiva la asistencia de letrado ni de procurador.',
    },
    distractors: [
      {
        text: 'Anónima y sin firma, en cualquier plazo desde los hechos y con asistencia obligatoria de letrado colegiado ejerciente.',
        trap: 'rule_exception_swap',
        why: 'Invertida: debe ir firmada e identificada en el plazo de un año y la asistencia letrada no es preceptiva.',
      },
      {
        text: 'Firmada por un procurador, con identificación completa y plazo de un mes desde la resolución recurrida administrativa.',
        trap: 'numeric_substitution',
        why: 'No exige procurador ni un mes: firma el interesado con sus datos, razonando la queja dentro del año.',
      },
      {
        text: 'Oral ante el registro, sin datos de domicilio y con plazo de cinco años desde el conocimiento inicial de los hechos.',
        trap: 'factual_misapplication',
        why: 'Debe ser escrita, firmada, identificada con domicilio y razonada, y el plazo máximo es de un año.',
      },
    ],
    legal: 'LO 3/1981, Defensor del Pueblo (forma y plazo de la queja)',
    cluster: 'cluster_t5g_defensor',
    difficulty: 2,
  },

  // 103-115 — Defensor del Pueblo: tramitación, instrucción, resoluciones e informes
  {
    stem: '¿Qué hace el Defensor cuando un asunto está ya ante un tribunal?',
    prompt: 'La regla cubre tanto el asunto pendiente al llegar como el que se judicializa después.',
    key: 'A',
    correct: {
      text: 'No lo examina individualmente y suspende si ya intervenía.',
      rule: 'El Defensor no entrará en el examen individual de quejas sobre las que esté pendiente resolución judicial y lo suspenderá si, iniciada su actuación, se interpusiera demanda o recurso ante cualquier tribunal.',
    },
    distractors: [
      {
        text: 'Lo examina igualmente y puede anular la actuación judicial si detecta indefensión del ciudadano recurrente.',
        trap: 'wrong_competent_body',
        why: 'No examina lo pendiente judicialmente ni anula actuaciones de tribunales: se abstiene o suspende.',
      },
      {
        text: 'Lo deriva siempre al Tribunal Constitucional para que resuelva también la queja ciudadana presentada.',
        trap: 'factual_misapplication',
        why: 'La derivación no es al Tribunal Constitucional: simplemente no entra o suspende su examen individual.',
      },
      {
        text: 'Paraliza su actuación solo en amparos constitucionales, continuando siempre en el resto de procesos judiciales.',
        trap: 'hyper_narrow_statement',
        why: 'La regla alcanza a cualquier tribunal, no solo al recurso de amparo ante el Tribunal Constitucional.',
      },
    ],
    legal: 'LO 3/1981, Defensor del Pueblo (pendencia judicial)',
    cluster: 'cluster_t5g_defensor',
    difficulty: 3,
  },
  {
    stem: '¿Qué quejas debe rechazar siempre y cuáles puede rechazar discrecionalmente?',
    prompt: 'Una categoría es obligatoria y la otra potestativa: no inviertas los adverbios.',
    key: 'A',
    correct: {
      text: 'Siempre, las anónimas; potestativamente, las de mala fe o sin fundamento.',
      rule: 'El Defensor rechazará las quejas anónimas y podrá rechazar las que advierta con mala fe, carencia de fundamento, inexistencia de pretensión o cuya tramitación cause un perjuicio legítimo a un tercero; el rechazo se hará en escrito motivado.',
    },
    distractors: [
      {
        text: 'Siempre, las presentadas fuera de plazo; nunca puede rechazar una queja anónima por su carácter inicial.',
        trap: 'rule_exception_swap',
        why: 'Al revés: el rechazo obligatorio es el de las anónimas, no el de las extemporáneas.',
      },
      {
        text: 'Facultativamente, las anónimas identificables a posteriori; obligatoriamente, las que carezcan de fundamento.',
        trap: 'partial_rule_accuracy',
        why: 'Invierte los adverbios: anónimas se rechazan siempre y las infundadas solo potestativamente.',
      },
      {
        text: 'Solo las que afecten a un tercero, porque la mala fe y la falta de fundamento se investigan siempre a fondo.',
        trap: 'hyper_narrow_statement',
        why: 'También son potestativas las de mala fe, carencia de fundamento e inexistencia de pretensión.',
      },
    ],
    legal: 'LO 3/1981, Defensor del Pueblo (rechazo de quejas)',
    cluster: 'cluster_t5g_defensor',
    pair: 'pair_t5g_rechazo_obligatorio_vs_facultativo',
    difficulty: 3,
  },
  {
    stem: 'Admitida una queja, ¿qué plazo cabe para el informe inicial del organismo afectado?',
    prompt: 'No confundas este informe inicial con la respuesta a las recomendaciones finales.',
    key: 'A',
    correct: {
      text: 'Quince días naturales, ampliables según las circunstancias del caso.',
      rule: 'Admitida la queja, el Defensor promoverá una investigación sumaria e informal y dará cuenta al organismo o dependencia para que su jefe remita informe escrito en el plazo máximo de quince días naturales, ampliable cuando concurran circunstancias que lo aconsejen a juicio del Defensor.',
    },
    distractors: [
      {
        text: 'Un mes natural improrrogable contado desde la respuesta inicial de la autoridad a las recomendaciones formuladas.',
        trap: 'numeric_substitution',
        why: 'El mes máximo es para responder por escrito a advertencias y recomendaciones, no para este informe inicial.',
      },
      {
        text: 'Diez días hábiles desde la interposición de la queja, sin posibilidad de ampliación por causa razonada alguna.',
        trap: 'wrong_start_date',
        why: 'El plazo es de quince días naturales desde el requerimiento y sí admite ampliación motivada.',
      },
      {
        text: 'El plazo que fije libremente el organismo informado, sin que el Defensor pueda ampliarlo ni acortarlo nunca.',
        trap: 'absolute_relative_confusion',
        why: 'Lo fija el Defensor en quince días naturales y puede ampliarlo a su juicio según las circunstancias.',
      },
    ],
    legal: 'LO 3/1981, Defensor del Pueblo (instrucción de la queja)',
    cluster: 'cluster_t5g_defensor',
    difficulty: 3,
  },
  {
    stem: '¿Qué calificación puede recibir la negativa a remitir ese informe inicial?',
    prompt: 'Es una calificación pública con reflejo en los informes a las Cortes, no una sanción penal.',
    key: 'A',
    correct: {
      text: 'Hostil y entorpecedora, hecha pública de inmediato.',
      rule: 'La negativa o negligencia en el envío del informe inicial solicitado por el Defensor, tanto del funcionario responsable como de su superior, podrá ser considerada como hostil y entorpecedora de sus funciones, haciéndola pública de inmediato y destacándola en su informe anual o especial a las Cortes.',
    },
    distractors: [
      {
        text: 'Incompatibilidad sobrevenida equivalente a renuncia inmediata del funcionario responsable del organismo.',
        trap: 'conceptual_merger',
        why: 'La renuncia por incompatibilidad sobrevenida es régimen del cargo de Defensor, no de este funcionario.',
      },
      {
        text: 'Delito doloso consumado que el Defensor debe comunicar al Fiscal General del Estado al momento.',
        trap: 'wrong_legal_object',
        why: 'La comunicación a la Fiscalía procede ante hechos presumiblemente delictivos, no ante este retraso informativo.',
      },
      {
        text: 'Falta leve sin relevancia que solo consta en el expediente interno de la queja admitida a trámite.',
        trap: 'factual_misapplication',
        why: 'La ley permite calificarla como hostil y entorpecedora, con publicidad inmediata y reflejo en el informe.',
      },
    ],
    legal: 'LO 3/1981, Defensor del Pueblo (deber de informar)',
    cluster: 'cluster_t5g_defensor',
    difficulty: 2,
  },
  {
    stem: '¿Qué deber de colaboración tienen los poderes públicos con el Defensor durante una investigación?',
    prompt: 'Incluye el acceso documental y su única excepción tasada con acuerdo y certificación.',
    key: 'A',
    correct: {
      text: 'Auxiliar de forma preferente y urgente, sin negar el acceso documental.',
      rule: 'Todos los poderes públicos están obligados a auxiliar con carácter preferente y urgente al Defensor en sus investigaciones, inspecciones y estudios, incluida la personación en centros, las entrevistas y el estudio de expedientes, sin que pueda negársele el acceso a ningún expediente o documentación administrativa; solo los documentos reservados podrán no remitirse si el Consejo de Ministros acuerda su no remisión, acompañando certificación acreditativa del acuerdo denegatorio.',
    },
    distractors: [
      {
        text: 'Colaborar solo si el organismo investigado acepta expresamente la petición formulada por el Defensor.',
        trap: 'hyper_narrow_statement',
        why: 'El deber es preferente y urgente por ley, no condicionado a la aceptación del organismo investigado.',
      },
      {
        text: 'Remitir únicamente un resumen anual de su actividad, sin acceso a expedientes concretos investigados.',
        trap: 'factual_misapplication',
        why: 'El auxilio incluye personación, entrevistas y acceso a expedientes y documentación concreta.',
      },
      {
        text: 'Negar todo documento reservado sin acuerdo del Consejo de Ministros ni certificación justificativa alguna.',
        trap: 'partial_rule_accuracy',
        why: 'Acierta en la reserva como excepción, pero exige acuerdo del Consejo de Ministros y certificación denegatoria.',
      },
    ],
    legal: 'LO 3/1981, Defensor del Pueblo (auxilio y acceso)',
    cluster: 'cluster_t5g_defensor',
    difficulty: 3,
  },
  {
    stem: 'Si en una investigación aparece un hecho presumiblemente delictivo, ¿a quién lo comunica el Defensor?',
    prompt: 'Es una derivación inmediata y externa, no un traslado jerárquico interno.',
    key: 'A',
    correct: {
      text: 'Sin demora, al Fiscal General del Estado para lo procedente.',
      rule: 'Cuando el Defensor tenga conocimiento, en el ejercicio de sus funciones, de una conducta presumiblemente delictiva, lo pondrá de inmediato en conocimiento del Fiscal General del Estado; también podrá ejercitar de oficio la acción de responsabilidad contra autoridades, funcionarios y agentes sin necesidad de previa reclamación por escrito.',
    },
    distractors: [
      {
        text: 'Al Ministro del departamento afectado y a la máxima autoridad administrativa investigada en el expediente.',
        trap: 'wrong_competent_body',
        why: 'Ese escalado es para recomendaciones no atendidas, no para hechos presumiblemente delictivos.',
      },
      {
        text: 'Al Tribunal Constitucional, para que incoe el recurso de amparo correspondiente al ciudadano perjudicado.',
        trap: 'wrong_legal_object',
        why: 'La comunicación inmediata es a la Fiscalía General del Estado, no la incoación de un amparo por el TC.',
      },
      {
        text: 'A la Comisión Mixta, que deberá decidir por mayoría simple la imputación del hecho presuntamente delictivo.',
        trap: 'factual_misapplication',
        why: 'La Comisión Mixta no imputa delitos ni decide esas comunicaciones: se ponen en conocimiento de la Fiscalía.',
      },
    ],
    legal: 'LO 3/1981, Defensor del Pueblo (hechos delictivos)',
    cluster: 'cluster_t5g_defensor',
    difficulty: 2,
  },
  {
    stem: '¿Qué fuerza tienen las propuestas de cambio que formula el Defensor a la Administración?',
    prompt: 'La clase insistió en su naturaleza no vinculante, pese a su peso institucional.',
    key: 'A',
    correct: {
      text: 'Son sugerencias, no imposiciones de cumplimiento obligatorio.',
      rule: 'El Defensor puede sugerir la modificación de criterios administrativos y de aspectos normativos, y formular advertencias, recomendaciones, recordatorios de los deberes legales y sugerencias; su fuerza es recomendatoria, no sustituye la decisión administrativa ni impone el cambio.',
    },
    distractors: [
      {
        text: 'Son vinculantes y obligan a modificar el criterio administrativo en el plazo máximo de un mes natural.',
        trap: 'overbroad_statement',
        why: 'Obligan a responder por escrito en un mes, pero el contenido de la sugerencia no es vinculante.',
      },
      {
        text: 'Anulan automáticamente el acto investigado y sustituyen la decisión del órgano administrativo afectado.',
        trap: 'wrong_competent_body',
        why: 'El Defensor no anula actos ni decide en lugar de la Administración: sugiere y recomienda.',
      },
      {
        text: 'Solo tienen efecto si las Cortes las ratifican por mayoría de tres quintos en sesión conjunta posterior.',
        trap: 'hyper_narrow_statement',
        why: 'No requieren ratificación reforzada bicameral: valen como sugerencia/recomendación con deber de respuesta.',
      },
    ],
    legal: 'LO 3/1981, Defensor del Pueblo (resoluciones)',
    cluster: 'cluster_t5g_defensor',
    difficulty: 2,
  },
  {
    stem: '¿Qué instrumentos puede formular el Defensor y qué respuesta cabe esperar de las autoridades?',
    prompt: 'Separa los verbos de formulación del deber de respuesta escrita y de su plazo.',
    key: 'A',
    correct: {
      text: 'Advertencias y recomendaciones, con respuesta escrita en un mes como máximo.',
      rule: 'El Defensor puede formular a autoridades y funcionarios advertencias, recomendaciones, recordatorios de sus deberes legales y sugerencias para adoptar nuevas medidas, estando obligados a responder por escrito en el plazo máximo de un mes; si no se produce medida adecuada ni informe de razones, pondrá los antecedentes en conocimiento del Ministro del departamento afectado o de la máxima autoridad de la Administración.',
    },
    distractors: [
      {
        text: 'Resoluciones ejecutivas con sanción pecuniaria y respuesta obligatoria en quince días naturales desde su emisión.',
        trap: 'conceptual_merger',
        why: 'No impone sanciones y el plazo de respuesta escrita a estas formulaciones es de un mes máximo, no de quince días.',
      },
      {
        text: 'Recursos de inconstitucionalidad sin respuesta administrativa posible hasta la sentencia del Tribunal Constitucional.',
        trap: 'wrong_legal_object',
        why: 'Mezcla la legitimación procesal con las formulaciones ordinarias, que sí exigen respuesta escrita en un mes.',
      },
      {
        text: 'Simples notas informativas sin deber de respuesta escrita por parte de autoridades ni funcionarios afectados.',
        trap: 'hyper_narrow_statement',
        why: 'Sí existe deber de responder por escrito en el plazo máximo de un mes a advertencias y recomendaciones.',
      },
    ],
    legal: 'LO 3/1981, Defensor del Pueblo (formulaciones y respuesta)',
    cluster: 'cluster_t5g_defensor',
    difficulty: 3,
  },
  {
    stem: '¿Ante el Tribunal Constitucional, qué dos recursos puede interponer el Defensor por sí mismo?',
    prompt: 'Son dos cauces cortos y conocidos; no los confundas con conflictos de competencias.',
    key: 'A',
    correct: {
      text: 'El de inconstitucionalidad y el de amparo.',
      rule: 'El Defensor del Pueblo está legitimado para interponer el recurso de inconstitucionalidad y el recurso de amparo ante el Tribunal Constitucional.',
    },
    distractors: [
      {
        text: 'El conflicto positivo de competencias y la cuestión de inconstitucionalidad prejudicial planteada al juez.',
        trap: 'conceptual_merger',
        why: 'La cuestión la plantea el juez y el conflicto de competencias tiene legitimados tasados distintos.',
      },
      {
        text: 'El recurso previo contra proyectos estatutarios y el conflicto en defensa de la autonomía local municipal.',
        trap: 'wrong_legal_object',
        why: 'Esos cauces no integran la legitimación del Defensor, que alcanza a inconstitucionalidad y amparo.',
      },
      {
        text: 'Solo el amparo, porque la inconstitucionalidad queda reservada al Presidente del Gobierno y a cincuenta diputados.',
        trap: 'hyper_narrow_statement',
        why: 'También está legitimado para el recurso de inconstitucionalidad, junto a los demás legitimados del art. 162.1 CE.',
      },
    ],
    legal: 'LO 3/1981, Defensor del Pueblo (legitimación constitucional)',
    cluster: 'cluster_t5g_defensor',
    difficulty: 2,
  },
  {
    stem: '¿Qué periodicidad y contenido mínimo tiene el informe que el Defensor presenta a las Cortes?',
    prompt: 'Piensa en el momento parlamentario ordinario y en el balance de quejas del ejercicio.',
    key: 'A',
    correct: {
      text: 'Anual en periodo ordinario, con quejas, rechazos e investigaciones y resultados.',
      rule: 'El Defensor dará cuenta anualmente a las Cortes Generales, en periodo ordinario de sesiones, del número y tipo de quejas presentadas, de las rechazadas y sus causas, de las investigadas y su resultado, con especificación de las sugerencias y recomendaciones formuladas.',
    },
    distractors: [
      {
        text: 'Quincenal a la Comisión Mixta, sin detallar rechazos ni resultados de las investigaciones practicadas.',
        trap: 'temporal_confusion',
        why: 'La periodicidad es anual ante las Cortes en periodo ordinario, con detalle de rechazos e investigaciones.',
      },
      {
        text: 'Al concluir el mandato de cinco años, con un resumen general sin especificación de sugerencias formuladas.',
        trap: 'hyper_narrow_statement',
        why: 'No es un informe único final: es anual y debe especificar quejas, rechazos, investigaciones y resultados.',
      },
      {
        text: 'Solo extraordinario cuando las Cámaras no estén reunidas, dirigido a las Diputaciones Permanentes siempre.',
        trap: 'rule_exception_swap',
        why: 'Eso describe el informe extraordinario por gravedad o urgencia, no el balance anual ordinario.',
      },
    ],
    legal: 'LO 3/1981, Defensor del Pueblo (informe anual)',
    cluster: 'cluster_t5g_defensor',
    difficulty: 2,
  },
  {
    stem: '¿Cuándo cabe un informe extraordinario y dónde se canaliza su presentación?',
    prompt: 'Contrasta este cauce urgente con el balance anual del apartado anterior.',
    key: 'A',
    correct: {
      text: 'Por gravedad o urgencia, a las Diputaciones si las Cámaras no están reunidas; se publica.',
      rule: 'El Defensor podrá presentar un informe extraordinario cuando la gravedad o urgencia de los hechos lo aconseje, dirigido a las Diputaciones Permanentes si las Cámaras no estuvieran reunidas; los informes anuales y, en su caso, los extraordinarios serán publicados.',
    },
    distractors: [
      {
        text: 'Anualmente en periodo ordinario, con remisión al Gobierno y publicación reservada al propio Defensor.',
        trap: 'temporal_confusion',
        why: 'Ese es el informe anual ordinario; el extraordinario exige gravedad o urgencia y se dirige a las Diputaciones si procede.',
      },
      {
        text: 'Solo tras la expiración del mandato, con publicación en el boletín oficial de la Comisión Mixta correspondiente.',
        trap: 'wrong_start_date',
        why: 'No espera a la expiración: cabe durante el mandato por gravedad o urgencia de los hechos.',
      },
      {
        text: 'Por simple conveniencia política, a la Mesa del Congreso sin publicación de su contenido íntegro anual.',
        trap: 'factual_misapplication',
        why: 'El presupuesto es gravedad o urgencia, no conveniencia política, y el informe se publica.',
      },
    ],
    legal: 'LO 3/1981, Defensor del Pueblo (informe extraordinario)',
    cluster: 'cluster_t5g_defensor',
    difficulty: 2,
  },
  {
    stem: 'Recibida una queja sobre el funcionamiento de la Administración de Justicia, ¿qué cauce especial sigue el Defensor?',
    prompt: 'No investigues directamente al juez: el cauce especial pasa por otro órgano vinculado al Poder Judicial.',
    key: 'A',
    correct: {
      text: 'La dirige al Ministerio Fiscal para que investigue y adopte medidas.',
      rule: 'Cuando el Defensor reciba quejas referidas al funcionamiento de la Administración de Justicia, deberá dirigirlas al Ministerio Fiscal para que investigue y adopte las medidas oportunas, o dar traslado de las mismas al Consejo General del Poder Judicial; en la Administración Militar velará por el respeto de los derechos sin interferir en el mando de la Defensa Nacional.',
    },
    distractors: [
      {
        text: 'Investiga directamente al juez o tribunal y puede suspender al magistrado mientras dura la actuación iniciada.',
        trap: 'wrong_competent_body',
        why: 'No investiga directamente a jueces ni suspende magistrados: deriva a la Fiscalía o traslada al CGPJ.',
      },
      {
        text: 'La remite a la Sala de lo Penal del Tribunal Supremo para que incoe la inculpación correspondiente inmediata.',
        trap: 'conceptual_merger',
        why: 'Esa Sala es el fuero del Defensor y sus Adjuntos, no el cauce de las quejas sobre la Administración de Justicia.',
      },
      {
        text: 'La incorpora a su informe anual sin derivación alguna a órganos vinculados con el Poder Judicial ordinario.',
        trap: 'hyper_narrow_statement',
        why: 'Sí hay derivación obligada: al Ministerio Fiscal para investigar y adoptar medidas, o traslado al CGPJ.',
      },
    ],
    legal: 'LO 3/1981, Defensor del Pueblo (Administración de Justicia)',
    cluster: 'cluster_t5g_defensor',
    difficulty: 3,
  },
  {
    stem: '¿Se detiene la actividad del Defensor cuando las Cortes no están reunidas o han sido disueltas?',
    prompt: 'Piensa en el órgano permanente que recoge la relación institucional en esos intervalos.',
    key: 'A',
    correct: {
      text: 'No: continúa, dirigiéndose entonces a las Diputaciones Permanentes.',
      rule: 'La actividad del Defensor del Pueblo no se verá interrumpida cuando las Cortes Generales no estén reunidas, hubieren sido disueltas o hubiere expirado su mandato, dirigiéndose entonces a las Diputaciones Permanentes.',
    },
    distractors: [
      {
        text: 'Sí, hasta que se constituyan las nuevas Cortes, salvo actuaciones urgentes autorizadas por el Gobierno.',
        trap: 'temporal_confusion',
        why: 'La actividad no se interrumpe por la disolución ni por la falta de reunión: continúa ante las Diputaciones Permanentes.',
      },
      {
        text: 'Solo se interrumpe en disolución, pero nunca cuando las Cortes están simplemente no reunidas en periodo ordinario.',
        trap: 'partial_rule_accuracy',
        why: 'Acierta en la no reunión, pero también la disolución y la expiración del mandato dejan la actividad intacta.',
      },
      {
        text: 'Continúa únicamente ante la Comisión Mixta, sin poder dirigirse a ningún órgano parlamentario permanente alguno.',
        trap: 'wrong_competent_body',
        why: 'El cauce en esos supuestos son las Diputaciones Permanentes, no solo la Comisión Mixta.',
      },
    ],
    legal: 'LO 3/1981, Defensor del Pueblo (continuidad institucional)',
    cluster: 'cluster_t5g_defensor',
    difficulty: 2,
  },
];

function buildOptions(question: Question): MCQOption[] {
  const correctIndex = question.key.charCodeAt(0) - 65;
  const distractorQueue = [...question.distractors];
  const options: MCQOption[] = [];

  for (let optionIndex = 0; optionIndex < 4; optionIndex += 1) {
    const id = String.fromCharCode(65 + optionIndex);
    if (optionIndex === correctIndex) {
      options.push({
        id,
        text: question.correct.text,
        is_correct: true,
        trap_type: 'partial_rule_accuracy',
        explanation: question.correct.rule,
        condition_if_correct: 'Correcta conforme a la regla sintetizada en la explicación.',
      });
      continue;
    }

    const spec = distractorQueue.shift()!;
    options.push({
      id,
      text: spec.text,
      is_correct: false,
      trap_type: spec.trap,
      explanation: `Incorrecta (${spec.trap}): ${spec.why}`,
      condition_if_correct: `Solo sería correcta si la norma aplicable estableciera: «${spec.text}».`,
    });
  }

  return options;
}

function makeItem(question: Question, index: number): Item {
  const options = buildOptions(question);
  const numeric = /\d|%|€/.test(question.stem) || /\d|%|€/.test(question.correct.text);
  const cognitive: CognitiveOperation[] = numeric
    ? ['generative_retrieval', 'numeric_precision', 'micro_discrimination']
    : ['generative_retrieval', 'micro_discrimination', 'application'];

  return {
    id: `item-t5g-${index + 1}`,
    topic_id: TOPIC,
    cluster_id: question.cluster,
    ...(question.pair ? { confusion_pair_id: question.pair } : {}),
    item_type: 'cover_and_generate_mcq',
    stem: question.stem,
    prompt_before_options: question.prompt,
    options,
    correct_answer: question.key,
    legal_basis: question.legal,
    rule_statement: question.correct.text,
    why_correct: question.correct.rule,
    distractor_analysis: Object.fromEntries(
      options.filter((option) => !option.is_correct).map((option) => [option.id, option.explanation!]),
    ),
    trap_types: options.filter((option) => !option.is_correct).map((option) => option.trap_type!),
    corrective_rule: question.prompt,
    difficulty: question.difficulty,
    cognitive_operations: cognitive,
    status: 'validated',
    source: 'manual',
    created_at: now,
    updated_at: now,
  };
}

export const seedItemsTema5General: Item[] = questionBank.map(makeItem);
