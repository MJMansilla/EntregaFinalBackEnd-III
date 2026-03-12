/**
 * Tests funcionales para el Router de Adopciones utilizando SuperTest
 * Endpoints:
 *  - GET  /api/adoptions
 *  - GET  /api/adoptions/:aid
 *  - POST /api/adoptions/:uid/:pid
 */

import { expect } from "chai";
import supertest from "supertest";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

// Establecer entorno de testing antes de importar la app
process.env.NODE_ENV = "test";

import app from "../src/app.js";
import modeloUsuario from "../src/dao/models/User.js";
import modeloMascota from "../src/dao/models/Pet.js";
import modeloAdopcion from "../src/dao/models/Adoption.js";

let servidorMongo;
let requester;

// Datos de prueba
let idUsuarioPrueba;
let idMascotaDisponible;
let idMascotaAdoptada;
let idAdopcionExistente;

//  Configuración inicial y limpieza
before(async () => {
  // Iniciar MongoDB en memoria
  servidorMongo = await MongoMemoryServer.create();
  const uri = servidorMongo.getUri();
  await mongoose.connect(uri);

  // crear un usuario de prueba
  const usuario = await modeloUsuario.create({
    first_name: "Usuario",
    last_name: "Prueba",
    email: "usuario.prueba@adoptme.com",
    password: "contraseñaHasheada123",
    role: "user",
    pets: [],
  });
  idUsuarioPrueba = usuario._id.toString();

  // crear una mascota disponible para adoptar
  const mascota = await modeloMascota.create({
    name: "Firulais",
    specie: "Perro",
    birthDate: new Date("2020-01-15"),
    adopted: false,
  });
  idMascotaDisponible = mascota._id.toString();

  // crear una mascota que ya fue adoptada
  const mascotaAdoptada = await modeloMascota.create({
    name: "Michi",
    specie: "Gato",
    birthDate: new Date("2019-06-20"),
    adopted: true,
    owner: usuario._id,
  });
  idMascotaAdoptada = mascotaAdoptada._id.toString();

  // crear un registro de adopción existente
  const adopcion = await modeloAdopcion.create({
    owner: usuario._id,
    pet: mascotaAdoptada._id,
  });
  idAdopcionExistente = adopcion._id.toString();

  // Inicializar el cliente de SuperTest
  requester = supertest(app);
});

after(async () => {
  // Cerrar conexión y detener el servidor MongoDB
  await mongoose.disconnect();
  await servidorMongo.stop();
});

// Suite de Tests

