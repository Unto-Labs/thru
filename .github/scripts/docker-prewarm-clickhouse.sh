#!/usr/bin/env bash
# Prewarm the ClickHouse image's 800 MB /usr/bin/clickhouse binary.
#
# A fresh EC2 runner restores its root volume lazily from the AMI snapshot, so
# the first reads of the image in the runner's containerd store run at
# cold-disk speed. ClickHouse reads its binary many times while starting: the
# image entrypoint runs `clickhouse extract-from-config` about a dozen times,
# then a temporary server and the real server each hash the whole executable.
# That puts ClickHouse at 39-101 s to healthy on viper runners vs about 27 s on
# physical runners. Reading the binary once ahead of time warms the volume.
# On runners that do not have the image locally (the physical fullnode runners,
# whose guests are wiped), the workflow pulls it in a later step, so a prewarm
# there would only start a competing pull; it is skipped.
# The read runs detached and never fails the job.
set -euo pipefail

if [[ $# -gt 1 ]]; then
  echo "usage: $0 [compose-dir]" >&2
  exit 2
fi

compose_dir="${1:-contrib/docker}"
log="${RUNNER_TEMP:-/tmp}/clickhouse-prewarm.log"

image="$(docker compose -f "$compose_dir/docker-compose.clickhouse.yaml" config --images 2>/dev/null | head -n 1 || true)"
if [[ -z "$image" ]]; then
  echo "Could not resolve the ClickHouse image from $compose_dir; skipping the prewarm" >&2
  exit 0
fi

if ! docker image inspect "$image" > /dev/null 2>&1; then
  echo "ClickHouse image $image is not present locally; skipping the prewarm" >&2
  exit 0
fi

echo "Reading /usr/bin/clickhouse from $image in the background; log: $log"
# shellcheck disable=SC2016 # expanded by the container's shell
nohup docker run --rm --entrypoint sh "$image" -c '
  start=$(date +%s)
  cat /usr/bin/clickhouse > /dev/null
  end=$(date +%s)
  echo "read $(stat -c %s /usr/bin/clickhouse) bytes in $((end - start)) s"
' > "$log" 2>&1 < /dev/null &
