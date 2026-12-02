CREATE DATABASE ViabiHogar
GO

USE ViabiHogar
GO

CREATE TABLE Departamento
(
  id_departamento INT         NOT NULL,
  nombre          VARCHAR(80) NOT NULL,
  CONSTRAINT PK_Departamento PRIMARY KEY (id_departamento)
)
GO

ALTER TABLE Departamento
  ADD CONSTRAINT UQ_Departamento_nombre UNIQUE (nombre)
GO

CREATE TABLE Provincia
(
  id_provincia    INT         NOT NULL,
  id_departamento INT         NOT NULL,
  nombre          VARCHAR(80) NOT NULL,
  CONSTRAINT PK_Provincia PRIMARY KEY (id_provincia)
)
GO

ALTER TABLE Provincia
  ADD CONSTRAINT UQ_Provincia_dept_nombre UNIQUE (id_departamento, nombre)
GO

CREATE TABLE Distrito
(
  id_distrito  INT         NOT NULL,
  id_provincia INT         NOT NULL,
  nombre       VARCHAR(80) NOT NULL,
  zona_urbana  VARCHAR(50) NULL,
  CONSTRAINT PK_Distrito PRIMARY KEY (id_distrito)
)
GO

ALTER TABLE Distrito
  ADD CONSTRAINT UQ_Distrito_prov_nombre UNIQUE (id_provincia, nombre)
GO

CREATE TABLE IndicadorSeguridad
(
  id_indicador           INT          NOT NULL,
  id_distrito            INT          NOT NULL,
  tasa_victimizacion     DECIMAL(5,2) NOT NULL,
  percepcion_inseguridad DECIMAL(5,2) NOT NULL,
  periodo_medicion       VARCHAR(20)  NOT NULL,
  fuente                 VARCHAR(100) NOT NULL,
  CONSTRAINT PK_IndicadorSeguridad PRIMARY KEY (id_indicador)
)
GO

ALTER TABLE IndicadorSeguridad
  ADD CONSTRAINT UQ_IndicadorSeguridad_medicion UNIQUE (id_distrito, periodo_medicion, fuente)
GO

CREATE TABLE TipoServicio
(
  id_tipo_servicio INT         NOT NULL,
  nombre           VARCHAR(50) NOT NULL,
  CONSTRAINT PK_TipoServicio PRIMARY KEY (id_tipo_servicio)
)
GO

ALTER TABLE TipoServicio
  ADD CONSTRAINT UQ_TipoServicio_nombre UNIQUE (nombre)
GO

CREATE TABLE ServicioEsencial
(
  id_servicio      INT          NOT NULL,
  id_tipo_servicio INT          NOT NULL,
  id_distrito      INT          NOT NULL,
  nombre_servicio  VARCHAR(150) NOT NULL,
  direccion        VARCHAR(200) NULL,
  CONSTRAINT PK_ServicioEsencial PRIMARY KEY (id_servicio)
)
GO

CREATE TABLE EmpresaDesarrolladora
(
  id_empresa        INT          NOT NULL,
  razon_social      VARCHAR(150) NOT NULL,
  ruc               CHAR(11)     NOT NULL,
  telefono_contacto VARCHAR(15)  NOT NULL,
  correo_contacto   VARCHAR(100) NOT NULL,
  sitio_web         VARCHAR(150) NULL,
  CONSTRAINT PK_EmpresaDesarrolladora PRIMARY KEY (id_empresa)
)
GO

ALTER TABLE EmpresaDesarrolladora
  ADD CONSTRAINT UQ_EmpresaDesarrolladora_ruc UNIQUE (ruc)
GO

ALTER TABLE EmpresaDesarrolladora
  ADD CONSTRAINT UQ_EmpresaDesarrolladora_correo_contacto UNIQUE (correo_contacto)
GO

