# Etapa 1: Construcción ─
FROM node:18-alpine AS builder

# Establecer directorio de trabajo
WORKDIR /app

# Copiar los manifiestos de dependencias
COPY package*.json ./

# Instalar solo las dependencias de producción
RUN npm ci --omit=dev

#  Etapa 2: Imagen de producción
FROM node:18-alpine

# Establecer directorio de trabajo
WORKDIR /app

# Crear un usuario sin privilegios de root por seguridad
RUN addgroup -S grupoapp && adduser -S usuarioapp -G grupoapp

# Copiar los node_modules instalados desde la etapa de construcción
COPY --from=builder /app/node_modules ./node_modules

# Copiar el código fuente de la aplicación
COPY src/ ./src/
COPY package.json ./

# Crear directorio para las imágenes de mascotas subidas
RUN mkdir -p ./src/public/img

# Asignar permisos correctos al usuario sin privilegios
RUN chown -R usuarioapp:grupoapp /app

# Cambiar al usuario sin privilegios de root
USER usuarioapp

# Exponer el puerto de la aplicación
EXPOSE 8080

# Variables de entorno por defecto
ENV PORT=8080
ENV NODE_ENV=production

# Verificación de salud del contenedor
HEALTHCHECK --interval=30s --timeout=10s --start-period=15s --retries=3 \
  CMD wget -qO- http://localhost:8080/api/docs || exit 1

# Comando para iniciar la aplicación
CMD ["node", "src/app.js"]
