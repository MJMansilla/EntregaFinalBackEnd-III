import { Router } from 'express';
import sessionsController from '../controllers/sessions.controller.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Sesiones
 *   description: Endpoints de autenticación y gestión de sesiones
 */

/**
 * @swagger
 * /api/sessions/register:
 *   post:
 *     summary: Registrar un nuevo usuario
 *     description: Crea una nueva cuenta de usuario en el sistema con los datos provistos.
 *     tags: [Sesiones]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UsuarioInput'
 *     responses:
 *       200:
 *         description: Usuario registrado exitosamente. Retorna el ID del nuevo usuario.
 *       400:
 *         description: Valores incompletos o el usuario ya existe
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 */
router.post('/register', sessionsController.register);

/**
 * @swagger
 * /api/sessions/login:
 *   post:
 *     summary: Iniciar sesión
 *     description: Autentica al usuario con email y contraseña. Si las credenciales son correctas, establece una cookie JWT (`coderCookie`).
 *     tags: [Sesiones]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: juan.perez@ejemplo.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: miContraseña123
 *     responses:
 *       200:
 *         description: Sesión iniciada exitosamente (establece la cookie coderCookie)
 *       400:
 *         description: Valores incompletos o contraseña incorrecta
 *       404:
 *         description: El usuario no existe
 */
router.post('/login', sessionsController.login);

/**
 * @swagger
 * /api/sessions/current:
 *   get:
 *     summary: Obtener el usuario autenticado actual
 *     description: Verifica la cookie JWT (`coderCookie`) y retorna los datos del usuario autenticado.
 *     tags: [Sesiones]
 *     responses:
 *       200:
 *         description: Datos del usuario actual obtenidos desde el token JWT
 *       401:
 *         description: No autenticado o token inválido
 */
router.get('/current', sessionsController.current);

/**
 * @swagger
 * /api/sessions/unprotectedLogin:
 *   get:
 *     summary: Login sin protección (solo para pruebas)
 *     description: Endpoint de login no protegido utilizado para propósitos de testing. No se recomienda en producción.
 *     tags: [Sesiones]
 *     responses:
 *       200:
 *         description: Sesión iniciada con cookie sin protección
 */
router.get('/unprotectedLogin', sessionsController.unprotectedLogin);

/**
 * @swagger
 * /api/sessions/unprotectedCurrent:
 *   get:
 *     summary: Obtener usuario desde cookie sin protección
 *     description: Retorna los datos del usuario almacenados en la cookie sin protección. Solo para propósitos de testing.
 *     tags: [Sesiones]
 *     responses:
 *       200:
 *         description: Datos del usuario obtenidos desde la cookie sin protección
 */
router.get('/unprotectedCurrent', sessionsController.unprotectedCurrent);

export default router;
