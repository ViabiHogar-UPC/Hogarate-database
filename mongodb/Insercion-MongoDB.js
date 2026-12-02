use("ViabiHogar");
db.distritos.drop();
db.empresas_desarrolladoras.drop();
db.subsidios.drop();
db.servicios_esenciales.drop();
db.proyectos_habitacionales.drop();
db.usuarios.drop();
db.comparaciones_viabilidad.drop();
db.leads.drop();

db.createCollection("distritos");
db.distritos.insertMany([
  {
    _id: 1,
    nombre: "San Miguel",
    zona_urbana: "Lima Moderna",
    provincia: { id_provincia: 1, nombre: "Lima" },
    departamento: { id_departamento: 1, nombre: "Lima" },
    indicadores_seguridad: [
      { id_indicador: 1, tasa_victimizacion: NumberDecimal("18.40"), percepcion_inseguridad: NumberDecimal("62.50"), periodo_medicion: "2025-II", fuente: "INEI" },
      { id_indicador: 11, tasa_victimizacion: NumberDecimal("17.85"), percepcion_inseguridad: NumberDecimal("60.20"), periodo_medicion: "2026-I", fuente: "MININTER" }
    ]
  },
  {
    _id: 2,
    nombre: "Comas",
    zona_urbana: "Lima Norte",
    provincia: { id_provincia: 1, nombre: "Lima" },
    departamento: { id_departamento: 1, nombre: "Lima" },
    indicadores_seguridad: [
      { id_indicador: 2, tasa_victimizacion: NumberDecimal("31.20"), percepcion_inseguridad: NumberDecimal("84.10"), periodo_medicion: "2025-II", fuente: "INEI" },
      { id_indicador: 12, tasa_victimizacion: NumberDecimal("29.90"), percepcion_inseguridad: NumberDecimal("82.00"), periodo_medicion: "2026-I", fuente: "MININTER" }
    ]
  },
  {
    _id: 3,
    nombre: "Villa El Salvador",
    zona_urbana: "Lima Sur",
    provincia: { id_provincia: 1, nombre: "Lima" },
    departamento: { id_departamento: 1, nombre: "Lima" },
    indicadores_seguridad: [
      { id_indicador: 3, tasa_victimizacion: NumberDecimal("29.80"), percepcion_inseguridad: NumberDecimal("81.40"), periodo_medicion: "2025-II", fuente: "INEI" }
    ]
  },
  {
    _id: 4,
    nombre: "Ate",
    zona_urbana: "Lima Este",
    provincia: { id_provincia: 1, nombre: "Lima" },
    departamento: { id_departamento: 1, nombre: "Lima" },
    indicadores_seguridad: [
      { id_indicador: 4, tasa_victimizacion: NumberDecimal("30.50"), percepcion_inseguridad: NumberDecimal("82.90"), periodo_medicion: "2025-II", fuente: "INEI" }
    ]
  },
  {
    _id: 5,
    nombre: "San Juan de Lurigancho",
    zona_urbana: "Lima Este",
    provincia: { id_provincia: 1, nombre: "Lima" },
    departamento: { id_departamento: 1, nombre: "Lima" },
    indicadores_seguridad: [
      { id_indicador: 5, tasa_victimizacion: NumberDecimal("34.70"), percepcion_inseguridad: NumberDecimal("88.60"), periodo_medicion: "2025-II", fuente: "INEI" }
    ]
  },
  {
    _id: 6,
    nombre: "Carabayllo",
    zona_urbana: "Lima Norte",
    provincia: { id_provincia: 1, nombre: "Lima" },
    departamento: { id_departamento: 1, nombre: "Lima" },
    indicadores_seguridad: [
      { id_indicador: 6, tasa_victimizacion: NumberDecimal("26.90"), percepcion_inseguridad: NumberDecimal("77.30"), periodo_medicion: "2025-II", fuente: "INEI" }
    ]
  },
  {
    _id: 7,
    nombre: "Chorrillos",
    zona_urbana: "Lima Sur",
    provincia: { id_provincia: 1, nombre: "Lima" },
    departamento: { id_departamento: 1, nombre: "Lima" },
    indicadores_seguridad: [
      { id_indicador: 7, tasa_victimizacion: NumberDecimal("25.40"), percepcion_inseguridad: NumberDecimal("75.80"), periodo_medicion: "2025-II", fuente: "INEI" }
    ]
  },
  {
    _id: 8,
    nombre: "Cerro Colorado",
    zona_urbana: "Arequipa Norte",
    provincia: { id_provincia: 3, nombre: "Arequipa" },
    departamento: { id_departamento: 2, nombre: "Arequipa" },
    indicadores_seguridad: [
      { id_indicador: 8, tasa_victimizacion: NumberDecimal("22.10"), percepcion_inseguridad: NumberDecimal("71.00"), periodo_medicion: "2025-II", fuente: "INEI" }
    ]
  },
  {
    _id: 9,
    nombre: "Victor Larco Herrera",
    zona_urbana: "Trujillo Metropolitano",
    provincia: { id_provincia: 4, nombre: "Trujillo" },
    departamento: { id_departamento: 3, nombre: "La Libertad" },
    indicadores_seguridad: [
      { id_indicador: 9, tasa_victimizacion: NumberDecimal("24.30"), percepcion_inseguridad: NumberDecimal("74.80"), periodo_medicion: "2025-II", fuente: "INEI" }
    ]
  },
  {
    _id: 10,
    nombre: "Castilla",
    zona_urbana: "Piura Este",
    provincia: { id_provincia: 5, nombre: "Piura" },
    departamento: { id_departamento: 4, nombre: "Piura" },
    indicadores_seguridad: [
      { id_indicador: 10, tasa_victimizacion: NumberDecimal("27.60"), percepcion_inseguridad: NumberDecimal("79.20"), periodo_medicion: "2025-II", fuente: "INEI" }
    ]
  }
]);


db.createCollection("empresas_desarrolladoras");
db.empresas_desarrolladoras.insertMany([
  { _id: 1, razon_social: "Besco Vivienda S.A.C.", ruc: "20421589631", telefono_contacto: "987654321", correo_contacto: "ventas@bescovivienda.pe", sitio_web: "https://www.bescovivienda.pe" },
  { _id: 2, razon_social: "Los Portales Vivienda S.A.", ruc: "20301837896", telefono_contacto: "981234567", correo_contacto: "contacto@losportales.pe", sitio_web: "https://www.losportales.com.pe" },
  { _id: 3, razon_social: "Paz Centenario Inmobiliaria S.A.", ruc: "20512349874", telefono_contacto: "994561230", correo_contacto: "info@pazcentenario.pe", sitio_web: "https://www.pazcentenario.com.pe" },
  { _id: 4, razon_social: "Imagina Vivienda Social S.A.C.", ruc: "20601478529", telefono_contacto: "976543218", correo_contacto: "asesoria@imaginavivienda.pe", sitio_web: "https://www.imaginavivienda.pe" },
  { _id: 5, razon_social: "Constructora Valle Verde S.A.C.", ruc: "20609874123", telefono_contacto: "955412369", correo_contacto: "comercial@valleverde.pe", sitio_web: "https://www.valleverde.pe" }
]);

