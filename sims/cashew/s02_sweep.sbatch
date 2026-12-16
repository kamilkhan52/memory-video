#!/bin/bash
#SBATCH --job-name=mv-s02
#SBATCH --partition=all
#SBATCH --exclude=smith-gpu1,smith-gpu2
#SBATCH --no-requeue
#SBATCH --cpus-per-task=4
#SBATCH --mem=8G
#SBATCH --time=02:00:00
#SBATCH --output=/home/kamil/memory-video/logs/s02_%j.log
# S02 efficiency sweep (results/s02_efficiency/raw/*.json; finished points are skipped on rerun).
export LD_LIBRARY_PATH=/opt/ohpc/pub/compiler/gcc/13.2.0/lib64:${LD_LIBRARY_PATH:-}
cd ~/memory-video && venv/bin/python sims/s02_efficiency/sweep.py --jobs 4
