# DevOps / infrastructure: cheap ways to get the answer

Rule: ask for the field, not the object. Every tool here can filter at the source.

## Kubernetes
- What is unhealthy: `kubectl get pods -A --no-headers | grep -vE 'Running|Completed'`. Not: `get pods -A -o yaml`.
- Why a pod fails: `kubectl get events -n <ns> --sort-by=.lastTimestamp | tail -15`. Not: `kubectl describe pod` (very long).
- Logs: `kubectl logs <pod> --tail=50 --since=10m` (crashed: add `--previous`). Not: logs without `--tail`.
- One field: `-o jsonpath='{.spec.template.spec.containers[*].image}'` or `-o custom-columns=...`. Not: `-o yaml` then reading it.
- Rollout: `kubectl rollout status deploy/<name> --timeout=60s`. Not: watching pods.

## Docker / Compose
- Logs: `docker logs --tail 50 <c>`, `docker compose logs --tail=50 <service>` (never all services).
- Builds: `scripts/kb-run.sh -- docker build -t x .` The layer output is noise; only the failing step matters.
- State: `docker ps --format '{{.Names}}\t{{.Status}}'`, `docker inspect -f '{{.State.Health.Status}}' <c>`.

## Terraform / OpenTofu
- `terraform plan -no-color -out=tfplan >/dev/null && terraform show -no-color tfplan | grep -E '^\s*# |^Plan:'` gives the list of resources that change. Read the full diff only for the resource in question.
- Or structured: `terraform show -json tfplan | jq -r '.resource_changes[] | select(.change.actions != ["no-op"]) | "\(.change.actions | join(",")) \(.address)"'`.
- Never read `*.tfstate`. Use `terraform state list | grep <x>` and `terraform state show <addr>`.

## CI/CD
- GitHub Actions: `gh run list -L 5`, then `gh run view <id> --log-failed | tail -60`.
- GitLab: job trace tail only (`... | tail -80`), plus `grep -nE 'ERROR|error:|failed' | head`.
- Any other system: save the log to a file, then `grep -n` + a line range. A cheap subagent returns failing step + exact error line + cause, max 5 lines.

## Servers
- `journalctl -u <svc> -n 50 --no-pager` (add `-p err` for errors only).
- Nginx/Apache access logs: aggregate, do not read: `awk '{print $9}' access.log | sort | uniq -c | sort -rn | head`.
- Disk/memory: `df -h | grep -vE 'tmpfs|loop'`, `free -m`, `ps aux --sort=-%mem | head -8`.
- Over SSH, run ONE combined command per connection, not many round trips.

## Cloud CLIs
- AWS: always `--query '<JMESPath>' --output text` (or `table`), plus `--max-items`.
- gcloud: `--format='value(name,status)'` and `--limit`.
- az: `--query` + `-o tsv`.

## Never read whole
`*.tfstate`, Helm rendered output (`helm template` -> grep the kind/name), `kubectl ... -o yaml` of whole namespaces, full CI logs, lock files, large generated YAML/JSON (use `yq`/`jq`).

## Safety (costs more than tokens)
Read-only commands may run freely. Ask before anything that changes real infrastructure: `apply`, `delete`, `scale`, `rollout restart`, DNS, firewall, secrets. Never print secret values; check presence with `kubectl get secret <s> -o jsonpath='{.data}' | jq 'keys'`.

## Worth turning into a tool (see tool-builder.md)
Cluster health summary, "failing step of the last pipeline", plan-change summary, per-service error summary from logs.
