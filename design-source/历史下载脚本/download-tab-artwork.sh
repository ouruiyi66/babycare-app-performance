#!/bin/sh
set -eu
cd "$(dirname "$0")"
curl -fLsS 'https://www.figma.com/api/mcp/asset/bd849389-54ea-4619-b118-3438aba171f6.png' -o 'assets/scene-bg-source.png'
curl -fLsS 'https://www.figma.com/api/mcp/asset/12ed31cd-d4cf-42b9-b61d-5030ba9362d5.png' -o 'assets/profile-bg-source.png'
curl -fLsS 'https://www.figma.com/api/mcp/asset/621b60b0-cf0b-44cd-9b42-82b8d6075eb6.png' -o 'assets/membership-bg-source.png'
