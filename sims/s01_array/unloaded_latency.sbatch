#!/bin/bash
#SBATCH --job-name=mv-s01
#SBATCH --partition=all
#SBATCH --exclude=smith-gpu1,smith-gpu2
#SBATCH --no-requeue
#SBATCH --cpus-per-task=4
#SBATCH --mem=8G
#SBATCH --time=01:00:00
#SBATCH --output=/home/kamil/memory-video/logs/s01_unloaded_%j.log
# S01: Ramulator 2.1 (38c51d4) unloaded random-read latency per standard vs (nRP+nRCD+nCL)*tCK, refresh off.
# Uses the repo's own fast latency-throughput test; full stdout kept (the S00 self-test log was truncated).
set -uo pipefail
export LD_LIBRARY_PATH=/opt/ohpc/pub/compiler/gcc/13.2.0/lib64:${LD_LIBRARY_PATH:-}
cd ~/memory-video/ext/ramulator2
echo "ramulator2 commit 38c51d4 (git not on compute node)"
~/memory-video/venv/bin/python -m pytest tests/latency_throughput/test_fast.py -v -s -p no:cacheprovider 2>&1 \
  | grep -v LatencyThroughputTrace > ~/memory-video/results/s01_array_unloaded.txt
grep -E "Results|Expected|Measured =|Deviation" ~/memory-video/results/s01_array_unloaded.txt