CREATE TABLE ProyectoHabitacional
(
  id_proyecto         INT           NOT NULL,
  id_empresa          INT           NOT NULL,
  id_distrito         INT           NOT NULL,
  nombre_proyecto     VARCHAR(150)  NOT NULL,
  direccion           VARCHAR(200)  NOT NULL,
  latitud             DECIMAL(9,6)  NOT NULL,
  longitud            DECIMAL(9,6)  NOT NULL,
  tipo_vivienda       VARCHAR(20)   NOT NULL,
  precio_base         DECIMAL(12,2) NOT NULL,
  gasto_mantenimiento DECIMAL(8,2)  NOT NULL,
  metraje             DECIMAL(6,2)  NOT NULL,
  estado_comercial    VARCHAR(20)   NOT NULL,
  fecha_publicacion   DATE          NOT NULL,
  CONSTRAINT PK_ProyectoHabitacional PRIMARY KEY (id_proyecto)
)
GO

CREATE TABLE ProyectoServicio
(
  id_proyecto  INT          NOT NULL,
  id_servicio  INT          NOT NULL,
  distancia_km DECIMAL(5,2) NOT NULL,
  CONSTRAINT PK_ProyectoServicio PRIMARY KEY (id_proyecto, id_servicio)
)
GO

CREATE TABLE OpcionMovilidad
(
  id_movilidad       INT          NOT NULL,
  id_proyecto        INT          NOT NULL,
  medio_transporte   VARCHAR(30)  NOT NULL,
  destino_referencia VARCHAR(150) NOT NULL,
  tiempo_estimado    INT          NOT NULL,
  costo_estimado     DECIMAL(6,2) NOT NULL,
  distancia_km       DECIMAL(5,2) NOT NULL,
  CONSTRAINT PK_OpcionMovilidad PRIMARY KEY (id_movilidad)
)
GO

CREATE TABLE Subsidio
(
  id_subsidio            INT           NOT NULL,
  nombre_subsidio        VARCHAR(100)  NOT NULL,
  entidad_otorgante      VARCHAR(100)  NOT NULL,
  monto_maximo           DECIMAL(10,2) NOT NULL,
  ingreso_max            DECIMAL(10,2) NOT NULL,
  ahorro_min             DECIMAL(10,2) NOT NULL,
  precio_vivienda        DECIMAL(12,2) NOT NULL,
  descripcion_requisitos VARCHAR(500)  NOT NULL,
  vigente                VARCHAR(15)   NOT NULL,
  CONSTRAINT PK_Subsidio PRIMARY KEY (id_subsidio)
)
GO

ALTER TABLE Subsidio
  ADD CONSTRAINT UQ_Subsidio_nombre_subsidio UNIQUE (nombre_subsidio)
GO

CREATE TABLE ProyectoSubsidio
(
  id_proyecto INT NOT NULL,
  id_subsidio INT NOT NULL,
  CONSTRAINT PK_ProyectoSubsidio PRIMARY KEY (id_proyecto, id_subsidio)
)
GO

CREATE TABLE Usuario
(
  id_usuario            INT          NOT NULL,
  nombre                VARCHAR(100) NOT NULL,
  apellido              VARCHAR(100) NOT NULL,
  correo                VARCHAR(100) NOT NULL,
  contrasena_hash       VARCHAR(255) NOT NULL,
  telefono              VARCHAR(15)  NOT NULL,
  fecha_nacimiento      DATE         NOT NULL,
  sector_socioeconomico CHAR(1)      NOT NULL,
  fecha_registro        DATE         NOT NULL,
  CONSTRAINT PK_Usuario PRIMARY KEY (id_usuario)
)
GO

ALTER TABLE Usuario
  ADD CONSTRAINT UQ_Usuario_correo UNIQUE (correo)
GO

