USE ViabiHogar
GO

-- Departamentos
INSERT INTO Departamento (id_departamento, nombre) VALUES
(1, 'Lima'),
(2, 'Arequipa'),
(3, 'La Libertad'),
(4, 'Piura');
GO

-- Provincias (cada departamento tiene al menos una provincia)
INSERT INTO Provincia (id_provincia, id_departamento, nombre) VALUES
(1, 1, 'Lima'),
(2, 1, 'Cañete'),
(3, 2, 'Arequipa'),
(4, 3, 'Trujillo'),
(5, 4, 'Piura');
GO

-- Distritos (cada provincia tiene al menos un distrito)
INSERT INTO Distrito (id_distrito, id_provincia, nombre, zona_urbana) VALUES
(1,  1, 'San Miguel',             'Lima Moderna'),
(2,  1, 'Comas',                  'Lima Norte'),
(3,  1, 'Villa El Salvador',      'Lima Sur'),
(4,  1, 'Ate',                    'Lima Este'),
(5,  1, 'San Juan de Lurigancho', 'Lima Este'),
(6,  1, 'Carabayllo',             'Lima Norte'),
(7,  1, 'Chorrillos',             'Lima Sur'),
(8,  3, 'Cerro Colorado',         'Arequipa Norte'),
(9,  4, 'Victor Larco Herrera',   NULL),
(10, 5, 'Castilla',               'Piura Este'),
(11, 2, 'San Vicente de Cañete',  'Lima Provincias');
GO

-- Indicadores de seguridad por distrito y periodo
INSERT INTO IndicadorSeguridad (id_indicador, id_distrito, tasa_victimizacion, percepcion_inseguridad, periodo_medicion, fuente) VALUES
(1,  1,  18.40, 62.50, '2025-II', 'INEI'),
(2,  2,  31.20, 84.10, '2025-II', 'INEI'),
(3,  3,  29.80, 81.40, '2025-II', 'INEI'),
(4,  4,  30.50, 82.90, '2025-II', 'INEI'),
(5,  5,  34.70, 88.60, '2025-II', 'INEI'),
(6,  6,  26.90, 77.30, '2025-II', 'INEI'),
(7,  7,  25.40, 75.80, '2025-II', 'INEI'),
(8,  8,  22.10, 71.00, '2025-II', 'INEI'),
(9,  9,  24.30, 74.80, '2025-II', 'INEI'),
(10, 10, 27.60, 79.20, '2025-II', 'INEI'),
(11, 1,  17.85, 60.20, '2026-I',  'MININTER'),
(12, 2,  29.90, 82.00, '2026-I',  'MININTER');
GO

-- Catálogo de tipos de servicio esencial
INSERT INTO TipoServicio (id_tipo_servicio, nombre) VALUES
(1, 'Salud'),
(2, 'Educacion'),
(3, 'Comercio'),
(4, 'Seguridad'),
(5, 'Recreacion');
GO

-- Servicios esenciales por distrito
INSERT INTO ServicioEsencial (id_servicio, id_tipo_servicio, id_distrito, nombre_servicio, direccion) VALUES
(1,  1, 1,  'Hospital Nacional Victor Larco Herrera',    'Av. Augusto Perez Aranibar 600'),
(2,  3, 1,  'Centro Comercial Plaza San Miguel',         'Av. La Marina 2000'),
(3,  1, 2,  'Hospital Nacional Sergio E. Bernales',      'Av. Tupac Amaru Km 14.5'),
(4,  3, 2,  'Mallplaza Comas',                           'Av. Los Angeles 602'),
(5,  1, 3,  'Hospital de Emergencias Villa El Salvador', 'Av. 200 Millas s/n'),
(6,  2, 3,  'Universidad Nacional Tecnologica Lima Sur', 'Av. Bolivar Sector 3 Grupo 1'),
(7,  3, 4,  'Real Plaza Puruchuco',                      'Av. Prolongacion Javier Prado Este 8680'),
(8,  4, 5,  'Comisaria Santa Elizabeth',                 'Av. Canto Grande Paradero 10'),
(9,  5, 6,  'Parque Zonal Manco Capac',                  NULL),
(10, 1, 8,  'Centro de Salud Zamacola',                  'Av. Aviacion Km 7'),
(11, 3, 7,  'Plaza Lima Sur',                            'Av. Prolongacion Paseo de la Republica s/n'),
(12, 2, 10, 'Universidad Nacional de Piura',             'Urb. Miraflores s/n');
GO

