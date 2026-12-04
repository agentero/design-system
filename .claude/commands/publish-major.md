Trigger a major version publish of @agentero/design-system.

1. Run `gh workflow run publish.yml --ref master -f bump=major` to trigger a major publish.
2. Wait for the workflow to start, then run `gh run list --workflow=publish.yml --event=workflow_dispatch --limit=1` to get the run ID.
3. Show the user the run URL so they can monitor it.
