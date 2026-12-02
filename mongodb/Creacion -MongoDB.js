use("ViabiHogar");

db.createCollection("proyectos_habitacionales", {
    "capped": false,
    "validator": {
        "$jsonSchema": {
            "bsonType": "object",
            "title": "proyectos_habitacionales",
            "properties": {
                "_id": {
                    "bsonType": "int"
                },
                "nombre_proyecto": {
                    "bsonType": "string"
                },
                "precio_base": {
                    "bsonType": "decimal"
                },
                "gasto_mantenimiento": {
                    "bsonType": "decimal"
                },
                "metraje": {
                    "bsonType": "decimal"
                },
                "tipo_vivienda": {
                    "bsonType": "string"
                },
                "estado_comercial": {
                    "bsonType": "string"
                },
                "fecha_publicacion": {
                    "bsonType": "date"
                },
                "ubicacion": {
                    "bsonType": "object",
                    "properties": {
                        "id_distrito": {
                            "bsonType": "int"
                        },
                        "distrito": {
                            "bsonType": "string"
                        },
                        "provincia": {
                            "bsonType": "string"
                        },
                        "departamento": {
                            "bsonType": "string"
                        },
                        "zona_urbana": {
                            "bsonType": "string"
                        },
                        "direccion": {
                            "bsonType": "string"
                        },
                        "latitud": {
                            "bsonType": "decimal"
                        },
                        "longitud": {
                            "bsonType": "decimal"
                        }
                    },
                    "additionalProperties": false
                },
                "empresa": {
                    "bsonType": "object",
                    "properties": {
                        "id_empresa": {
                            "bsonType": "int"
                        },
                        "razon_social": {
                            "bsonType": "string"
                        }
                    },
                    "additionalProperties": false
                },
                "seguridad": {
                    "bsonType": "object",
                    "properties": {
                        "id_indicador": {
                            "bsonType": "int"
                        },
                        "tasa_victimizacion": {
                            "bsonType": "decimal"
                        },
                        "percepcion_inseguridad": {
                            "bsonType": "decimal"
                        },
                        "periodo_medicion": {
                            "bsonType": "string"
                        },
                        "fuente": {
                            "bsonType": "string"
                        }
                    },
                    "additionalProperties": false
                },
                "servicios_cercanos": {
                    "bsonType": "array",
                    "additionalItems": true,
                    "items": {
                        "bsonType": "object",
                        "properties": {
                            "id_servicio": {
                                "bsonType": "int"
                            },
                            "nombre_servicio": {
                                "bsonType": "string"
                            },
                            "tipo_servicio": {
                                "bsonType": "string"
                            },
                            "distancia_km": {
                                "bsonType": "decimal"
                            }
                        },
                        "additionalProperties": false
                    }
                },
                "opciones_movilidad": {
                    "bsonType": "array",
                    "additionalItems": true,
                    "items": {
                        "bsonType": "object",
                        "properties": {
                            "id_movilidad": {
                                "bsonType": "int"
                            },
                            "medio_transporte": {
                                "bsonType": "string"
                            },
                            "destino_referencia": {
                                "bsonType": "string"
                            },
                            "tiempo_estimado": {
                                "bsonType": "int"
                            },
                            "costo_estimado": {
                                "bsonType": "decimal"
                            },
                            "distancia_km": {
                                "bsonType": "decimal"
                            }
                        },
                        "additionalProperties": false
                    }
                },
                "subsidios_aplicables": {
                    "bsonType": "array",
                    "additionalItems": true,
                    "items": {
                        "bsonType": "object",
                        "properties": {
                            "id_subsidio": {
                                "bsonType": "int"
                            },
                            "nombre_subsidio": {
                                "bsonType": "string"
                            },
                            "monto_maximo": {
                                "bsonType": "decimal"
                            },
                            "vigente": {
                                "bsonType": "string"
                            }
                        },
                        "additionalProperties": false
                    }
                },
                "popularidad": {
                    "bsonType": "object",
                    "properties": {
                        "total_favoritos": {
                            "bsonType": "int"
                        },
                        "total_comparaciones": {
                            "bsonType": "int"
                        },
                        "total_leads": {
                            "bsonType": "int"
                        }
                    },
                    "additionalProperties": false
                }
            },
            "additionalProperties": false
        }
    },
    "validationLevel": "off",
    "validationAction": "warn"
});




