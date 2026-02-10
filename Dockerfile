# 1. Imagen base con Node
FROM node:18-alpine

# 2. Directorio de trabajo dentro del contenedor
WORKDIR /app

# 3. Copiar package.json y package-lock.json
COPY package*.json ./

# 4. Instalar dependencias
RUN npm install

# 5. Copiar todo el proyecto
COPY . .

# 6. Construir la aplicación
RUN npm run build

# 7. Instalar servidor para producción
RUN npm install -g serve

# 8. Exponer el puerto
EXPOSE 5173

# 9. Comando para ejecutar la app
CMD ["serve", "-s", "dist", "-l", "5173"]