-- Empresas desarrolladoras (la empresa 6 aún no publica proyectos)
INSERT INTO EmpresaDesarrolladora (id_empresa, razon_social, ruc, telefono_contacto, correo_contacto, sitio_web) VALUES
(1, 'Besco Vivienda S.A.C.',            '20421589631', '987654321', 'ventas@bescovivienda.pe',     'https://www.bescovivienda.pe'),
(2, 'Los Portales Vivienda S.A.',       '20301837896', '981234567', 'contacto@losportales.pe',     'https://www.losportales.com.pe'),
(3, 'Paz Centenario Inmobiliaria S.A.', '20512349874', '994561230', 'info@pazcentenario.pe',       'https://www.pazcentenario.com.pe'),
(4, 'Imagina Vivienda Social S.A.C.',   '20601478529', '976543218', 'asesoria@imaginavivienda.pe', 'https://www.imaginavivienda.pe'),
(5, 'Constructora Valle Verde S.A.C.',  '20609874123', '955412369', 'comercial@valleverde.pe',     NULL),
(6, 'Inmobiliaria Sol Naciente S.A.C.', '20611223344', '944112233', 'contacto@solnaciente.pe',     NULL);
GO

-- Proyectos habitacionales (10 proyectos en distintos distritos y estados)
INSERT INTO ProyectoHabitacional (
  id_proyecto, id_empresa, id_distrito, nombre_proyecto, direccion,
  latitud, longitud, tipo_vivienda, precio_base, gasto_mantenimiento,
  metraje, estado_comercial, fecha_publicacion
) VALUES
(1,  1, 2,  'Condominio Los Parques de Comas',    'Av. Universitaria Norte 6540',   -11.936210, -77.058420, 'Multifamiliar', 189000.00, 165.00, 62.50, 'En venta', '2026-01-15'),
(2,  2, 6,  'Residencial Praderas de Carabayllo', 'Av. Manuel Prado Km 19.5',       -11.884150, -77.032910, 'Unifamiliar',   124500.00,  85.00, 54.00, 'En venta', '2026-01-22'),
(3,  3, 1,  'Edificio Brisas de San Miguel',      'Av. La Paz 1450',                -12.077642, -77.089315, 'Multifamiliar', 325000.00, 260.00, 68.40, 'En venta', '2026-02-05'),
(4,  4, 3,  'Villa Sol del Sur',                  'Av. El Sol Sector 6 Grupo 4',    -12.213480, -76.938720, 'Multifamiliar', 158000.00, 140.00, 58.00, 'Preventa', '2026-02-18'),
(5,  1, 4,  'Alameda de Puruchuco',               'Av. Nicolas Ayllon 8240',        -12.043910, -76.932450, 'Multifamiliar', 238000.00, 190.00, 65.20, 'En venta', '2026-03-01'),
(6,  5, 5,  'Torres del Bosque SJL',              'Av. Wiesse Paradero 12',         -11.976540, -77.001230, 'Multifamiliar', 172000.00, 150.00, 60.00, 'Preventa', '2026-03-10'),
(7,  2, 8,  'Altos de Cerro Colorado',            'Via de Evitamiento Km 6',        -16.372810, -71.566420, 'Unifamiliar',   132000.00,  90.00, 56.80, 'En venta', '2026-03-20'),
(8,  3, 9,  'Mirador de Vista Alegre',            'Av. Larco 1120',                  -8.133450, -79.042180, 'Multifamiliar', 265000.00, 210.00, 70.00, 'Vendido',  '2025-11-12'),
(9,  4, 7,  'Jardines de Chorrillos',             'Av. Guardia Civil Sur 980',      -12.189420, -77.008650, 'Multifamiliar', 215000.00, 180.00, 64.00, 'En venta', '2026-04-02'),
(10, 1, 10, 'Las Palmas de Castilla',             'Av. Progreso 1420',               -5.197840, -80.619320, 'Unifamiliar',   118500.00,  75.00, 52.00, 'Preventa', '2026-04-14');
GO

-- Servicios cercanos a cada proyecto (relación N:N)
INSERT INTO ProyectoServicio (id_proyecto, id_servicio, distancia_km) VALUES
(1,  3,  1.85),
(1,  4,  0.75),
(2,  9,  1.40),
(2,  3,  3.20),
(3,  1,  0.90),
(3,  2,  0.65),
(4,  5,  1.10),
(4,  6,  1.60),
(5,  7,  0.80),
(5,  8,  4.10),
(6,  8,  0.55),
(7,  10, 1.25),
(9,  11, 0.95),
(9,  5,  3.40),
(10, 12, 1.50);
GO