db.createCollection("usuarios", {
    "capped": false,
    "validator": {
        "$jsonSchema": {
            "bsonType": "object",
            "title": "usuarios",
            "properties": {
                "_id": {
                    "bsonType": "int"
                },
                "nombre": {
                    "bsonType": "string"
                },
                "apellido": {
                    "bsonType": "string"
                },
                "contrasena_hash": {
                    "bsonType": "string"
                },
                "telefono": {
                    "bsonType": "string"
                },
                "fecha_nacimiento": {
                    "bsonType": "date"
                },
                "sector_socioeconomico": {
                    "bsonType": "string"
                },
                "fecha_registro": {
                    "bsonType": "date"
                },
                "perfil_financiero": {
                    "bsonType": "object",
                    "properties": {
                        "id_perfil": {
                            "bsonType": "int"
                        },
                        "ingreso_mensual": {
                            "bsonType": "decimal"
                        },
                        "ahorro_disponible": {
                            "bsonType": "decimal"
                        },
                        "capacidad_endeudamiento": {
                            "bsonType": "decimal"
                        },
                        "fecha_actualizacion": {
                            "bsonType": "date"
                        },
                        "evaluaciones_subsidios": {
                            "bsonType": "array",
                            "additionalItems": true,
                            "items": {
                                "bsonType": "object",
                                "properties": {
                                    "id_subsidio": {
                                        "bsonType": "int"
                                    },
                                    "nombre_subsidio": {
                                        "bsonType": "string"
                                    },
                                    "es_elegible": {
                                        "bsonType": "string"
                                    },
                                    "fecha_evaluacion": {
                                        "bsonType": "date"
                                    }
                                },
                                "additionalProperties": false
                            }
                        }
                    },
                    "additionalProperties": false
                },
                "favoritos": {
                    "bsonType": "array",
                    "additionalItems": true,
                    "items": {
                        "bsonType": "object",
                        "properties": {
                            "id_proyecto": {
                                "bsonType": "int"
                            },
                            "nombre_proyecto": {
                                "bsonType": "string"
                            },
                            "fecha_guardado": {
                                "bsonType": "date"
                            }
                        },
                        "additionalProperties": false
                    }
                }
            },
            "additionalProperties": false
        }
    },
    "validationLevel": "off",
    "validationAction": "warn"
});




db.createCollection("comparaciones_viabilidad", {
    "capped": false,
    "validator": {
        "$jsonSchema": {
            "bsonType": "object",
            "title": "comparaciones_viabilidad",
            "properties": {
                "_id": {
                    "bsonType": "int"
                },
                "id_usuario": {
                    "bsonType": "int"
                },
                "fecha_comparacion": {
                    "bsonType": "date"
                },
                "resultado_resumen": {
                    "bsonType": "string"
                },
                "proyectos_comparados": {
                    "bsonType": "array",
                    "additionalItems": true,
                    "items": {
                        "bsonType": "object",
                        "properties": {
                            "id_proyecto": {
                                "bsonType": "int"
                            },
                            "nombre_proyecto": {
                                "bsonType": "string"
                            },
                            "costo_mensual": {
                                "bsonType": "decimal"
                            },
                            "puntaje_viabilidad": {
                                "bsonType": "decimal"
                            }
                        },
                        "additionalProperties": false
                    }
                }
            },
            "additionalProperties": false
        }
    },
    "validationLevel": "off",
    "validationAction": "warn"
});




db.createCollection("subsidios", {
    "capped": false,
    "validator": {
        "$jsonSchema": {
            "bsonType": "object",
            "title": "subsidios",
            "properties": {
                "_id": {
                    "bsonType": "int"
                },
                "nombre_subsidio": {
                    "bsonType": "string"
                },
                "entidad_otorgante": {
                    "bsonType": "string"
                },
                "monto_maximo": {
                    "bsonType": "decimal"
                },
                "ingreso_max": {
                    "bsonType": "decimal"
                },
                "ahorro_min": {
                    "bsonType": "decimal"
                },
                "precio_vivienda": {
                    "bsonType": "decimal"
                },
                "descripcion_requisitos": {
                    "bsonType": "string"
                },
                "vigente": {
                    "bsonType": "string"
                }
            },
            "additionalProperties": false
        }
    },
    "validationLevel": "off",
    "validationAction": "warn"
});