db.createCollection("subsidios");
db.subsidios.insertMany([
  {
    _id: 1,
    nombre_subsidio: "Bono Familiar Habitacional - Techo Propio",
    entidad_otorgante: "Fondo Mivivienda",
    monto_maximo: NumberDecimal("44805.00"),
    ingreso_max: NumberDecimal("3715.00"),
    ahorro_min: NumberDecimal("3900.00"),
    precio_vivienda: NumberDecimal("130500.00"),
    descripcion_requisitos: "Grupo familiar sin vivienda propia ni apoyo habitacional previo.",
    vigente: "Vigente"
  },
  {
    _id: 2,
    nombre_subsidio: "Bono del Buen Pagador (BBP)",
    entidad_otorgante: "Fondo Mivivienda",
    monto_maximo: NumberDecimal("27400.00"),
    ingreso_max: NumberDecimal("8500.00"),
    ahorro_min: NumberDecimal("12000.00"),
    precio_vivienda: NumberDecimal("355100.00"),
    descripcion_requisitos: "Primera vivienda con credito hipotecario Mivivienda y cuota inicial minima.",
    vigente: "Vigente"
  },
  {
    _id: 3,
    nombre_subsidio: "Bono Mivivienda Verde",
    entidad_otorgante: "Fondo Mivivienda",
    monto_maximo: NumberDecimal("31100.00"),
    ingreso_max: NumberDecimal("8500.00"),
    ahorro_min: NumberDecimal("12000.00"),
    precio_vivienda: NumberDecimal("355100.00"),
    descripcion_requisitos: "Proyecto certificado con criterios de sostenibilidad y ahorro hidrico/energetico.",
    vigente: "Vigente"
  },
  {
    _id: 4,
    nombre_subsidio: "Bono Renta Joven",
    entidad_otorgante: "MVCS",
    monto_maximo: NumberDecimal("500.00"),
    ingreso_max: NumberDecimal("3538.00"),
    ahorro_min: NumberDecimal("0.00"),
    precio_vivienda: NumberDecimal("150000.00"),
    descripcion_requisitos: "Programa temporal de apoyo al alquiler para jovenes de 18 a 40 anos.",
    vigente: "Inactivo"
  }
]);


db.createCollection("servicios_esenciales");
db.servicios_esenciales.insertMany([
  { _id: 1, nombre_servicio: "Hospital Nacional Victor Larco Herrera", direccion: "Av. Augusto Perez Aranibar 600", id_distrito: 1, tipo_servicio: { id_tipo_servicio: 1, nombre: "Salud" } },
  { _id: 2, nombre_servicio: "Centro Comercial Plaza San Miguel", direccion: "Av. La Marina 2000", id_distrito: 1, tipo_servicio: { id_tipo_servicio: 3, nombre: "Comercio" } },
  { _id: 3, nombre_servicio: "Hospital Nacional Sergio E. Bernales", direccion: "Av. Tupac Amaru Km 14.5", id_distrito: 2, tipo_servicio: { id_tipo_servicio: 1, nombre: "Salud" } },
  { _id: 4, nombre_servicio: "Mallplaza Comas", direccion: "Av. Los Angeles 602", id_distrito: 2, tipo_servicio: { id_tipo_servicio: 3, nombre: "Comercio" } },
  { _id: 5, nombre_servicio: "Hospital de Emergencias Villa El Salvador", direccion: "Av. 200 Millas s/n", id_distrito: 3, tipo_servicio: { id_tipo_servicio: 1, nombre: "Salud" } },
  { _id: 6, nombre_servicio: "Universidad Nacional Tecnologica Lima Sur", direccion: "Av. Bolivar Sector 3 Grupo 1", id_distrito: 3, tipo_servicio: { id_tipo_servicio: 2, nombre: "Educacion" } },
  { _id: 7, nombre_servicio: "Real Plaza Puruchuco", direccion: "Av. Prolongacion Javier Prado Este 8680", id_distrito: 4, tipo_servicio: { id_tipo_servicio: 3, nombre: "Comercio" } },
  { _id: 8, nombre_servicio: "Comisaria Santa Elizabeth", direccion: "Av. Canto Grande Paradero 10", id_distrito: 5, tipo_servicio: { id_tipo_servicio: 4, nombre: "Seguridad" } },
  { _id: 9, nombre_servicio: "Parque Zonal Manco Capac", direccion: "Av. Tupac Amaru Km 18", id_distrito: 6, tipo_servicio: { id_tipo_servicio: 5, nombre: "Recreacion" } },
  { _id: 10, nombre_servicio: "Centro de Salud Zamacola", direccion: "Av. Aviacion Km 7", id_distrito: 8, tipo_servicio: { id_tipo_servicio: 1, nombre: "Salud" } },
  { _id: 11, nombre_servicio: "Plaza Lima Sur", direccion: "Av. Prolongacion Paseo de la Republica s/n", id_distrito: 7, tipo_servicio: { id_tipo_servicio: 3, nombre: "Comercio" } },
  { _id: 12, nombre_servicio: "Universidad Nacional de Piura", direccion: "Urb. Miraflores s/n", id_distrito: 10, tipo_servicio: { id_tipo_servicio: 2, nombre: "Educacion" } }
]);