CREATE TABLE PerfilFinanciero
(
  id_perfil               INT           NOT NULL,
  id_usuario              INT           NOT NULL,
  ingreso_mensual         DECIMAL(10,2) NOT NULL,
  ahorro_disponible       DECIMAL(10,2) NOT NULL,
  capacidad_endeudamiento DECIMAL(12,2) NOT NULL,
  fecha_actualizacion     DATE          NOT NULL,
  CONSTRAINT PK_PerfilFinanciero PRIMARY KEY (id_perfil)
)
GO

ALTER TABLE PerfilFinanciero
  ADD CONSTRAINT UQ_PerfilFinanciero_id_usuario UNIQUE (id_usuario)
GO

CREATE TABLE EvaluacionSubsidio
(
  id_perfil        INT         NOT NULL,
  id_subsidio      INT         NOT NULL,
  es_elegible      VARCHAR(15) NOT NULL,
  fecha_evaluacion DATE        NOT NULL,
  CONSTRAINT PK_EvaluacionSubsidio PRIMARY KEY (id_perfil, id_subsidio)
)
GO

CREATE TABLE ComparacionViabilidad
(
  id_comparacion    INT          NOT NULL,
  id_usuario        INT          NOT NULL,
  fecha_comparacion DATETIME     NOT NULL,
  resultado_resumen VARCHAR(500) NULL,
  CONSTRAINT PK_ComparacionViabilidad PRIMARY KEY (id_comparacion)
)
GO

CREATE TABLE DetalleComparacion
(
  id_comparacion     INT           NOT NULL,
  id_proyecto        INT           NOT NULL,
  costo_mensual      DECIMAL(10,2) NOT NULL,
  puntaje_viabilidad DECIMAL(5,2)  NOT NULL,
  CONSTRAINT PK_DetalleComparacion PRIMARY KEY (id_comparacion, id_proyecto)
)
GO

CREATE TABLE Favorito
(
  id_usuario     INT      NOT NULL,
  id_proyecto    INT      NOT NULL,
  fecha_guardado DATETIME NOT NULL,
  CONSTRAINT PK_Favorito PRIMARY KEY (id_usuario, id_proyecto)
)
GO

CREATE TABLE [Lead]
(
  id_lead          INT         NOT NULL,
  id_usuario       INT         NOT NULL,
  id_proyecto      INT         NOT NULL,
  fecha_generacion DATETIME    NOT NULL,
  estado_contacto  VARCHAR(20) NOT NULL,
  canal_origen     VARCHAR(30) NOT NULL,
  CONSTRAINT PK_Lead PRIMARY KEY (id_lead)
)
GO

ALTER TABLE Provincia
  ADD CONSTRAINT FK_Departamento_TO_Provincia
    FOREIGN KEY (id_departamento)
    REFERENCES Departamento (id_departamento)
GO

ALTER TABLE Distrito
  ADD CONSTRAINT FK_Provincia_TO_Distrito
    FOREIGN KEY (id_provincia)
    REFERENCES Provincia (id_provincia)
GO

ALTER TABLE IndicadorSeguridad
  ADD CONSTRAINT FK_Distrito_TO_IndicadorSeguridad
    FOREIGN KEY (id_distrito)
    REFERENCES Distrito (id_distrito)
GO

ALTER TABLE ServicioEsencial
  ADD CONSTRAINT FK_TipoServicio_TO_ServicioEsencial
    FOREIGN KEY (id_tipo_servicio)
    REFERENCES TipoServicio (id_tipo_servicio)
GO

ALTER TABLE ServicioEsencial
  ADD CONSTRAINT FK_Distrito_TO_ServicioEsencial
    FOREIGN KEY (id_distrito)
    REFERENCES Distrito (id_distrito)
GO

ALTER TABLE ProyectoHabitacional
  ADD CONSTRAINT FK_EmpresaDesarrolladora_TO_ProyectoHabitacional
    FOREIGN KEY (id_empresa)
    REFERENCES EmpresaDesarrolladora (id_empresa)
GO

