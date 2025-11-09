# Usa una imagen base de Node.js
FROM node:22

# Crea el directorio de trabajo dentro del contenedor
WORKDIR /usr/src/app

# Copia los archivos package.json y package-lock.json (si existe)
COPY package*.json ./

# Instala dependencias
RUN npm install

# Copia el resto del código fuente
COPY . .

# Expone el puerto en el que corre tu app (ajusta si no es 5000)
EXPOSE 5000

# Comando para iniciar tu aplicación
CMD ["npm", "start"]