db.createCollection("proyectos_habitacionales");
db.proyectos_habitacionales.insertMany([
  {
    _id: 1,
    nombre_proyecto: "Condominio Los Parques de Comas",
    precio_base: NumberDecimal("189000.00"),
    gasto_mantenimiento: NumberDecimal("165.00"),
    metraje: NumberDecimal("62.50"),
    tipo_vivienda: "Multifamiliar",
    estado_comercial: "En venta",
    fecha_publicacion: new Date("2026-01-15T00:00:00Z"),
    ubicacion: { id_distrito: 2, distrito: "Comas", provincia: "Lima", departamento: "Lima", zona_urbana: "Lima Norte", direccion: "Av. Universitaria Norte 6540", latitud: NumberDecimal("-11.936210"), longitud: NumberDecimal("-77.058420") },
    empresa: { id_empresa: 1, razon_social: "Besco Vivienda S.A.C." },
    seguridad: { id_indicador: 2, tasa_victimizacion: NumberDecimal("31.20"), percepcion_inseguridad: NumberDecimal("84.10"), periodo_medicion: "2025-II", fuente: "INEI" },
    servicios_cercanos: [
      { id_servicio: 4, nombre_servicio: "Mallplaza Comas", tipo_servicio: "Comercio", distancia_km: NumberDecimal("0.75") },
      { id_servicio: 3, nombre_servicio: "Hospital Nacional Sergio E. Bernales", tipo_servicio: "Salud", distancia_km: NumberDecimal("1.85") }
    ],
    opciones_movilidad: [
      { id_movilidad: 2, medio_transporte: "Bus", destino_referencia: "Plaza Norte", tiempo_estimado: 22, costo_estimado: NumberDecimal("2.00"), distancia_km: NumberDecimal("7.80") },
      { id_movilidad: 1, medio_transporte: "Metropolitano", destino_referencia: "Estacion Central - Centro de Lima", tiempo_estimado: 48, costo_estimado: NumberDecimal("3.50"), distancia_km: NumberDecimal("16.40") }
    ],
    subsidios_aplicables: [
      { id_subsidio: 2, nombre_subsidio: "Bono del Buen Pagador (BBP)", monto_maximo: NumberDecimal("27400.00"), vigente: "Vigente" },
      { id_subsidio: 3, nombre_subsidio: "Bono Mivivienda Verde", monto_maximo: NumberDecimal("31100.00"), vigente: "Vigente" }
    ],
    popularidad: { total_favoritos: 3, total_comparaciones: 3, total_leads: 4 }
  },
  {
    _id: 2,
    nombre_proyecto: "Residencial Praderas de Carabayllo",
    precio_base: NumberDecimal("124500.00"),
    gasto_mantenimiento: NumberDecimal("85.00"),
    metraje: NumberDecimal("54.00"),
    tipo_vivienda: "Unifamiliar",
    estado_comercial: "En venta",
    fecha_publicacion: new Date("2026-01-22T00:00:00Z"),
    ubicacion: { id_distrito: 6, distrito: "Carabayllo", provincia: "Lima", departamento: "Lima", zona_urbana: "Lima Norte", direccion: "Av. Manuel Prado Km 19.5", latitud: NumberDecimal("-11.884150"), longitud: NumberDecimal("-77.032910") },
    empresa: { id_empresa: 2, razon_social: "Los Portales Vivienda S.A." },
    seguridad: { id_indicador: 6, tasa_victimizacion: NumberDecimal("26.90"), percepcion_inseguridad: NumberDecimal("77.30"), periodo_medicion: "2025-II", fuente: "INEI" },
    servicios_cercanos: [
      { id_servicio: 9, nombre_servicio: "Parque Zonal Manco Capac", tipo_servicio: "Recreacion", distancia_km: NumberDecimal("1.40") },
      { id_servicio: 3, nombre_servicio: "Hospital Nacional Sergio E. Bernales", tipo_servicio: "Salud", distancia_km: NumberDecimal("3.20") }
    ],
    opciones_movilidad: [
      { id_movilidad: 4, medio_transporte: "Mototaxi", destino_referencia: "Paradero Alimentador Carabayllo", tiempo_estimado: 10, costo_estimado: NumberDecimal("2.50"), distancia_km: NumberDecimal("2.10") },
      { id_movilidad: 3, medio_transporte: "Metropolitano", destino_referencia: "Estacion Naranjal", tiempo_estimado: 35, costo_estimado: NumberDecimal("3.50"), distancia_km: NumberDecimal("11.20") }
    ],
    subsidios_aplicables: [
      { id_subsidio: 1, nombre_subsidio: "Bono Familiar Habitacional - Techo Propio", monto_maximo: NumberDecimal("44805.00"), vigente: "Vigente" },
      { id_subsidio: 2, nombre_subsidio: "Bono del Buen Pagador (BBP)", monto_maximo: NumberDecimal("27400.00"), vigente: "Vigente" }
    ],
    popularidad: { total_favoritos: 2, total_comparaciones: 3, total_leads: 2 }
  },
  {
    _id: 3,
    nombre_proyecto: "Edificio Brisas de San Miguel",
    precio_base: NumberDecimal("325000.00"),
    gasto_mantenimiento: NumberDecimal("260.00"),
    metraje: NumberDecimal("68.40"),
    tipo_vivienda: "Multifamiliar",
    estado_comercial: "En venta",
    fecha_publicacion: new Date("2026-02-05T00:00:00Z"),
    ubicacion: { id_distrito: 1, distrito: "San Miguel", provincia: "Lima", departamento: "Lima", zona_urbana: "Lima Moderna", direccion: "Av. La Paz 1450", latitud: NumberDecimal("-12.077642"), longitud: NumberDecimal("-77.089315") },
    empresa: { id_empresa: 3, razon_social: "Paz Centenario Inmobiliaria S.A." },
    seguridad: { id_indicador: 1, tasa_victimizacion: NumberDecimal("18.40"), percepcion_inseguridad: NumberDecimal("62.50"), periodo_medicion: "2025-II", fuente: "INEI" },
    servicios_cercanos: [
      { id_servicio: 2, nombre_servicio: "Centro Comercial Plaza San Miguel", tipo_servicio: "Comercio", distancia_km: NumberDecimal("0.65") },
      { id_servicio: 1, nombre_servicio: "Hospital Nacional Victor Larco Herrera", tipo_servicio: "Salud", distancia_km: NumberDecimal("0.90") }
    ],
    opciones_movilidad: [
      { id_movilidad: 6, medio_transporte: "Auto", destino_referencia: "Miraflores Parque Kennedy", tiempo_estimado: 25, costo_estimado: NumberDecimal("14.00"), distancia_km: NumberDecimal("9.20") },
      { id_movilidad: 5, medio_transporte: "Corredor", destino_referencia: "San Isidro Financiero", tiempo_estimado: 28, costo_estimado: NumberDecimal("2.40"), distancia_km: NumberDecimal("8.50") }
    ],
    subsidios_aplicables: [
      { id_subsidio: 2, nombre_subsidio: "Bono del Buen Pagador (BBP)", monto_maximo: NumberDecimal("27400.00"), vigente: "Vigente" },
      { id_subsidio: 3, nombre_subsidio: "Bono Mivivienda Verde", monto_maximo: NumberDecimal("31100.00"), vigente: "Vigente" }
    ],
    popularidad: { total_favoritos: 1, total_comparaciones: 1, total_leads: 1 }
  },
  {
    _id: 4,
    nombre_proyecto: "Villa Sol del Sur",
    precio_base: NumberDecimal("158000.00"),
    gasto_mantenimiento: NumberDecimal("140.00"),
    metraje: NumberDecimal("58.00"),
    tipo_vivienda: "Multifamiliar",
    estado_comercial: "Preventa",
    fecha_publicacion: new Date("2026-02-18T00:00:00Z"),
    ubicacion: { id_distrito: 3, distrito: "Villa El Salvador", provincia: "Lima", departamento: "Lima", zona_urbana: "Lima Sur", direccion: "Av. El Sol Sector 6 Grupo 4", latitud: NumberDecimal("-12.213480"), longitud: NumberDecimal("-76.938720") },
    empresa: { id_empresa: 4, razon_social: "Imagina Vivienda Social S.A.C." },
    seguridad: { id_indicador: 3, tasa_victimizacion: NumberDecimal("29.80"), percepcion_inseguridad: NumberDecimal("81.40"), periodo_medicion: "2025-II", fuente: "INEI" },
    servicios_cercanos: [
      { id_servicio: 5, nombre_servicio: "Hospital de Emergencias Villa El Salvador", tipo_servicio: "Salud", distancia_km: NumberDecimal("1.10") },
      { id_servicio: 6, nombre_servicio: "Universidad Nacional Tecnologica Lima Sur", tipo_servicio: "Educacion", distancia_km: NumberDecimal("1.60") }
    ],
    opciones_movilidad: [
      { id_movilidad: 8, medio_transporte: "Bus", destino_referencia: "Puente Atocongo", tiempo_estimado: 26, costo_estimado: NumberDecimal("2.00"), distancia_km: NumberDecimal("9.40") },
      { id_movilidad: 7, medio_transporte: "Metro", destino_referencia: "Estacion La Cultura - San Borja", tiempo_estimado: 34, costo_estimado: NumberDecimal("1.50"), distancia_km: NumberDecimal("18.60") }
    ],
    subsidios_aplicables: [
      { id_subsidio: 2, nombre_subsidio: "Bono del Buen Pagador (BBP)", monto_maximo: NumberDecimal("27400.00"), vigente: "Vigente" }
    ],
    popularidad: { total_favoritos: 1, total_comparaciones: 3, total_leads: 1 }
  },
  {
    _id: 5,
    nombre_proyecto: "Alameda de Puruchuco",
    precio_base: NumberDecimal("238000.00"),
    gasto_mantenimiento: NumberDecimal("190.00"),
    metraje: NumberDecimal("65.20"),
    tipo_vivienda: "Multifamiliar",
    estado_comercial: "En venta",
    fecha_publicacion: new Date("2026-03-01T00:00:00Z"),
    ubicacion: { id_distrito: 4, distrito: "Ate", provincia: "Lima", departamento: "Lima", zona_urbana: "Lima Este", direccion: "Av. Nicolas Ayllon 8240", latitud: NumberDecimal("-12.043910"), longitud: NumberDecimal("-76.932450") },
    empresa: { id_empresa: 1, razon_social: "Besco Vivienda S.A.C." },
    seguridad: { id_indicador: 4, tasa_victimizacion: NumberDecimal("30.50"), percepcion_inseguridad: NumberDecimal("82.90"), periodo_medicion: "2025-II", fuente: "INEI" },
    servicios_cercanos: [
      { id_servicio: 7, nombre_servicio: "Real Plaza Puruchuco", tipo_servicio: "Comercio", distancia_km: NumberDecimal("0.80") },
      { id_servicio: 8, nombre_servicio: "Comisaria Santa Elizabeth", tipo_servicio: "Seguridad", distancia_km: NumberDecimal("4.10") }
    ],
    opciones_movilidad: [
      { id_movilidad: 9, medio_transporte: "Corredor", destino_referencia: "Ovalo Santa Anita", tiempo_estimado: 18, costo_estimado: NumberDecimal("2.40"), distancia_km: NumberDecimal("5.60") },
      { id_movilidad: 10, medio_transporte: "Bus", destino_referencia: "Javier Prado - La Molina", tiempo_estimado: 24, costo_estimado: NumberDecimal("2.50"), distancia_km: NumberDecimal("7.10") }
    ],
    subsidios_aplicables: [
      { id_subsidio: 2, nombre_subsidio: "Bono del Buen Pagador (BBP)", monto_maximo: NumberDecimal("27400.00"), vigente: "Vigente" },
      { id_subsidio: 3, nombre_subsidio: "Bono Mivivienda Verde", monto_maximo: NumberDecimal("31100.00"), vigente: "Vigente" }
    ],
    popularidad: { total_favoritos: 3, total_comparaciones: 3, total_leads: 3 }
  },
  {
    _id: 6,
    nombre_proyecto: "Torres del Bosque SJL",
    precio_base: NumberDecimal("172000.00"),
    gasto_mantenimiento: NumberDecimal("150.00"),
    metraje: NumberDecimal("60.00"),
    tipo_vivienda: "Multifamiliar",
    estado_comercial: "Preventa",
    fecha_publicacion: new Date("2026-03-10T00:00:00Z"),
    ubicacion: { id_distrito: 5, distrito: "San Juan de Lurigancho", provincia: "Lima", departamento: "Lima", zona_urbana: "Lima Este", direccion: "Av. Wiesse Paradero 12", latitud: NumberDecimal("-11.976540"), longitud: NumberDecimal("-77.001230") },
    empresa: { id_empresa: 5, razon_social: "Constructora Valle Verde S.A.C." },
    seguridad: { id_indicador: 5, tasa_victimizacion: NumberDecimal("34.70"), percepcion_inseguridad: NumberDecimal("88.60"), periodo_medicion: "2025-II", fuente: "INEI" },
    servicios_cercanos: [
      { id_servicio: 8, nombre_servicio: "Comisaria Santa Elizabeth", tipo_servicio: "Seguridad", distancia_km: NumberDecimal("0.55") }
    ],
    opciones_movilidad: [
      { id_movilidad: 11, medio_transporte: "Metro", destino_referencia: "Estacion Grau - Centro de Lima", tiempo_estimado: 24, costo_estimado: NumberDecimal("1.50"), distancia_km: NumberDecimal("12.10") }
    ],
    subsidios_aplicables: [
      { id_subsidio: 2, nombre_subsidio: "Bono del Buen Pagador (BBP)", monto_maximo: NumberDecimal("27400.00"), vigente: "Vigente" }
    ],
    popularidad: { total_favoritos: 0, total_comparaciones: 1, total_leads: 1 }
  },
  {
    _id: 7,
    nombre_proyecto: "Altos de Cerro Colorado",
    precio_base: NumberDecimal("132000.00"),
    gasto_mantenimiento: NumberDecimal("90.00"),
    metraje: NumberDecimal("56.80"),
    tipo_vivienda: "Unifamiliar",
    estado_comercial: "En venta",
    fecha_publicacion: new Date("2026-03-20T00:00:00Z"),
    ubicacion: { id_distrito: 8, distrito: "Cerro Colorado", provincia: "Arequipa", departamento: "Arequipa", zona_urbana: "Arequipa Norte", direccion: "Via de Evitamiento Km 6", latitud: NumberDecimal("-16.372810"), longitud: NumberDecimal("-71.566420") },
    empresa: { id_empresa: 2, razon_social: "Los Portales Vivienda S.A." },
    seguridad: { id_indicador: 8, tasa_victimizacion: NumberDecimal("22.10"), percepcion_inseguridad: NumberDecimal("71.00"), periodo_medicion: "2025-II", fuente: "INEI" },
    servicios_cercanos: [
      { id_servicio: 10, nombre_servicio: "Centro de Salud Zamacola", tipo_servicio: "Salud", distancia_km: NumberDecimal("1.25") }
    ],
    opciones_movilidad: [
      { id_movilidad: 12, medio_transporte: "Bus", destino_referencia: "Plaza de Armas de Arequipa", tiempo_estimado: 30, costo_estimado: NumberDecimal("1.50"), distancia_km: NumberDecimal("8.90") }
    ],
    subsidios_aplicables: [
      { id_subsidio: 1, nombre_subsidio: "Bono Familiar Habitacional - Techo Propio", monto_maximo: NumberDecimal("44805.00"), vigente: "Vigente" },
      { id_subsidio: 2, nombre_subsidio: "Bono del Buen Pagador (BBP)", monto_maximo: NumberDecimal("27400.00"), vigente: "Vigente" }
    ],
    popularidad: { total_favoritos: 1, total_comparaciones: 0, total_leads: 1 }
  },
  {
    _id: 8,
    nombre_proyecto: "Mirador de Vista Alegre",
    precio_base: NumberDecimal("265000.00"),
    gasto_mantenimiento: NumberDecimal("210.00"),
    metraje: NumberDecimal("70.00"),
    tipo_vivienda: "Multifamiliar",
    estado_comercial: "Vendido",
    fecha_publicacion: new Date("2025-11-12T00:00:00Z"),
    ubicacion: { id_distrito: 9, distrito: "Victor Larco Herrera", provincia: "Trujillo", departamento: "La Libertad", zona_urbana: "Trujillo Metropolitano", direccion: "Av. Larco 1120", latitud: NumberDecimal("-8.133450"), longitud: NumberDecimal("-79.042180") },
    empresa: { id_empresa: 3, razon_social: "Paz Centenario Inmobiliaria S.A." },
    seguridad: { id_indicador: 9, tasa_victimizacion: NumberDecimal("24.30"), percepcion_inseguridad: NumberDecimal("74.80"), periodo_medicion: "2025-II", fuente: "INEI" },
    servicios_cercanos: [],
    opciones_movilidad: [
      { id_movilidad: 13, medio_transporte: "Bus", destino_referencia: "Centro Historico de Trujillo", tiempo_estimado: 15, costo_estimado: NumberDecimal("1.80"), distancia_km: NumberDecimal("4.30") }
    ],
    subsidios_aplicables: [],
    popularidad: { total_favoritos: 0, total_comparaciones: 0, total_leads: 0 }
  },
  {
    _id: 9,
    nombre_proyecto: "Jardines de Chorrillos",
    precio_base: NumberDecimal("215000.00"),
    gasto_mantenimiento: NumberDecimal("180.00"),
    metraje: NumberDecimal("64.00"),
    tipo_vivienda: "Multifamiliar",
    estado_comercial: "En venta",
    fecha_publicacion: new Date("2026-04-02T00:00:00Z"),
    ubicacion: { id_distrito: 7, distrito: "Chorrillos", provincia: "Lima", departamento: "Lima", zona_urbana: "Lima Sur", direccion: "Av. Guardia Civil Sur 980", latitud: NumberDecimal("-12.189420"), longitud: NumberDecimal("-77.008650") },
    empresa: { id_empresa: 4, razon_social: "Imagina Vivienda Social S.A.C." },
    seguridad: { id_indicador: 7, tasa_victimizacion: NumberDecimal("25.40"), percepcion_inseguridad: NumberDecimal("75.80"), periodo_medicion: "2025-II", fuente: "INEI" },
    servicios_cercanos: [
      { id_servicio: 11, nombre_servicio: "Plaza Lima Sur", tipo_servicio: "Comercio", distancia_km: NumberDecimal("0.95") },
      { id_servicio: 5, nombre_servicio: "Hospital de Emergencias Villa El Salvador", tipo_servicio: "Salud", distancia_km: NumberDecimal("3.40") }
    ],
    opciones_movilidad: [
      { id_movilidad: 14, medio_transporte: "Metropolitano", destino_referencia: "Estacion Matellini", tiempo_estimado: 12, costo_estimado: NumberDecimal("3.20"), distancia_km: NumberDecimal("3.60") }
    ],
    subsidios_aplicables: [
      { id_subsidio: 2, nombre_subsidio: "Bono del Buen Pagador (BBP)", monto_maximo: NumberDecimal("27400.00"), vigente: "Vigente" },
      { id_subsidio: 3, nombre_subsidio: "Bono Mivivienda Verde", monto_maximo: NumberDecimal("31100.00"), vigente: "Vigente" }
    ],
    popularidad: { total_favoritos: 2, total_comparaciones: 2, total_leads: 2 }
  },
  {
    _id: 10,
    nombre_proyecto: "Las Palmas de Castilla",
    precio_base: NumberDecimal("118500.00"),
    gasto_mantenimiento: NumberDecimal("75.00"),
    metraje: NumberDecimal("52.00"),
    tipo_vivienda: "Unifamiliar",
    estado_comercial: "Preventa",
    fecha_publicacion: new Date("2026-04-14T00:00:00Z"),
    ubicacion: { id_distrito: 10, distrito: "Castilla", provincia: "Piura", departamento: "Piura", zona_urbana: "Piura Este", direccion: "Av. Progreso 1420", latitud: NumberDecimal("-5.197840"), longitud: NumberDecimal("-80.619320") },
    empresa: { id_empresa: 1, razon_social: "Besco Vivienda S.A.C." },
    seguridad: { id_indicador: 10, tasa_victimizacion: NumberDecimal("27.60"), percepcion_inseguridad: NumberDecimal("79.20"), periodo_medicion: "2025-II", fuente: "INEI" },
    servicios_cercanos: [
      { id_servicio: 12, nombre_servicio: "Universidad Nacional de Piura", tipo_servicio: "Educacion", distancia_km: NumberDecimal("1.50") }
    ],
    opciones_movilidad: [
      { id_movilidad: 15, medio_transporte: "Bus", destino_referencia: "Centro de Piura", tiempo_estimado: 16, costo_estimado: NumberDecimal("1.50"), distancia_km: NumberDecimal("4.80") }
    ],
    subsidios_aplicables: [
      { id_subsidio: 1, nombre_subsidio: "Bono Familiar Habitacional - Techo Propio", monto_maximo: NumberDecimal("44805.00"), vigente: "Vigente" }
    ],
    popularidad: { total_favoritos: 1, total_comparaciones: 1, total_leads: 1 }
  }
]);