-- Opciones de movilidad urbana por proyecto
INSERT INTO OpcionMovilidad (id_movilidad, id_proyecto, medio_transporte, destino_referencia, tiempo_estimado, costo_estimado, distancia_km) VALUES
(1,  1,  'Metropolitano', 'Estacion Central - Centro de Lima', 48,  3.50, 16.40),
(2,  1,  'Bus',           'Plaza Norte',                       22,  2.00,  7.80),
(3,  2,  'Metropolitano', 'Estacion Naranjal',                 35,  3.50, 11.20),
(4,  2,  'Mototaxi',      'Paradero Alimentador Carabayllo',   10,  2.50,  2.10),
(5,  3,  'Corredor',      'San Isidro Financiero',             28,  2.40,  8.50),
(6,  3,  'Auto',          'Miraflores Parque Kennedy',         25, 14.00,  9.20),
(7,  4,  'Metro',         'Estacion La Cultura - San Borja',   34,  1.50, 18.60),
(8,  4,  'Bus',           'Puente Atocongo',                   26,  2.00,  9.40),
(9,  5,  'Corredor',      'Ovalo Santa Anita',                 18,  2.40,  5.60),
(10, 5,  'Bus',           'Javier Prado - La Molina',          24,  2.50,  7.10),
(11, 6,  'Metro',         'Estacion Grau - Centro de Lima',    24,  1.50, 12.10),
(12, 7,  'Bus',           'Plaza de Armas de Arequipa',        30,  1.50,  8.90),
(13, 8,  'Bus',           'Centro Historico de Trujillo',      15,  1.80,  4.30),
(14, 9,  'Metropolitano', 'Estacion Matellini',                12,  3.20,  3.60),
(15, 10, 'Bus',           'Centro de Piura',                   16,  1.50,  4.80);
GO

-- Catálogo de subsidios estatales
INSERT INTO Subsidio (
  id_subsidio, nombre_subsidio, entidad_otorgante, monto_maximo,
  ingreso_max, ahorro_min, precio_vivienda, descripcion_requisitos, vigente
) VALUES
(1, 'Bono Familiar Habitacional - Techo Propio', 'Fondo Mivivienda', 44805.00, 3715.00,  3900.00, 130500.00, 'Grupo familiar sin vivienda propia ni apoyo habitacional previo.', 'Vigente'),
(2, 'Bono del Buen Pagador (BBP)',               'Fondo Mivivienda', 27400.00, 8500.00, 12000.00, 355100.00, 'Primera vivienda con credito hipotecario Mivivienda y cuota inicial minima.', 'Vigente'),
(3, 'Bono Mivivienda Verde',                     'Fondo Mivivienda', 31100.00, 8500.00, 12000.00, 355100.00, 'Proyecto certificado con criterios de sostenibilidad y ahorro hidrico/energetico.', 'Vigente'),
(4, 'Bono Renta Joven',                          'MVCS',              500.00, 3538.00,     0.00, 150000.00, 'Programa temporal de apoyo al alquiler para jovenes de 18 a 40 anos.', 'Inactivo');
GO

-- Subsidios aplicables a cada proyecto (relación N:N)
INSERT INTO ProyectoSubsidio (id_proyecto, id_subsidio) VALUES
(1,  2),
(1,  3),
(2,  1),
(2,  2),
(3,  2),
(3,  3),
(4,  2),
(5,  2),
(5,  3),
(6,  2),
(7,  1),
(7,  2),
(9,  2),
(9,  3),
(10, 1);
GO


