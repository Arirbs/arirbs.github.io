#!/usr/bin/env bash
set -euo pipefail

gitleaks git --redact --log-opts=--all .
gitleaks git --redact --staged .
