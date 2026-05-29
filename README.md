# API Plataforma de Ventas

## Evidencia

GA7-220501096-AA5-EV03. Diseño y desarrollo de servicios web – proyecto.

## Autor

Jorge Iván Fontalvo

## Descripción

La API Plataforma de Ventas fue desarrollada utilizando Node.js y Express.js. Su objetivo es gestionar información relacionada con usuarios, productos y ventas mediante servicios web REST.

## Tecnologías utilizadas

* Node.js
* Express.js
* Git
* GitHub

## Instalación

1. Clonar el repositorio.
2. Ejecutar:

npm install

3. Iniciar el servidor:

node app.js

## URL Base

http://localhost:3000

## Servicios disponibles

### Usuarios

#### Obtener usuarios

GET /api/usuarios

Respuesta:

{
"mensaje": "Lista de usuarios"
}

#### Crear usuario

POST /api/usuarios

Respuesta:

{
"mensaje": "Usuario creado"
}

### Productos

#### Obtener productos

GET /api/productos

Respuesta:

{
"mensaje": "Lista de productos"
}

#### Crear producto

POST /api/productos

Respuesta:

{
"mensaje": "Producto creado"
}

### Ventas

#### Obtener ventas

GET /api/ventas

Respuesta:

{
"mensaje": "Lista de ventas"
}

#### Registrar venta

POST /api/ventas

Respuesta:

{
"mensaje": "Venta registrada"
}

## Repositorio GitHub

https://github.com/iv333jx/ProyectoAP1
