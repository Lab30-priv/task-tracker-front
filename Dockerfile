FROM nginx:alpine

COPY dist/* /usr/share/nginx/html/task-manager

EXPOSE 80