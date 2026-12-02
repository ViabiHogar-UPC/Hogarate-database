/*Consulta 1*/

SELECT
    P.id_proyecto,
    P.nombre_proyecto,
    E.razon_social AS empresa_desarrolladora,
    D.nombre AS distrito,
    PR.nombre AS provincia,
    DP.nombre AS departamento,
    P.precio_base,
    P.estado_comercial
FROM ProyectoHabitacional P
INNER JOIN EmpresaDesarrolladora E
    ON P.id_empresa = E.id_empresa
INNER JOIN Distrito D
    ON P.id_distrito = D.id_distrito
INNER JOIN Provincia PR
    ON D.id_provincia = PR.id_provincia
INNER JOIN Departamento DP
    ON PR.id_departamento = DP.id_departamento
ORDER BY P.precio_base ASC;
GO

/*Consulta 2*/

SELECT
    D.nombre AS distrito,
    D.zona_urbana,
    I.tasa_victimizacion,
    I.percepcion_inseguridad,
    I.periodo_medicion,
    I.fuente
FROM Distrito D
INNER JOIN IndicadorSeguridad I
    ON D.id_distrito = I.id_distrito
WHERE I.periodo_medicion = '2025-II'
AND I.fuente = 'INEI'
ORDER BY I.tasa_victimizacion ASC;
GO

/*Consulta 3*/

SELECT
    P.nombre_proyecto,
    TS.nombre AS tipo_servicio,
    S.nombre_servicio,
    S.direccion,
    PS.distancia_km
FROM ProyectoHabitacional P
INNER JOIN ProyectoServicio PS
    ON P.id_proyecto = PS.id_proyecto
INNER JOIN ServicioEsencial S
    ON PS.id_servicio = S.id_servicio
INNER JOIN TipoServicio TS
    ON S.id_tipo_servicio = TS.id_tipo_servicio
WHERE PS.distancia_km <= 2.00
ORDER BY P.nombre_proyecto, PS.distancia_km ASC;
GO

/*Consulta 4*/

SELECT
    E.razon_social AS empresa,
    COUNT(P.id_proyecto) AS cantidad_proyectos,
    AVG(P.precio_base) AS precio_promedio
FROM EmpresaDesarrolladora E
INNER JOIN ProyectoHabitacional P
    ON E.id_empresa = P.id_empresa
GROUP BY E.id_empresa, E.razon_social
HAVING COUNT(P.id_proyecto) >= 2
ORDER BY cantidad_proyectos DESC;
GO

/*Consulta 5*/

SELECT
    P.nombre_proyecto,
    O.medio_transporte,
    O.destino_referencia,
    O.tiempo_estimado,
    O.costo_estimado,
    O.distancia_km
FROM ProyectoHabitacional P
INNER JOIN OpcionMovilidad O
    ON P.id_proyecto = O.id_proyecto
ORDER BY P.nombre_proyecto, O.tiempo_estimado ASC;
GO

/*Consulta 6*/

SELECT
    P.nombre_proyecto,
    S.nombre_subsidio,
    S.entidad_otorgante,
    S.monto_maximo,
    S.precio_vivienda,
    S.vigente
FROM ProyectoHabitacional P
INNER JOIN ProyectoSubsidio PS
    ON P.id_proyecto = PS.id_proyecto
INNER JOIN Subsidio S
    ON PS.id_subsidio = S.id_subsidio
WHERE S.vigente = 'Vigente'
ORDER BY P.nombre_proyecto;
GO

/*Consulta 7*/

SELECT
    U.nombre,
    U.apellido,
    P.nombre_proyecto,
    PF.capacidad_endeudamiento,
    PF.ahorro_disponible,
    P.precio_base,
    (PF.capacidad_endeudamiento - P.precio_base)
        AS diferencia_capacidad
FROM Usuario U
INNER JOIN PerfilFinanciero PF
    ON U.id_usuario = PF.id_usuario
CROSS JOIN ProyectoHabitacional P
WHERE P.precio_base <= PF.capacidad_endeudamiento
AND P.estado_comercial IN ('En venta', 'Preventa')
ORDER BY U.id_usuario, P.precio_base ASC;
GO

/*Consulta 8*/

SELECT
    U.nombre,
    U.apellido,
    S.nombre_subsidio,
    S.entidad_otorgante,
    S.monto_maximo,
    ES.fecha_evaluacion,
    ES.es_elegible
FROM Usuario U
INNER JOIN PerfilFinanciero PF
    ON U.id_usuario = PF.id_usuario
INNER JOIN EvaluacionSubsidio ES
    ON PF.id_perfil = ES.id_perfil
INNER JOIN Subsidio S
    ON ES.id_subsidio = S.id_subsidio
WHERE ES.es_elegible = 'Elegible'
AND S.vigente = 'Vigente'
ORDER BY U.apellido ASC;
GO

/*Consulta 9*/

SELECT
    CV.id_comparacion,
    U.nombre,
    U.apellido,
    P.nombre_proyecto,
    DC.costo_mensual,
    DC.puntaje_viabilidad
FROM ComparacionViabilidad CV
INNER JOIN Usuario U
    ON CV.id_usuario = U.id_usuario
INNER JOIN DetalleComparacion DC
    ON CV.id_comparacion = DC.id_comparacion
INNER JOIN ProyectoHabitacional P
    ON DC.id_proyecto = P.id_proyecto
WHERE DC.puntaje_viabilidad = (
    SELECT MAX(DC2.puntaje_viabilidad)
    FROM DetalleComparacion DC2
    WHERE DC2.id_comparacion = CV.id_comparacion
)
ORDER BY CV.id_comparacion;
GO

/*Consulta 10*/

SELECT
    P.nombre_proyecto,
    L.estado_contacto,
    COUNT(L.id_lead) AS cantidad_prospectos
FROM ProyectoHabitacional P
INNER JOIN [Lead] L
    ON P.id_proyecto = L.id_proyecto
GROUP BY
    P.id_proyecto,
    P.nombre_proyecto,
    L.estado_contacto
HAVING COUNT(L.id_lead) > 1
ORDER BY cantidad_prospectos DESC;
GO