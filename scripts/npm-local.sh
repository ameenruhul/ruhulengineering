#!/bin/bash
# Use the normal npm installation when available. Fall back to the runtime
# already supplied on the build Mac, without changing the user's shell setup.
set -e
cd "$(dirname "$0")/.."
if command -v npm >/dev/null 2>&1; then exec npm "$@"; fi
runtime_node="/Users/user/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin"
if [ -x "$runtime_node/node" ] && [ -f .tools/npm/package/bin/npm-cli.js ]; then
  export PATH="$runtime_node:$PATH"
  exec node .tools/npm/package/bin/npm-cli.js "$@"
fi
printf '%s\n' 'Install Node.js 22.13+ (or current LTS), including npm, then run npm install.' >&2
exit 1
