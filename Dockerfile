FROM nginx:stable-alpine
COPY . /usr/share/nginx/html
RUN mv /usr/share/nginx/html/docker/start.sh /start.sh && rm -rf /usr/share/nginx/html/docker && chmod 755 /start.sh
EXPOSE 80
ENTRYPOINT ["/bin/sh", "/start.sh"]