describe("Router de Adopciones - Tests Funcionales", () => {
  //GET /api/adoptions
  describe("GET /api/adoptions - Obtener todas las adopciones", () => {
    it("Debe retornar status 200 y un arreglo de adopciones", async () => {
      const respuesta = await requester.get("/api/adoptions");

      expect(respuesta.status).to.equal(200);
      expect(respuesta.body).to.have.property("status", "success");
      expect(respuesta.body).to.have.property("payload");
      expect(respuesta.body.payload).to.be.an("array");
    });

    it("Debe retornar al menos una adopción (la creada en los datos semilla)", async () => {
      const respuesta = await requester.get("/api/adoptions");

      expect(respuesta.status).to.equal(200);
      expect(respuesta.body.payload.length).to.be.at.least(1);
    });

    it("Cada adopción debe contener los campos owner y pet", async () => {
      const respuesta = await requester.get("/api/adoptions");

      expect(respuesta.status).to.equal(200);
      const primeraAdopcion = respuesta.body.payload[0];
      expect(primeraAdopcion).to.have.property("owner");
      expect(primeraAdopcion).to.have.property("pet");
    });
  });

  // GET /api/adoptions/:aid
  describe("GET /api/adoptions/:aid - Obtener una adopción por ID", () => {
    it("Debe retornar status 200 y la adopción cuando se provee un ID válido", async () => {
      const respuesta = await requester.get(
        `/api/adoptions/${idAdopcionExistente}`,
      );

      expect(respuesta.status).to.equal(200);
      expect(respuesta.body).to.have.property("status", "success");
      expect(respuesta.body).to.have.property("payload");
      expect(respuesta.body.payload).to.have.property(
        "_id",
        idAdopcionExistente,
      );
    });

    it("Debe retornar status 404 cuando el ID de adopción no existe", async () => {
      const idInexistente = new mongoose.Types.ObjectId().toString();
      const respuesta = await requester.get(`/api/adoptions/${idInexistente}`);

      expect(respuesta.status).to.equal(404);
      expect(respuesta.body).to.have.property("status", "error");
      expect(respuesta.body).to.have.property("error", "Adoption not found");
    });

    it("La adopción retornada debe contener los campos owner y pet correctos", async () => {
      const respuesta = await requester.get(
        `/api/adoptions/${idAdopcionExistente}`,
      );

      expect(respuesta.status).to.equal(200);
      expect(respuesta.body.payload).to.have.property("owner");
      expect(respuesta.body.payload).to.have.property("pet");
    });
  });

  // POST /api/adoptions/:uid/:pid
  describe("POST /api/adoptions/:uid/:pid - Crear una nueva adopción", () => {
    it("Debe retornar status 404 cuando el ID del usuario no existe", async () => {
      const idUsuarioInexistente = new mongoose.Types.ObjectId().toString();
      const respuesta = await requester.post(
        `/api/adoptions/${idUsuarioInexistente}/${idMascotaDisponible}`,
      );

      expect(respuesta.status).to.equal(404);
      expect(respuesta.body).to.have.property("status", "error");
      expect(respuesta.body.error).to.match(/user not found/i);
    });

    it("Debe retornar status 404 cuando el ID de la mascota no existe", async () => {
      const idMascotaInexistente = new mongoose.Types.ObjectId().toString();
      const respuesta = await requester.post(
        `/api/adoptions/${idUsuarioPrueba}/${idMascotaInexistente}`,
      );

      expect(respuesta.status).to.equal(404);
      expect(respuesta.body).to.have.property("status", "error");
      expect(respuesta.body.error).to.match(/pet not found/i);
    });

    it("Debe retornar status 400 cuando la mascota ya fue adoptada", async () => {
      const respuesta = await requester.post(
        `/api/adoptions/${idUsuarioPrueba}/${idMascotaAdoptada}`,
      );

      expect(respuesta.status).to.equal(400);
      expect(respuesta.body).to.have.property("status", "error");
      expect(respuesta.body).to.have.property(
        "error",
        "Pet is already adopted",
      );
    });

    it("Debe retornar status 200 y crear la adopción exitosamente", async () => {
      const respuesta = await requester.post(
        `/api/adoptions/${idUsuarioPrueba}/${idMascotaDisponible}`,
      );

      expect(respuesta.status).to.equal(200);
      expect(respuesta.body).to.have.property("status", "success");
      expect(respuesta.body).to.have.property("message", "Pet adopted");
    });

    it("La mascota debe quedar marcada como adoptada en la base de datos", async () => {
      const mascota = await modeloMascota.findById(idMascotaDisponible);
      expect(mascota.adopted).to.equal(true);
      expect(mascota.owner.toString()).to.equal(idUsuarioPrueba);
    });

    it("La mascota adoptada debe aparecer en el arreglo de mascotas del usuario", async () => {
      const usuario = await modeloUsuario.findById(idUsuarioPrueba);
      const idsMascotas = usuario.pets.map((p) => p._id.toString());
      expect(idsMascotas).to.include(idMascotaDisponible);
    });

    it("Debe crearse un nuevo registro de adopción en la base de datos", async () => {
      const adopcion = await modeloAdopcion.findOne({
        owner: idUsuarioPrueba,
        pet: idMascotaDisponible,
      });
      expect(adopcion).to.not.be.null;
      expect(adopcion.owner.toString()).to.equal(idUsuarioPrueba);
      expect(adopcion.pet.toString()).to.equal(idMascotaDisponible);
    });

    it("Debe retornar status 400 si se intenta adoptar la misma mascota dos veces", async () => {
      // Firulais ya fue adoptado en el test anterior
      const respuesta = await requester.post(
        `/api/adoptions/${idUsuarioPrueba}/${idMascotaDisponible}`,
      );

      expect(respuesta.status).to.equal(400);
      expect(respuesta.body).to.have.property("status", "error");
      expect(respuesta.body).to.have.property(
        "error",
        "Pet is already adopted",
      );
    });
  });
});