-- Usuarios registrados (usuarios 9 y 10 sin leads; usuario 10 aún sin perfil financiero)
INSERT INTO Usuario (
  id_usuario, nombre, apellido, correo, contrasena_hash,
  telefono, fecha_nacimiento, sector_socioeconomico, fecha_registro
) VALUES
(1,  'Carlos Alberto',   'Mendoza Quispe',  'carlos.mendoza@gmail.com',   'hash_sha256_u001', '987112233', '1994-05-14', 'C', '2026-01-10'),
(2,  'Lucia Fernanda',   'Rojas Paredes',   'lucia.rojas@hotmail.com',    'hash_sha256_u002', '984223344', '1997-08-23', 'C', '2026-01-18'),
(3,  'Miguel Angel',     'Huaman Flores',   'miguel.huaman@gmail.com',    'hash_sha256_u003', '972334455', '1991-11-02', 'D', '2026-02-01'),
(4,  'Valeria Sofia',    'Chavez Torres',   'valeria.chavez@outlook.com', 'hash_sha256_u004', '991445566', '1995-03-29', 'B', '2026-02-12'),
(5,  'Jorge Luis',       'Salazar Vargas',  'jorge.salazar@gmail.com',    'hash_sha256_u005', '965556677', '1989-07-19', 'C', '2026-02-25'),
(6,  'Andrea Paola',     'Castillo Diaz',   'andrea.castillo@gmail.com',  'hash_sha256_u006', '958667788', '1998-12-08', 'D', '2026-03-05'),
(7,  'Diego Alonso',     'Paredes Morales', 'diego.paredes@gmail.com',    'hash_sha256_u007', '947778899', '1993-09-17', 'C', '2026-03-14'),
(8,  'Fiorella',         'Gomez Aguilar',   'fiorella.gomez@gmail.com',   'hash_sha256_u008', '936889900', '1999-04-04', 'D', '2026-03-28'),
(9,  'Renato Fabian',    'Vega Morales',    'renato.vega@gmail.com',      'hash_sha256_u009', '925990011', '1996-06-11', 'C', '2026-04-10'),
(10, 'Camila Alejandra', 'Torres Ruiz',     'camila.torres@gmail.com',    'hash_sha256_u010', '914001122', '2000-01-25', 'D', '2026-04-22');
GO

-- Perfiles financieros (relación 1:1 opcional con Usuario)
INSERT INTO PerfilFinanciero (
  id_perfil, id_usuario, ingreso_mensual, ahorro_disponible,
  capacidad_endeudamiento, fecha_actualizacion
) VALUES
(1, 1, 4200.00, 18500.00, 195000.00, '2026-01-12'),
(2, 2, 3400.00,  9500.00, 145000.00, '2026-01-20'),
(3, 3, 2800.00,  5200.00, 115000.00, '2026-02-03'),
(4, 4, 7200.00, 48000.00, 340000.00, '2026-02-14'),
(5, 5, 5100.00, 26000.00, 245000.00, '2026-02-27'),
(6, 6, 3100.00,  6800.00, 130000.00, '2026-03-07'),
(7, 7, 4600.00, 21000.00, 215000.00, '2026-03-16'),
(8, 8, 2950.00,  4900.00, 120000.00, '2026-03-30'),
(9, 9, 5400.00, 29000.00, 260000.00, '2026-04-12');
GO

-- Evaluaciones de elegibilidad a subsidios (relación N:N)
INSERT INTO EvaluacionSubsidio (id_perfil, id_subsidio, es_elegible, fecha_evaluacion) VALUES
(1, 1, 'No elegible', '2026-01-13'),
(1, 2, 'Elegible',    '2026-01-13'),
(1, 3, 'Elegible',    '2026-01-13'),
(2, 1, 'Elegible',    '2026-01-21'),
(2, 2, 'No elegible', '2026-01-21'),
(3, 1, 'Elegible',    '2026-02-04'),
(3, 2, 'No elegible', '2026-02-04'),
(4, 1, 'No elegible', '2026-02-15'),
(4, 2, 'Elegible',    '2026-02-15'),
(4, 3, 'Elegible',    '2026-02-15'),
(5, 2, 'Elegible',    '2026-02-28'),
(5, 3, 'Elegible',    '2026-02-28'),
(6, 1, 'Elegible',    '2026-03-08'),
(7, 2, 'Elegible',    '2026-03-17'),
(8, 1, 'Elegible',    '2026-03-31'),
(9, 2, 'Elegible',    '2026-04-13'),
(9, 3, 'Elegible',    '2026-04-13');
GO

-- Cabecera de comparaciones de viabilidad guardadas
INSERT INTO ComparacionViabilidad (id_comparacion, id_usuario, fecha_comparacion, resultado_resumen) VALUES
(1, 1, '2026-02-10T10:15:00', 'Los Parques de Comas presenta mejor equilibrio entre cuota mensual y servicios.'),
(2, 2, '2026-02-16T18:40:00', 'Praderas de Carabayllo resulta mas viable aplicando Techo Propio.'),
(3, 3, '2026-02-22T09:05:00', 'Villa Sol del Sur ofrece mejor conectividad via Metro Linea 1.'),
(4, 4, '2026-03-02T15:20:00', 'Brisas de San Miguel lidera en seguridad urbana y menor tiempo de traslado.'),
(5, 5, '2026-03-11T20:10:00', 'Alameda de Puruchuco destaca por cercania comercial y Bono Mivivienda Verde.'),
(6, 7, '2026-03-25T11:50:00', NULL),
(7, 8, '2026-04-06T16:30:00', 'Las Palmas de Castilla destaca por cuota inicial baja con Techo Propio.'),
(8, 9, '2026-04-18T19:00:00', 'Jardines de Chorrillos supera en conectividad directa al Metropolitano.');
GO