db.createCollection("usuarios");
db.usuarios.insertMany([
  {
    _id: 1,
    nombre: "Carlos Alberto",
    apellido: "Mendoza Quispe",
    contrasena_hash: "hash_sha256_u001",
    telefono: "987112233",
    fecha_nacimiento: new Date("1994-05-14T00:00:00Z"),
    sector_socioeconomico: "C",
    fecha_registro: new Date("2026-01-10T00:00:00Z"),
    perfil_financiero: {
      id_perfil: 1,
      ingreso_mensual: NumberDecimal("4200.00"),
      ahorro_disponible: NumberDecimal("18500.00"),
      capacidad_endeudamiento: NumberDecimal("195000.00"),
      fecha_actualizacion: new Date("2026-01-12T00:00:00Z"),
      evaluaciones_subsidios: [
        { id_subsidio: 1, nombre_subsidio: "Bono Familiar Habitacional - Techo Propio", es_elegible: "No elegible", fecha_evaluacion: new Date("2026-01-13T00:00:00Z") },
        { id_subsidio: 2, nombre_subsidio: "Bono del Buen Pagador (BBP)", es_elegible: "Elegible", fecha_evaluacion: new Date("2026-01-13T00:00:00Z") },
        { id_subsidio: 3, nombre_subsidio: "Bono Mivivienda Verde", es_elegible: "Elegible", fecha_evaluacion: new Date("2026-01-13T00:00:00Z") }
      ]
    },
    favoritos: [
      { id_proyecto: 1, nombre_proyecto: "Condominio Los Parques de Comas", fecha_guardado: new Date("2026-02-10T10:30:00Z") },
      { id_proyecto: 5, nombre_proyecto: "Alameda de Puruchuco", fecha_guardado: new Date("2026-02-12T14:10:00Z") }
    ]
  },
  {
    _id: 2,
    nombre: "Lucia Fernanda",
    apellido: "Rojas Paredes",
    contrasena_hash: "hash_sha256_u002",
    telefono: "984223344",
    fecha_nacimiento: new Date("1997-08-23T00:00:00Z"),
    sector_socioeconomico: "C",
    fecha_registro: new Date("2026-01-18T00:00:00Z"),
    perfil_financiero: {
      id_perfil: 2,
      ingreso_mensual: NumberDecimal("3400.00"),
      ahorro_disponible: NumberDecimal("9500.00"),
      capacidad_endeudamiento: NumberDecimal("145000.00"),
      fecha_actualizacion: new Date("2026-01-20T00:00:00Z"),
      evaluaciones_subsidios: [
        { id_subsidio: 1, nombre_subsidio: "Bono Familiar Habitacional - Techo Propio", es_elegible: "Elegible", fecha_evaluacion: new Date("2026-01-21T00:00:00Z") },
        { id_subsidio: 2, nombre_subsidio: "Bono del Buen Pagador (BBP)", es_elegible: "No elegible", fecha_evaluacion: new Date("2026-01-21T00:00:00Z") }
      ]
    },
    favoritos: [
      { id_proyecto: 2, nombre_proyecto: "Residencial Praderas de Carabayllo", fecha_guardado: new Date("2026-02-16T19:00:00Z") }
    ]
  },
  {
    _id: 3,
    nombre: "Miguel Angel",
    apellido: "Huaman Flores",
    contrasena_hash: "hash_sha256_u003",
    telefono: "972334455",
    fecha_nacimiento: new Date("1991-11-02T00:00:00Z"),
    sector_socioeconomico: "D",
    fecha_registro: new Date("2026-02-01T00:00:00Z"),
    perfil_financiero: {
      id_perfil: 3,
      ingreso_mensual: NumberDecimal("2800.00"),
      ahorro_disponible: NumberDecimal("5200.00"),
      capacidad_endeudamiento: NumberDecimal("115000.00"),
      fecha_actualizacion: new Date("2026-02-03T00:00:00Z"),
      evaluaciones_subsidios: [
        { id_subsidio: 1, nombre_subsidio: "Bono Familiar Habitacional - Techo Propio", es_elegible: "Elegible", fecha_evaluacion: new Date("2026-02-04T00:00:00Z") }
      ]
    },
    favoritos: [
      { id_proyecto: 4, nombre_proyecto: "Villa Sol del Sur", fecha_guardado: new Date("2026-02-22T09:30:00Z") }
    ]
  },
  {
    _id: 4,
    nombre: "Valeria Sofia",
    apellido: "Chavez Torres",
    contrasena_hash: "hash_sha256_u004",
    telefono: "991445566",
    fecha_nacimiento: new Date("1995-03-29T00:00:00Z"),
    sector_socioeconomico: "B",
    fecha_registro: new Date("2026-02-12T00:00:00Z"),
    perfil_financiero: {
      id_perfil: 4,
      ingreso_mensual: NumberDecimal("7200.00"),
      ahorro_disponible: NumberDecimal("48000.00"),
      capacidad_endeudamiento: NumberDecimal("340000.00"),
      fecha_actualizacion: new Date("2026-02-14T00:00:00Z"),
      evaluaciones_subsidios: [
        { id_subsidio: 2, nombre_subsidio: "Bono del Buen Pagador (BBP)", es_elegible: "Elegible", fecha_evaluacion: new Date("2026-02-15T00:00:00Z") },
        { id_subsidio: 3, nombre_subsidio: "Bono Mivivienda Verde", es_elegible: "Elegible", fecha_evaluacion: new Date("2026-02-15T00:00:00Z") }
      ]
    },
    favoritos: [
      { id_proyecto: 3, nombre_proyecto: "Edificio Brisas de San Miguel", fecha_guardado: new Date("2026-03-02T15:45:00Z") },
      { id_proyecto: 5, nombre_proyecto: "Alameda de Puruchuco", fecha_guardado: new Date("2026-03-03T11:20:00Z") }
    ]
  },
  {
    _id: 5,
    nombre: "Jorge Luis",
    apellido: "Salazar Vargas",
    contrasena_hash: "hash_sha256_u005",
    telefono: "965556677",
    fecha_nacimiento: new Date("1989-07-19T00:00:00Z"),
    sector_socioeconomico: "C",
    fecha_registro: new Date("2026-02-25T00:00:00Z"),
    perfil_financiero: {
      id_perfil: 5,
      ingreso_mensual: NumberDecimal("5100.00"),
      ahorro_disponible: NumberDecimal("26000.00"),
      capacidad_endeudamiento: NumberDecimal("245000.00"),
      fecha_actualizacion: new Date("2026-02-27T00:00:00Z"),
      evaluaciones_subsidios: [
        { id_subsidio: 2, nombre_subsidio: "Bono del Buen Pagador (BBP)", es_elegible: "Elegible", fecha_evaluacion: new Date("2026-02-28T00:00:00Z") },
        { id_subsidio: 3, nombre_subsidio: "Bono Mivivienda Verde", es_elegible: "Elegible", fecha_evaluacion: new Date("2026-02-28T00:00:00Z") }
      ]
    },
    favoritos: [
      { id_proyecto: 5, nombre_proyecto: "Alameda de Puruchuco", fecha_guardado: new Date("2026-03-11T20:30:00Z") }
    ]
  },
  {
    _id: 6,
    nombre: "Andrea Paola",
    apellido: "Castillo Diaz",
    contrasena_hash: "hash_sha256_u006",
    telefono: "958667788",
    fecha_nacimiento: new Date("1998-12-08T00:00:00Z"),
    sector_socioeconomico: "D",
    fecha_registro: new Date("2026-03-05T00:00:00Z"),
    perfil_financiero: {
      id_perfil: 6,
      ingreso_mensual: NumberDecimal("3100.00"),
      ahorro_disponible: NumberDecimal("6800.00"),
      capacidad_endeudamiento: NumberDecimal("130000.00"),
      fecha_actualizacion: new Date("2026-03-07T00:00:00Z"),
      evaluaciones_subsidios: [
        { id_subsidio: 1, nombre_subsidio: "Bono Familiar Habitacional - Techo Propio", es_elegible: "Elegible", fecha_evaluacion: new Date("2026-03-08T00:00:00Z") }
      ]
    },
    favoritos: [
      { id_proyecto: 7, nombre_proyecto: "Altos de Cerro Colorado", fecha_guardado: new Date("2026-03-15T16:05:00Z") }
    ]
  },
  {
    _id: 7,
    nombre: "Diego Alonso",
    apellido: "Paredes Morales",
    contrasena_hash: "hash_sha256_u007",
    telefono: "947778899",
    fecha_nacimiento: new Date("1993-09-17T00:00:00Z"),
    sector_socioeconomico: "C",
    fecha_registro: new Date("2026-03-14T00:00:00Z"),
    perfil_financiero: {
      id_perfil: 7,
      ingreso_mensual: NumberDecimal("4600.00"),
      ahorro_disponible: NumberDecimal("21000.00"),
      capacidad_endeudamiento: NumberDecimal("215000.00"),
      fecha_actualizacion: new Date("2026-03-16T00:00:00Z"),
      evaluaciones_subsidios: [
        { id_subsidio: 2, nombre_subsidio: "Bono del Buen Pagador (BBP)", es_elegible: "Elegible", fecha_evaluacion: new Date("2026-03-17T00:00:00Z") }
      ]
    },
    favoritos: [
      { id_proyecto: 1, nombre_proyecto: "Condominio Los Parques de Comas", fecha_guardado: new Date("2026-03-25T12:10:00Z") },
      { id_proyecto: 9, nombre_proyecto: "Jardines de Chorrillos", fecha_guardado: new Date("2026-03-26T10:00:00Z") }
    ]
  },
  {
    _id: 8,
    nombre: "Fiorella",
    apellido: "Gomez Aguilar",
    contrasena_hash: "hash_sha256_u008",
    telefono: "936889900",
    fecha_nacimiento: new Date("1999-04-04T00:00:00Z"),
    sector_socioeconomico: "D",
    fecha_registro: new Date("2026-03-28T00:00:00Z"),
    perfil_financiero: {
      id_perfil: 8,
      ingreso_mensual: NumberDecimal("2950.00"),
      ahorro_disponible: NumberDecimal("4900.00"),
      capacidad_endeudamiento: NumberDecimal("120000.00"),
      fecha_actualizacion: new Date("2026-03-30T00:00:00Z"),
      evaluaciones_subsidios: [
        { id_subsidio: 1, nombre_subsidio: "Bono Familiar Habitacional - Techo Propio", es_elegible: "Elegible", fecha_evaluacion: new Date("2026-03-31T00:00:00Z") }
      ]
    },
    favoritos: [
      { id_proyecto: 2, nombre_proyecto: "Residencial Praderas de Carabayllo", fecha_guardado: new Date("2026-04-06T17:40:00Z") },
      { id_proyecto: 10, nombre_proyecto: "Las Palmas de Castilla", fecha_guardado: new Date("2026-04-07T09:15:00Z") }
    ]
  },
  {
    _id: 9,
    nombre: "Renato Fabian",
    apellido: "Vega Morales",
    contrasena_hash: "hash_sha256_u009",
    telefono: "925990011",
    fecha_nacimiento: new Date("1996-06-11T00:00:00Z"),
    sector_socioeconomico: "C",
    fecha_registro: new Date("2026-04-10T00:00:00Z"),
    perfil_financiero: {
      id_perfil: 9,
      ingreso_mensual: NumberDecimal("5400.00"),
      ahorro_disponible: NumberDecimal("29000.00"),
      capacidad_endeudamiento: NumberDecimal("260000.00"),
      fecha_actualizacion: new Date("2026-04-12T00:00:00Z"),
      evaluaciones_subsidios: [
        { id_subsidio: 2, nombre_subsidio: "Bono del Buen Pagador (BBP)", es_elegible: "Elegible", fecha_evaluacion: new Date("2026-04-13T00:00:00Z") },
        { id_subsidio: 3, nombre_subsidio: "Bono Mivivienda Verde", es_elegible: "Elegible", fecha_evaluacion: new Date("2026-04-13T00:00:00Z") }
      ]
    },
    favoritos: [
      { id_proyecto: 9, nombre_proyecto: "Jardines de Chorrillos", fecha_guardado: new Date("2026-04-18T19:30:00Z") },
      { id_proyecto: 1, nombre_proyecto: "Condominio Los Parques de Comas", fecha_guardado: new Date("2026-04-19T11:05:00Z") }
    ]
  },
  {
    _id: 10,
    nombre: "Camila Alejandra",
    apellido: "Torres Ruiz",
    contrasena_hash: "hash_sha256_u010",
    telefono: "914001122",
    fecha_nacimiento: new Date("2000-01-25T00:00:00Z"),
    sector_socioeconomico: "D",
    fecha_registro: new Date("2026-04-22T00:00:00Z"),
    perfil_financiero: null,
    favoritos: []
  }
]);


