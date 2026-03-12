import { Router } from 'express';
import petsController from '../controllers/pets.controller.js';
import uploader from '../utils/uploader.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Mascotas
 *   description: Endpoints para la gestión de mascotas
 */

/**
 * @swagger
 * /api/pets:
 *   get:
 *     summary: Obtener todas las mascotas
 *     description: Retorna la lista completa de mascotas registradas en el sistema.
 *     tags: [Mascotas]
 *     responses:
 *       200:
 *         description: Lista de mascotas obtenida exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 payload:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Mascota'
 */
router.get('/', petsController.getAllPets);

/**
 * @swagger
 * /api/pets:
 *   post:
 *     summary: Crear una nueva mascota
 *     description: Registra una nueva mascota en el sistema sin imagen.
 *     tags: [Mascotas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, specie, birthDate]
 *             properties:
 *               name:
 *                 type: string
 *                 description: Nombre de la mascota
 *                 example: Firulais
 *               specie:
 *                 type: string
 *                 description: Especie de la mascota
 *                 example: Perro
 *               birthDate:
 *                 type: string
 *                 description: Fecha de nacimiento
 *                 example: 2020-01-15
 *     responses:
 *       200:
 *         description: Mascota creada exitosamente
 *       400:
 *         description: Valores incompletos en el cuerpo de la solicitud
 */
router.post('/', petsController.createPet);

/**
 * @swagger
 * /api/pets/withimage:
 *   post:
 *     summary: Crear una nueva mascota con imagen
 *     description: Registra una nueva mascota incluyendo la carga de una imagen mediante multipart/form-data.
 *     tags: [Mascotas]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [name, specie, birthDate, image]
 *             properties:
 *               name:
 *                 type: string
 *                 description: Nombre de la mascota
 *               specie:
 *                 type: string
 *                 description: Especie de la mascota
 *               birthDate:
 *                 type: string
 *                 description: Fecha de nacimiento
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: Imagen de la mascota
 *     responses:
 *       200:
 *         description: Mascota creada con imagen exitosamente
 *       400:
 *         description: Valores incompletos en la solicitud
 */
router.post('/withimage', uploader.single('image'), petsController.createPetWithImage);

/**
 * @swagger
 * /api/pets/{pid}:
 *   put:
 *     summary: Actualizar una mascota por ID
 *     description: Actualiza los datos de una mascota existente.
 *     tags: [Mascotas]
 *     parameters:
 *       - in: path
 *         name: pid
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId de MongoDB de la mascota a actualizar
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Mascota'
 *     responses:
 *       200:
 *         description: Mascota actualizada exitosamente
 */
router.put('/:pid', petsController.updatePet);

/**
 * @swagger
 * /api/pets/{pid}:
 *   delete:
 *     summary: Eliminar una mascota por ID
 *     description: Elimina permanentemente una mascota del sistema.
 *     tags: [Mascotas]
 *     parameters:
 *       - in: path
 *         name: pid
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId de MongoDB de la mascota a eliminar
 *     responses:
 *       200:
 *         description: Mascota eliminada exitosamente
 */
router.delete('/:pid', petsController.deletePet);

export default router;
