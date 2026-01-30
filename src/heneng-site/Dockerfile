# Stage 1: Build the React app
FROM node:18-alpine AS build
WORKDIR /app
# Leverage caching by installing dependencies first
COPY package.json package-lock.json ./
RUN npm install
# Copy the rest of the application code and build for production
COPY . ./
RUN npm run build

# Stage 2: Production environment
FROM nginx:stable-alpine AS production
# Copy the production build artifacts from the build stage
#COPY ./nginx/default.conf /etc/nginx/conf.d/default.conf
COPY ./default.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html   
# Expose the default NGINX port
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