db.createCollection("comparaciones_viabilidad");
db.comparaciones_viabilidad.insertMany([
  {
    _id: 1,
    id_usuario: 1,
    fecha_comparacion: new Date("2026-02-10T10:15:00Z"),
    resultado_resumen: "Los Parques de Comas presenta mejor equilibrio entre cuota mensual y servicios.",
    proyectos_comparados: [
      { id_proyecto: 1, nombre_proyecto: "Condominio Los Parques de Comas", costo_mensual: NumberDecimal("1490.00"), puntaje_viabilidad: NumberDecimal("86.50") },
      { id_proyecto: 4, nombre_proyecto: "Villa Sol del Sur", costo_mensual: NumberDecimal("1280.00"), puntaje_viabilidad: NumberDecimal("81.20") },
      { id_proyecto: 6, nombre_proyecto: "Torres del Bosque SJL", costo_mensual: NumberDecimal("1390.00"), puntaje_viabilidad: NumberDecimal("76.80") }
    ]
  },
  {
    _id: 2,
    id_usuario: 2,
    fecha_comparacion: new Date("2026-02-16T18:40:00Z"),
    resultado_resumen: "Praderas de Carabayllo resulta mas viable aplicando Techo Propio.",
    proyectos_comparados: [
      { id_proyecto: 2, nombre_proyecto: "Residencial Praderas de Carabayllo", costo_mensual: NumberDecimal("980.00"), puntaje_viabilidad: NumberDecimal("89.40") },
      { id_proyecto: 4, nombre_proyecto: "Villa Sol del Sur", costo_mensual: NumberDecimal("1260.00"), puntaje_viabilidad: NumberDecimal("78.00") }
    ]
  },
  {
    _id: 3,
    id_usuario: 3,
    fecha_comparacion: new Date("2026-02-22T09:05:00Z"),
    resultado_resumen: "Villa Sol del Sur ofrece mejor conectividad via Metro Linea 1.",
    proyectos_comparados: [
      { id_proyecto: 2, nombre_proyecto: "Residencial Praderas de Carabayllo", costo_mensual: NumberDecimal("995.00"), puntaje_viabilidad: NumberDecimal("82.10") },
      { id_proyecto: 4, nombre_proyecto: "Villa Sol del Sur", costo_mensual: NumberDecimal("1240.00"), puntaje_viabilidad: NumberDecimal("84.75") }
    ]
  },
  {
    _id: 4,
    id_usuario: 4,
    fecha_comparacion: new Date("2026-03-02T15:20:00Z"),
    resultado_resumen: "Brisas de San Miguel lidera en seguridad urbana y menor tiempo de traslado.",
    proyectos_comparados: [
      { id_proyecto: 3, nombre_proyecto: "Edificio Brisas de San Miguel", costo_mensual: NumberDecimal("2450.00"), puntaje_viabilidad: NumberDecimal("92.30") },
      { id_proyecto: 5, nombre_proyecto: "Alameda de Puruchuco", costo_mensual: NumberDecimal("1890.00"), puntaje_viabilidad: NumberDecimal("85.10") }
    ]
  },
  {
    _id: 5,
    id_usuario: 5,
    fecha_comparacion: new Date("2026-03-11T20:10:00Z"),
    resultado_resumen: "Alameda de Puruchuco destaca por cercania comercial y Bono Mivivienda Verde.",
    proyectos_comparados: [
      { id_proyecto: 1, nombre_proyecto: "Condominio Los Parques de Comas", costo_mensual: NumberDecimal("1520.00"), puntaje_viabilidad: NumberDecimal("83.00") },
      { id_proyecto: 5, nombre_proyecto: "Alameda de Puruchuco", costo_mensual: NumberDecimal("1840.00"), puntaje_viabilidad: NumberDecimal("88.60") }
    ]
  },
  {
    _id: 6,
    id_usuario: 7,
    fecha_comparacion: new Date("2026-03-25T11:50:00Z"),
    resultado_resumen: null,
    proyectos_comparados: [
      { id_proyecto: 1, nombre_proyecto: "Condominio Los Parques de Comas", costo_mensual: NumberDecimal("1510.00"), puntaje_viabilidad: NumberDecimal("84.20") },
      { id_proyecto: 9, nombre_proyecto: "Jardines de Chorrillos", costo_mensual: NumberDecimal("1690.00"), puntaje_viabilidad: NumberDecimal("87.90") }
    ]
  },
  {
    _id: 7,
    id_usuario: 8,
    fecha_comparacion: new Date("2026-04-06T16:30:00Z"),
    resultado_resumen: "Las Palmas de Castilla destaca por cuota inicial baja con Techo Propio.",
    proyectos_comparados: [
      { id_proyecto: 2, nombre_proyecto: "Residencial Praderas de Carabayllo", costo_mensual: NumberDecimal("970.00"), puntaje_viabilidad: NumberDecimal("86.00") },
      { id_proyecto: 10, nombre_proyecto: "Las Palmas de Castilla", costo_mensual: NumberDecimal("890.00"), puntaje_viabilidad: NumberDecimal("90.50") }
    ]
  },
  {
    _id: 8,
    id_usuario: 9,
    fecha_comparacion: new Date("2026-04-18T19:00:00Z"),
    resultado_resumen: "Jardines de Chorrillos supera en conectividad directa al Metropolitano.",
    proyectos_comparados: [
      { id_proyecto: 5, nombre_proyecto: "Alameda de Puruchuco", costo_mensual: NumberDecimal("1850.00"), puntaje_viabilidad: NumberDecimal("86.40") },
      { id_proyecto: 9, nombre_proyecto: "Jardines de Chorrillos", costo_mensual: NumberDecimal("1675.00"), puntaje_viabilidad: NumberDecimal("91.20") }
    ]
  }
]);