db.createCollection("distritos", {
    "capped": false,
    "validator": {
        "$jsonSchema": {
            "bsonType": "object",
            "title": "distritos",
            "properties": {
                "_id": {
                    "bsonType": "int"
                },
                "nombre": {
                    "bsonType": "string"
                },
                "zona_urbana": {
                    "bsonType": "string"
                },
                "provincia": {
                    "bsonType": "object",
                    "properties": {
                        "id_provincia": {
                            "bsonType": "int"
                        },
                        "nombre": {
                            "bsonType": "string"
                        }
                    },
                    "additionalProperties": false
                },
                "departamento": {
                    "bsonType": "object",
                    "properties": {
                        "id_departamento": {
                            "bsonType": "int"
                        },
                        "nombre": {
                            "bsonType": "string"
                        }
                    },
                    "additionalProperties": false
                },
                "indicadores_seguridad": {
                    "bsonType": "array",
                    "additionalItems": true,
                    "items": {
                        "bsonType": "object",
                        "properties": {
                            "id_indicador": {
                                "bsonType": "int"
                            },
                            "tasa_victimizacion": {
                                "bsonType": "decimal"
                            },
                            "percepcion_inseguridad": {
                                "bsonType": "decimal"
                            },
                            "periodo_medicion": {
                                "bsonType": "string"
                            },
                            "fuente": {
                                "bsonType": "string"
                            }
                        },
                        "additionalProperties": false
                    }
                }
            },
            "additionalProperties": false
        }
    },
    "validationLevel": "off",
    "validationAction": "warn"
});




db.createCollection("servicios_esenciales", {
    "capped": false,
    "validator": {
        "$jsonSchema": {
            "bsonType": "object",
            "title": "servicios_esenciales",
            "properties": {
                "_id": {
                    "bsonType": "int"
                },
                "nombre_servicio": {
                    "bsonType": "string"
                },
                "direccion": {
                    "bsonType": "string"
                },
                "id_distrito": {
                    "bsonType": "int"
                },
                "tipo_servicio": {
                    "bsonType": "object",
                    "properties": {
                        "id_tipo_servicio": {
                            "bsonType": "int"
                        },
                        "nombre": {
                            "bsonType": "string"
                        }
                    },
                    "additionalProperties": false
                }
            },
            "additionalProperties": false
        }
    },
    "validationLevel": "off",
    "validationAction": "warn"
});




db.createCollection("empresas_desarrolladoras", {
    "capped": false,
    "validator": {
        "$jsonSchema": {
            "bsonType": "object",
            "title": "empresas_desarrolladoras",
            "properties": {
                "_id": {
                    "bsonType": "int"
                },
                "razon_social": {
                    "bsonType": "string"
                },
                "ruc": {
                    "bsonType": "string"
                },
                "telefono_contacto": {
                    "bsonType": "string"
                },
                "correo_contacto": {
                    "bsonType": "string"
                },
                "sitio_web": {
                    "bsonType": "string"
                }
            },
            "additionalProperties": false
        }
    },
    "validationLevel": "off",
    "validationAction": "warn"
});




db.createCollection("leads", {
    "capped": false,
    "validator": {
        "$jsonSchema": {
            "bsonType": "object",
            "title": "leads",
            "properties": {
                "_id": {
                    "bsonType": "int"
                },
                "id_usuario": {
                    "bsonType": "int"
                },
                "id_proyecto": {
                    "bsonType": "int"
                },
                "fecha_generacion": {
                    "bsonType": "date"
                },
                "estado_contacto": {
                    "bsonType": "string"
                },
                "canal_origen": {
                    "bsonType": "string"
                }
            },
            "additionalProperties": false
        }
    },
    "validationLevel": "off",
    "validationAction": "warn"
});