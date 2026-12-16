#!/bin/bash
#SBATCH --job-name=mv-ram-test
#SBATCH --partition=all
#SBATCH --exclude=smith-gpu1,smith-gpu2
#SBATCH --no-requeue
#SBATCH --cpus-per-task=4
#SBATCH --mem=16G
#SBATCH --time=02:00:00
#SBATCH --output=/home/kamil/memory-video/logs/ramulator_selftest_%j.log
# Ramulator 2.1 own validation: smoke + fast latency-throughput (unloaded latency vs timing formula, streaming BW vs peak).
set -uxo pipefail
GCC=/opt/ohpc/pub/compiler/gcc/13.2.0
export LD_LIBRARY_PATH=$GCC/lib64:${LD_LIBRARY_PATH:-}
cd ~/memory-video/ext/ramulator2
PY=~/memory-video/venv/bin/python
$PY -m pytest tests/smoke -q 2>&1 | tail -15
$PY -m pytest tests/latency_throughput/test_fast.py -v -s 2>&1 | tail -80
mkdir -p ~/memory-video/results/ramulator_selftest && cp -r tests/latency_throughput/plots/fast ~/memory-video/results/ramulator_selftest/ 2>/dev/null
