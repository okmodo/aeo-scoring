---
type: index
status: snapshot
last_verified: 2026-11-30
sources:
  - "https://github.com/okmodo/aeo-scoring"
  - "https://github.com/okmodo/aeo-scoring/pulls"
  - "https://github.com/okmodo/aeo-scoring/actions"
---

# GitHub snapshot

GitHub repository capture began 2026-11-30 18:47 PST. A focused refresh verified the branch, PR, Actions, and deployment records at 2026-11-30 19:22 PST. Default branch `main` was [`9cf56bdbef4e`](https://github.com/okmodo/aeo-scoring/commit/9cf56bdbef4ef71a2a6872d692016a6e6dfba814). Other coverage rows retain their original capture.

- [[06 GitHub/PR 87 Production Release|PR #87 production release]]
- [[06 GitHub/Repository Settings|Repository Settings]]
- [[06 GitHub/Pull Request Index|Pull Request Index]]
- [[06 GitHub/Labels and Milestones|Labels and Milestones]]
- [[06 GitHub/Git References|Git References]]
- [[06 GitHub/Actions Workflow Runs|Actions Workflow Runs]]
- [[06 GitHub/GitHub Deployment Records|GitHub Deployment Records]]

## Import coverage

| Surface | Observed | Coverage |
| --- | --- | --- |
| Repository metadata and topics | 19 settings fields and 4 topics | Complete for queried fields |
| Open and closed PRs | 87 total, 79 merged | Paginated REST |
| Standalone issues | 0 | Paginated REST, filtering out PRs |
| Conversation and inline review comments | 1 conversation, 0 inline | Paginated repository-wide REST; bodies remain at source |
| Review submissions | 2 | Paginated for every imported PR |
| Labels and milestones | 10 labels, 0 milestones | Paginated REST |
| Branches, tags and releases | 92 branches, 0 tags, 0 releases | Paginated REST; pinned first-parent main history also indexed |
| Workflows, runs and jobs | 3 workflows, 192 runs, 211 jobs | Paginated REST, including available job attempts |
| Deployments and statuses | 11 deployments, 55 statuses | Paginated REST for available records |
| Rules, main protection and environments | 0 rulesets and 1 environment | Read legacy protection and environment branch policy |
| Project boards | Unavailable | GitHub requires read:project; board names, items and fields are unverified |
| Discussions | Disabled | Repository setting returned has_discussions=false |
| Wiki | Enabled, Git remote unavailable | The authenticated wiki Git endpoint returned repository not found; page count and revisions are unverified |
| Unavailable or excluded data | See source links | Deleted/expired records, private organization or project metadata, raw job logs and artifacts, credentials, environment variable values and provider state |

Records use repository plus PR number, commit SHA, run ID, job ID or deployment ID. Source links carry exact GitHub identity. PR bodies, raw comments, review text and artifacts remain at their original URLs. The two visible review submissions document CI gate findings and their remediation on PR #1. The single conversation comment is a Pages deployment bot notice on PR #36. Durable project decisions live in [[05 Decisions/Decisions|Decisions]]. This import is a dated snapshot, with no recurring job or write access involved.

To refresh, read the current default-branch head, paginate the same repository list endpoints, update keyed records, and compare coverage and access before replacing the snapshot date. Refresh time and missing surfaces belong here.

[[Start Here]]
