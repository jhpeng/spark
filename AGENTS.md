# Spark — agent guides

The agent rules for this repository live in the private repository `jhpeng/my-skills`, under `spark/`, cloned into `.agents/my-skills` (ignored by Git here).

At the start of every task, sync the clone to the latest `origin/main` from the Spark root:

```sh
[ -d .agents/my-skills ] || git clone git@github.com:jhpeng/my-skills.git .agents/my-skills
git -C .agents/my-skills pull --ff-only
```

If either command fails, report the error to the user before working; every task here depends on those rules. Then read [.agents/my-skills/spark/AGENTS.md](.agents/my-skills/spark/AGENTS.md), the rule index; it routes to each domain guide and says how to change them.
