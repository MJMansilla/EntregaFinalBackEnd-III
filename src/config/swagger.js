import swaggerJsDoc from 'swagger-jsdoc';

const opcionesSwagger = {
  definition: {
    openapi: '3.0.1',
    info: {
      title: 'AdoptMe API',
      description: 'Documentación de la API para la plataforma de adopción de mascotas AdoptMe. Permite gestionar usuarios, mascotas, sesiones y adopciones.',
      version: '1.0.0',
      contact: {
        name: 'Soporte AdoptMe',
        email: 'soporte@adoptme.com',
      },
    },
    servers: [
      {
        url: 'http://localhost:8080',
        description: 'Servidor de desarrollo',
      },
    ],
    components: {
      schemas: {
        Usuario: {
          type: 'object',
          properties: {
            _id: {
              type: 'string',
              description: 'ObjectId generado automáticamente por MongoDB',
              example: '64a7b2c3d4e5f6a7b8c9d0e1',
            },
            first_name: {
              type: 'string',
              description: 'Nombre del usuario',
              example: 'Juan',
            },
            last_name: {
              type: 'string',
              description: 'Apellido del usuario',
              example: 'Pérez',
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Correo electrónico único',
              example: 'juan.perez@ejemplo.com',
            },
            role: {
              type: 'string',
              enum: ['user', 'admin'],
              description: 'Rol del usuario',
              example: 'user',
            },
            pets: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  _id: {
                    type: 'string',
                    example: '64a7b2c3d4e5f6a7b8c9d0e2',
                  },
                },
              },
              description: 'Lista de IDs de mascotas adoptadas por el usuario',
            },
          },
        },
        UsuarioInput: {
          type: 'object',
          required: ['first_name', 'last_name', 'email', 'password'],
          properties: {
            first_name: {
              type: 'string',
              example: 'Juan',
            },
            last_name: {
              type: 'string',
              example: 'Pérez',
            },
            email: {
              type: 'string',
              format: 'email',
              example: 'juan.perez@ejemplo.com',
            },
            password: {
              type: 'string',
              format: 'password',
              example: 'miContraseñaSegura123',
            },
          },
        },
        UsuarioActualizar: {
          type: 'object',
          properties: {
            first_name: {
              type: 'string',
              example: 'María',
            },
            last_name: {
              type: 'string',
              example: 'González',
            },
            email: {
              type: 'string',
              format: 'email',
              example: 'maria.gonzalez@ejemplo.com',
            },
          },
        },
        Mascota: {
          type: 'object',
          properties: {
            _id: {
              type: 'string',
              example: '64a7b2c3d4e5f6a7b8c9d0e2',
            },
            name: {
              type: 'string',
              example: 'Firulais',
            },
            specie: {
              type: 'string',
              example: 'Perro',
            },
            birthDate: {
              type: 'string',
              format: 'date',
              example: '2020-05-15',
            },
            adopted: {
              type: 'boolean',
              example: false,
            },
            owner: {
              type: 'string',
              description: 'ObjectId del usuario dueño de la mascota',
              example: '64a7b2c3d4e5f6a7b8c9d0e1',
            },
            image: {
              type: 'string',
              example: '/public/img/mascota.jpg',
            },
          },
        },
        Adopcion: {
          type: 'object',
          properties: {
            _id: {
              type: 'string',
              example: '64a7b2c3d4e5f6a7b8c9d0e3',
            },
            owner: {
              type: 'string',
              description: 'ObjectId del usuario que adoptó',
              example: '64a7b2c3d4e5f6a7b8c9d0e1',
            },
            pet: {
              type: 'string',
              description: 'ObjectId de la mascota adoptada',
              example: '64a7b2c3d4e5f6a7b8c9d0e2',
            },
          },
        },
        RespuestaExito: {
          type: 'object',
          properties: {
            status: {
              type: 'string',
              example: 'success',
            },
            payload: {
              type: 'object',
            },
          },
        },
        RespuestaError: {
          type: 'object',
          properties: {
            status: {
              type: 'string',
              example: 'error',
            },
            error: {
              type: 'string',
              example: 'Descripción del error',
            },
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.js'],
};

const specs = swaggerJsDoc(opcionesSwagger);

export default specs;
