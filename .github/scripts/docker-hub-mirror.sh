#!/usr/bin/env bash
# Point this runner's Docker daemon at Google's public mirror of Docker Hub.
# Docker Hub rate-limits anonymous pulls from shared runner IPs.
# The daemon tries the mirror first for docker.io images, including the base
# images and `# syntax` frontends of `docker build`, and falls back to Docker
# Hub when the mirror is down or does not hold an image.
#
# GitHub-hosted runners only: it needs sudo. It restarts Docker, which kills
# running containers, so call it before starting any. A buildx docker-container
# builder ignores the daemon's mirrors and needs its own buildkitd config.
set -euo pipefail

sudo mkdir -p /etc/docker
if [ -s /etc/docker/daemon.json ]; then
  sudo jq '. + {"registry-mirrors": ["https://mirror.gcr.io"]}' /etc/docker/daemon.json | sudo tee /etc/docker/daemon.json.new >/dev/null
  sudo mv /etc/docker/daemon.json.new /etc/docker/daemon.json
else
  echo '{"registry-mirrors": ["https://mirror.gcr.io"]}' | sudo tee /etc/docker/daemon.json >/dev/null
fi
sudo systemctl restart docker
docker info --format '{{.RegistryConfig.Mirrors}}'
