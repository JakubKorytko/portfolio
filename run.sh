#!/bin/bash

source ./validate_port.sh
validate_port "$1" || exit 1

docker build \
  --build-arg PORT="$1" \
  --build-arg NODE_ENV=production \
  -t portfolio . || exit 1

# A stopped container keeps its name, so remove it before starting a new one.
docker rm -f portfolio >/dev/null 2>&1

# A network of its own keeps the site apart from the other containers on the host.
docker network inspect portfolio >/dev/null 2>&1 || docker network create portfolio >/dev/null || exit 1

docker run \
  --restart unless-stopped \
  --name portfolio \
  --network portfolio \
  --cap-drop ALL \
  --security-opt no-new-privileges \
  --memory="256m" \
  --cpus="0.5" \
  --pids-limit=100 \
  -e PORT="$1" \
  -e NODE_ENV=production \
  -p "127.0.0.1:$1:$1" \
  -d \
  portfolio