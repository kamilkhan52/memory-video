#!/bin/bash
#SBATCH --job-name=mv-ram-build
#SBATCH --partition=all
#SBATCH --exclude=smith-gpu1,smith-gpu2
#SBATCH --no-requeue
#SBATCH --cpus-per-task=8
#SBATCH --mem=16G
#SBATCH --time=01:00:00
#SBATCH --output=/home/kamil/memory-video/logs/build_ramulator_%j.log
# Build Ramulator 2.1 (CMU-SAFARI, pinned commit) with Python bindings into ~/memory-video/ext/ramulator2.
set -euxo pipefail
GCC=/opt/ohpc/pub/compiler/gcc/13.2.0
export PATH=$GCC/bin:$PATH LD_LIBRARY_PATH=$GCC/lib64:${LD_LIBRARY_PATH:-}
export CC=$GCC/bin/gcc CXX=$GCC/bin/g++
module load cmake/3.24.2
# Clone and cmake configure run on the login node (compute nodes have no git); this job only compiles.
cd ~/memory-video/ext/ramulator2/build
make -j8
cd .. && ../../venv/bin/pip install -q -e .
cd ~/memory-video && venv/bin/python -c "import ramulator; print('ramulator ok', ramulator.__file__)"
