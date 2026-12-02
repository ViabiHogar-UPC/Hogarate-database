//ejercicio 1
use("ViabiHogar");
db.proyectos_habitacionales.find(
  { estado_comercial: "En venta" },
  {
    _id: 1,
    nombre_proyecto: 1,
    precio_base: 1,
    "ubicacion.distrito": 1,
    "ubicacion.departamento": 1,
    "empresa.razon_social": 1
  }
).sort({ precio_base: 1 });

//ejercicio 2
use("ViabiHogar");
db.proyectos_habitacionales.find(
  {
    "ubicacion.distrito": "Comas",
    precio_base: { $lte: NumberDecimal("200000.00") }
  },
  {
    _id: 1,
    nombre_proyecto: 1,
    precio_base: 1,
    metraje: 1,
    estado_comercial: 1
  }
);

//ejercicio 3
use("ViabiHogar");
db.proyectos_habitacionales.find(
  {
    subsidios_aplicables: {
      $elemMatch: {
        nombre_subsidio: "Bono del Buen Pagador (BBP)",
        vigente: "Vigente"
      }
    }
  },
  {
    _id: 1,
    nombre_proyecto: 1,
    precio_base: 1,
    subsidios_aplicables: 1
  }
);

//ejercicio 4
use("ViabiHogar");
db.proyectos_habitacionales.find(
  {
    "servicios_cercanos.distancia_km": { $lte: NumberDecimal("2.00") }
  },
  {
    _id: 1,
    nombre_proyecto: 1,
    "ubicacion.distrito": 1,
    servicios_cercanos: 1
  }
);

//ejercicio 5
use("ViabiHogar");
db.proyectos_habitacionales.find(
  {
    "opciones_movilidad.tiempo_estimado": { $lte: 25 }
  },
  {
    _id: 1,
    nombre_proyecto: 1,
    opciones_movilidad: 1
  }
);

//ejercicio 6
use("ViabiHogar");
db.proyectos_habitacionales.find(
  { "popularidad.total_leads": { $gte: 2 } },
  {
    _id: 1,
    nombre_proyecto: 1,
    "popularidad.total_favoritos": 1,
    "popularidad.total_comparaciones": 1,
    "popularidad.total_leads": 1
  }
).sort({ "popularidad.total_leads": -1 });

//ejercicio 7
use("ViabiHogar");
db.usuarios.find(
  { "perfil_financiero.capacidad_endeudamiento": { $gte: NumberDecimal("190000.00") } },
  {
    _id: 1,
    nombre: 1,
    apellido: 1,
    sector_socioeconomico: 1,
    "perfil_financiero.ingreso_mensual": 1,
    "perfil_financiero.capacidad_endeudamiento": 1
  }
);

//ejercicio 8
use("ViabiHogar");
db.usuarios.find(
  {
    "perfil_financiero.evaluaciones_subsidios": {
      $elemMatch: {
        nombre_subsidio: "Bono Familiar Habitacional - Techo Propio",
        es_elegible: "Elegible"
      }
    }
  },
  {
    _id: 1,
    nombre: 1,
    apellido: 1,
    "perfil_financiero.evaluaciones_subsidios": 1
  }
);

//ejercicio 9
use("ViabiHogar");
db.usuarios.find(
  { "favoritos.id_proyecto": 1 },
  {
    _id: 1,
    nombre: 1,
    apellido: 1,
    favoritos: 1
  }
);

//ejercicio 10
use("ViabiHogar");
db.comparaciones_viabilidad.find(
  { id_usuario: 1 },
  {
    _id: 1,
    id_usuario: 1,
    fecha_comparacion: 1,
    resultado_resumen: 1,
    proyectos_comparados: 1
  }
).sort({ fecha_comparacion: -1 });

//ejercicio 11
use("ViabiHogar");
db.comparaciones_viabilidad.find(
  {
    "proyectos_comparados.puntaje_viabilidad": { $gte: NumberDecimal("88.00") }
  },
  {
    _id: 1,
    id_usuario: 1,
    fecha_comparacion: 1,
    proyectos_comparados: 1
  }
);

//ejercicio 12
use("ViabiHogar");
db.leads.aggregate([
  {
    $group: {
      _id: "$estado_contacto",
      total_leads: { $sum: 1 }
    }
  },
  { $sort: { total_leads: -1 } }
]);

//ejercicio 13
use("ViabiHogar");
db.distritos.find(
  {
    indicadores_seguridad: {
      $elemMatch: {
        periodo_medicion: "2025-II",
        fuente: "INEI"
      }
    }
  },
  {
    _id: 1,
    nombre: 1,
    zona_urbana: 1,
    "departamento.nombre": 1,
    indicadores_seguridad: 1
  }
);

//ejercicio 14
use("ViabiHogar");
db.proyectos_habitacionales.aggregate([
  {
    $group: {
      _id: "$ubicacion.distrito",
      cantidad_proyectos: { $sum: 1 },
      precio_promedio: { $avg: "$precio_base" }
    }
  },
  { $sort: { precio_promedio: -1 } }
]);

//ejercicio 15
use("ViabiHogar");
db.leads.aggregate([
  {
    $group: {
      _id: "$canal_origen",
      total_prospectos: { $sum: 1 }
    }
  },
  { $sort: { total_prospectos: -1 } }
]);