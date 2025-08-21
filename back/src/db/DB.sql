CREATE DATABASE futbol_equipos;
USE futbol_equipos;

CREATE TABLE equipos(
    id_equipo INT AUTO_INCREMENT PRIMARY KEY,
    nombre_equipo VARCHAR(100) NOT NULL
);

-- Insert - POST
insert into equipos (nombre_equipo)
values
("Alemania"),
("Holanda"),
("suecia"),
("Francia"),
("Noruega");

-- select - GET
select * From equipos;