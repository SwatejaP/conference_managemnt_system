FROM nginx:alpine
COPY microservices/micro-docker/gateway.conf /etc/nginx/nginx.conf
EXPOSE 80
