import { Router } from 'express';
import adoptionsController from '../controllers/adoptions.controller.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Adopciones
 *   description: Endpoints para la gestión de adopciones de mascotas
 */

/**
 * @swagger
 * /api/adoptions:
 *   get:
 *     summary: Obtener todas las adopciones
 *     description: Retorna la lista completa de registros de adopción del sistema.
 *     tags: [Adopciones]
 *     responses:
 *       200:
 *         description: Lista de adopciones obtenida exitosamente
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
 *                     $ref: '#/components/schemas/Adopcion'
 */
router.get('/', adoptionsController.getAllAdoptions);

/**
 * @swagger
 * /api/adoptions/{aid}:
 *   get:
 *     summary: Obtener una adopción por ID
 *     description: Retorna el detalle de un registro de adopción específico.
 *     tags: [Adopciones]
 *     parameters:
 *       - in: path
 *         name: aid
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId de MongoDB del registro de adopción
 *         example: 64a7b2c3d4e5f6a7b8c9d0e3
 *     responses:
 *       200:
 *         description: Registro de adopción obtenido exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 payload:
 *                   $ref: '#/components/schemas/Adopcion'
 *       404:
 *         description: Adopción no encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               status: error
 *               error: Adoption not found
 */
router.get('/:aid', adoptionsController.getAdoption);

/**
 * @swagger
 * /api/adoptions/{uid}/{pid}:
 *   post:
 *     summary: Registrar una nueva adopción
 *     description: >
 *       Registra la adopción de una mascota asociándola a un usuario.
 *       La mascota no debe estar adoptada previamente. Al completarse con éxito,
 *       el campo `adopted` de la mascota se establece en `true` y su `owner`
 *       se asigna al usuario correspondiente.
 *     tags: [Adopciones]
 *     parameters:
 *       - in: path
 *         name: uid
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId de MongoDB del usuario que adopta
 *         example: 64a7b2c3d4e5f6a7b8c9d0e1
 *       - in: path
 *         name: pid
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId de MongoDB de la mascota a adoptar
 *         example: 64a7b2c3d4e5f6a7b8c9d0e2
 *     responses:
 *       200:
 *         description: Mascota adoptada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: Pet adopted
 *       400:
 *         description: La mascota ya fue adoptada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               status: error
 *               error: Pet is already adopted
 *       404:
 *         description: Usuario o mascota no encontrados
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             examples:
 *               usuarioNoEncontrado:
 *                 summary: Usuario no existe
 *                 value:
 *                   status: error
 *                   error: user Not found
 *               mascotaNoEncontrada:
 *                 summary: Mascota no existe
 *                 value:
 *                   status: error
 *                   error: Pet not found
 */
router.post('/:uid/:pid', adoptionsController.createAdoption);

export default router;