db.createCollection("leads");
db.leads.insertMany([
  { _id: 1, id_usuario: 1, id_proyecto: 1, fecha_generacion: new Date("2026-02-11T09:15:00Z"), estado_contacto: "En visita", canal_origen: "Comparador" },
  { _id: 2, id_usuario: 1, id_proyecto: 5, fecha_generacion: new Date("2026-02-14T16:20:00Z"), estado_contacto: "Contactado", canal_origen: "Favoritos" },
  { _id: 3, id_usuario: 2, id_proyecto: 2, fecha_generacion: new Date("2026-02-17T11:00:00Z"), estado_contacto: "Cerrado", canal_origen: "Comparador" },
  { _id: 4, id_usuario: 3, id_proyecto: 4, fecha_generacion: new Date("2026-02-23T10:45:00Z"), estado_contacto: "Contactado", canal_origen: "Comparador" },
  { _id: 5, id_usuario: 4, id_proyecto: 3, fecha_generacion: new Date("2026-03-03T09:30:00Z"), estado_contacto: "Cerrado", canal_origen: "Ficha Proyecto" },
  { _id: 6, id_usuario: 5, id_proyecto: 5, fecha_generacion: new Date("2026-03-12T13:15:00Z"), estado_contacto: "En visita", canal_origen: "Comparador" },
  { _id: 7, id_usuario: 6, id_proyecto: 7, fecha_generacion: new Date("2026-03-16T17:50:00Z"), estado_contacto: "Nuevo", canal_origen: "Favoritos" },
  { _id: 8, id_usuario: 7, id_proyecto: 1, fecha_generacion: new Date("2026-03-26T08:40:00Z"), estado_contacto: "Contactado", canal_origen: "Web" },
  { _id: 9, id_usuario: 3, id_proyecto: 6, fecha_generacion: new Date("2026-03-27T19:10:00Z"), estado_contacto: "Descartado", canal_origen: "Web" },
  { _id: 10, id_usuario: 8, id_proyecto: 2, fecha_generacion: new Date("2026-04-07T14:25:00Z"), estado_contacto: "En visita", canal_origen: "Comparador" },
  { _id: 11, id_usuario: 8, id_proyecto: 10, fecha_generacion: new Date("2026-04-08T10:10:00Z"), estado_contacto: "Nuevo", canal_origen: "Ficha Proyecto" },
  { _id: 12, id_usuario: 4, id_proyecto: 5, fecha_generacion: new Date("2026-04-15T12:00:00Z"), estado_contacto: "Cerrado", canal_origen: "Favoritos" },
  { _id: 13, id_usuario: 5, id_proyecto: 1, fecha_generacion: new Date("2026-04-20T15:35:00Z"), estado_contacto: "Nuevo", canal_origen: "Comparador" },
  { _id: 14, id_usuario: 7, id_proyecto: 9, fecha_generacion: new Date("2026-05-03T11:20:00Z"), estado_contacto: "Contactado", canal_origen: "Favoritos" },
  { _id: 15, id_usuario: 2, id_proyecto: 1, fecha_generacion: new Date("2026-05-10T16:45:00Z"), estado_contacto: "Cerrado", canal_origen: "Comparador" },
  { _id: 16, id_usuario: 1, id_proyecto: 9, fecha_generacion: new Date("2026-05-14T09:50:00Z"), estado_contacto: "Nuevo", canal_origen: "Web" }
]);