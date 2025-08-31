FROM node:18.13.0-alpine as build

WORKDIR /pois-service-template

COPY "package.json" "package-lock.json*" ./
RUN npm install

COPY . .
RUN npm run build --prod

EXPOSE 3007

CMD ["npm", "run", "start:prod"]