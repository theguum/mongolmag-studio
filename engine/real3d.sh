#!/bin/bash
# real3d.sh <scene.py> <out> [...]: runs engine/real3d.py; the first time it puts Blender (free, from PyPI) into engine/.blender
cd "$(dirname "$0")/.." || exit 1
B=engine/.blender
if [ ! -x $B/bin/python ] || ! $B/bin/python -c "import bpy" 2>/dev/null; then
  python3 -m venv $B && $B/bin/pip install -q --no-input --disable-pip-version-check bpy==5.3.1 || exit 1
fi
$B/bin/python engine/real3d.py "$@" 2>&1 | grep -v "^Fra:\|^$\|CUEW\|Saved:\|DeprecationWarning\|use_nodes\|^[0-9:.]* *| *INFO"
exit ${PIPESTATUS[0]}
