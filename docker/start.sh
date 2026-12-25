#!/bin/sh
set -e
root=/usr/share/nginx/html
home=""
if [ -n "$ITEM" ]; then
  case "$ITEM" in *[!a-z0-9/-]*) echo "Not a product name: $ITEM" >&2; exit 1;; esac
  for page in item.html song.mp3; do
    if [ -f "$root/$ITEM/$page" ]; then home="location = / { return 302 /$ITEM/$page; }"; break; fi
  done
  if [ -z "$home" ]; then echo "No product called $ITEM" >&2; exit 1; fi
fi
cat > /etc/nginx/conf.d/default.conf <<END
server {
  listen 80;
  root $root;
  absolute_redirect off;
  $home
  location / { index index.html; }
}
END
exec nginx -g "daemon off;"