-- Detalle de proyectos evaluados en cada comparación (relación N:N)
INSERT INTO DetalleComparacion (id_comparacion, id_proyecto, costo_mensual, puntaje_viabilidad) VALUES
(1, 1,  1490.00, 86.50),
(1, 4,  1280.00, 81.20),
(1, 6,  1390.00, 76.80),
(2, 2,   980.00, 89.40),
(2, 4,  1260.00, 78.00),
(3, 2,   995.00, 82.10),
(3, 4,  1240.00, 84.75),
(4, 3,  2450.00, 92.30),
(4, 5,  1890.00, 85.10),
(5, 1,  1520.00, 83.00),
(5, 5,  1840.00, 88.60),
(6, 1,  1510.00, 84.20),
(6, 9,  1690.00, 87.90),
(7, 2,   970.00, 86.00),
(7, 10,  890.00, 90.50),
(8, 5,  1850.00, 86.40),
(8, 9,  1675.00, 91.20);
GO

-- Proyectos guardados como favoritos por los usuarios
INSERT INTO Favorito (id_usuario, id_proyecto, fecha_guardado) VALUES
(1, 1,  '2026-02-10T10:30:00'),
(1, 5,  '2026-02-12T14:10:00'),
(2, 2,  '2026-02-16T19:00:00'),
(3, 4,  '2026-02-22T09:30:00'),
(4, 3,  '2026-03-02T15:45:00'),
(4, 5,  '2026-03-03T11:20:00'),
(5, 5,  '2026-03-11T20:30:00'),
(6, 7,  '2026-03-15T16:05:00'),
(7, 1,  '2026-03-25T12:10:00'),
(7, 9,  '2026-03-26T10:00:00'),
(8, 2,  '2026-04-06T17:40:00'),
(8, 10, '2026-04-07T09:15:00'),
(9, 9,  '2026-04-18T19:30:00'),
(9, 1,  '2026-04-19T11:05:00');
GO

-- Prospectos calificados (Leads) generados entre febrero y mayo de 2026
INSERT INTO [Lead] (id_lead, id_usuario, id_proyecto, fecha_generacion, estado_contacto, canal_origen) VALUES
(1,  1, 1,  '2026-02-11T09:15:00', 'En visita',  'Comparador'),
(2,  1, 5,  '2026-02-14T16:20:00', 'Contactado', 'Favoritos'),
(3,  2, 2,  '2026-02-17T11:00:00', 'Cerrado',    'Comparador'),
(4,  3, 4,  '2026-02-23T10:45:00', 'Contactado', 'Comparador'),
(5,  4, 3,  '2026-03-03T09:30:00', 'Cerrado',    'Ficha Proyecto'),
(6,  5, 5,  '2026-03-12T13:15:00', 'En visita',  'Comparador'),
(7,  6, 7,  '2026-03-16T17:50:00', 'Nuevo',      'Favoritos'),
(8,  7, 1,  '2026-03-26T08:40:00', 'Contactado', 'Web'),
(9,  3, 6,  '2026-03-27T19:10:00', 'Descartado', 'Web'),
(10, 8, 2,  '2026-04-07T14:25:00', 'En visita',  'Comparador'),
(11, 8, 10, '2026-04-08T10:10:00', 'Nuevo',      'Ficha Proyecto'),
(12, 4, 5,  '2026-04-15T12:00:00', 'Cerrado',    'Favoritos'),
(13, 5, 1,  '2026-04-20T15:35:00', 'Nuevo',      'Comparador'),
(14, 7, 9,  '2026-05-03T11:20:00', 'Contactado', 'Favoritos'),
(15, 2, 1,  '2026-05-10T16:45:00', 'Cerrado',    'Comparador'),
(16, 1, 9,  '2026-05-14T09:50:00', 'Nuevo',      'Web');
GO


SELECT * FROM Departamento;
SELECT * FROM ProyectoHabitacional;
SELECT * FROM Usuario;
SELECT * FROM [Lead];
GO