ALTER TABLE ProyectoHabitacional
  ADD CONSTRAINT FK_Distrito_TO_ProyectoHabitacional
    FOREIGN KEY (id_distrito)
    REFERENCES Distrito (id_distrito)
GO

ALTER TABLE ProyectoServicio
  ADD CONSTRAINT FK_ProyectoHabitacional_TO_ProyectoServicio
    FOREIGN KEY (id_proyecto)
    REFERENCES ProyectoHabitacional (id_proyecto)
GO

ALTER TABLE ProyectoServicio
  ADD CONSTRAINT FK_ServicioEsencial_TO_ProyectoServicio
    FOREIGN KEY (id_servicio)
    REFERENCES ServicioEsencial (id_servicio)
GO

ALTER TABLE OpcionMovilidad
  ADD CONSTRAINT FK_ProyectoHabitacional_TO_OpcionMovilidad
    FOREIGN KEY (id_proyecto)
    REFERENCES ProyectoHabitacional (id_proyecto)
GO

ALTER TABLE ProyectoSubsidio
  ADD CONSTRAINT FK_ProyectoHabitacional_TO_ProyectoSubsidio
    FOREIGN KEY (id_proyecto)
    REFERENCES ProyectoHabitacional (id_proyecto)
GO

ALTER TABLE ProyectoSubsidio
  ADD CONSTRAINT FK_Subsidio_TO_ProyectoSubsidio
    FOREIGN KEY (id_subsidio)
    REFERENCES Subsidio (id_subsidio)
GO

ALTER TABLE PerfilFinanciero
  ADD CONSTRAINT FK_Usuario_TO_PerfilFinanciero
    FOREIGN KEY (id_usuario)
    REFERENCES Usuario (id_usuario)
GO

ALTER TABLE EvaluacionSubsidio
  ADD CONSTRAINT FK_PerfilFinanciero_TO_EvaluacionSubsidio
    FOREIGN KEY (id_perfil)
    REFERENCES PerfilFinanciero (id_perfil)
GO

ALTER TABLE EvaluacionSubsidio
  ADD CONSTRAINT FK_Subsidio_TO_EvaluacionSubsidio
    FOREIGN KEY (id_subsidio)
    REFERENCES Subsidio (id_subsidio)
GO

ALTER TABLE ComparacionViabilidad
  ADD CONSTRAINT FK_Usuario_TO_ComparacionViabilidad
    FOREIGN KEY (id_usuario)
    REFERENCES Usuario (id_usuario)
GO

ALTER TABLE DetalleComparacion
  ADD CONSTRAINT FK_ComparacionViabilidad_TO_DetalleComparacion
    FOREIGN KEY (id_comparacion)
    REFERENCES ComparacionViabilidad (id_comparacion)
GO

ALTER TABLE DetalleComparacion
  ADD CONSTRAINT FK_ProyectoHabitacional_TO_DetalleComparacion
    FOREIGN KEY (id_proyecto)
    REFERENCES ProyectoHabitacional (id_proyecto)
GO

ALTER TABLE Favorito
  ADD CONSTRAINT FK_Usuario_TO_Favorito
    FOREIGN KEY (id_usuario)
    REFERENCES Usuario (id_usuario)
GO

ALTER TABLE Favorito
  ADD CONSTRAINT FK_ProyectoHabitacional_TO_Favorito
    FOREIGN KEY (id_proyecto)
    REFERENCES ProyectoHabitacional (id_proyecto)
GO

ALTER TABLE [Lead]
  ADD CONSTRAINT FK_Usuario_TO_Lead
    FOREIGN KEY (id_usuario)
    REFERENCES Usuario (id_usuario)
GO

ALTER TABLE [Lead]
  ADD CONSTRAINT FK_ProyectoHabitacional_TO_Lead
    FOREIGN KEY (id_proyecto)
    REFERENCES ProyectoHabitacional (id_proyecto)
GO