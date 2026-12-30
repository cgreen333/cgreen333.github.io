# AccessFlow

A learning project based on a common service-desk process: temporary application access with manager approval, policy enforcement, recovery, and expiry.

**Current milestone:** runnable local workflow with a persistent SQLite database and a simulated identity provider. ServiceNow REST adapter has mocked contract tests. No real ServiceNow connection or identity provisioning has been tested. This is not yet a deployed business system.

## Start here

Install Node.js 24 or later. In this directory:

```sh
npm test
npm run demo
```

No npm packages, API keys, or ServiceNow account are needed for the demo. The demo runs in memory and advances a test clock to demonstrate expiry immediately.

For persistent requests:

```sh
node cli.js request REQ-001 8 "Need reports for the operations review"
node cli.js approve REQ-001
node cli.js fail-next REQ-001 1
node cli.js tick
node cli.js show REQ-001
node cli.js tick
node cli.js show REQ-001
```

The first tick records a retry; the second grants simulated access. Repeating ticks cannot create another grant. Run `tick` again after expiry to revoke. There is no background scheduler yet. SQLite survives restarts in `accessflow.db`; do not commit that file.

To demonstrate rejection use a fresh ID after the previous request is resolved, then `node cli.js deny ID`. To demonstrate manual recovery, inject three failures before ticking three times, inspect `manual_review`, then run `node cli.js retry ID` and tick again.

## What you are learning

- `engine.js`: policy, state transitions, transactions, idempotency, approval checks, audit events, expiry.
- `cli.js`: a trusted local operator interface. Persona arguments simulate users; they are **not authentication**. Do not expose this CLI through a public HTTP endpoint.
- `servicenow.js`: a server-side custom-table REST client using an OAuth token from local configuration. It reads one record and can only write `u_automation_state`. It is not wired to the workflow yet.
- Tests: duplicates/conflicting replays, authorization, denial, unsupported requests, retries, manual recovery, expiry, restart persistence, and mocked REST requests.

## Policy for version one

| Item | Value |
| --- | --- |
| App | Analytics Viewer (`analytics-viewer`) |
| Employee | Alex, `alex@example.test`, Operations |
| Approver | Morgan, `morgan@example.test`, from the trusted directory |
| Duration | 1–24 whole hours, beginning when access is granted |
| Business reason | 10–500 characters |
| Concurrent requests | One unresolved request per employee |
| Retry limit | Three worker attempts, then operator review |

The directory is intentionally fixed test data. Request input cannot pick its approver. Retries are manually paced with `tick`; backoff and scheduling are future work. Provider membership and local state share one transaction **only because the provider is simulated**. A real connector needs reconciliation for cases where an external grant succeeds but its response is lost. The audit log is persistent but not tamper-proof.

## ServiceNow setup: milestone two

1. Visit https://developer.servicenow.com/ and sign up/sign in. Complete any verification yourself.
2. Look for **Request Instance** in the account or instance controls. Choose an available release. A waitlist is possible. Open your instance when it is ready.
3. Keep the administrator credentials in your password manager. Never paste them in chat, source code, screenshots, or your portfolio.
4. Use synthetic records only. Create test users Alex and Morgan with the emails above, and assign Morgan as Alex's manager.
5. Create a custom sandbox table named **AccessFlow Request**. Capture its actual technical name; the default adapter example expects `u_accessflow_request` but your instance may generate another name.
6. Add these fields. We will verify table permissions before connecting the worker.

| Label | Suggested technical name | Type / choices |
| --- | --- | --- |
| Employee | `u_employee` | Reference to User |
| Application | `u_application` | Choice: `analytics-viewer` |
| Business reason | `u_reason` | String, 500 characters |
| Duration hours | `u_hours` | Integer |
| Decision | `u_decision` | Choice: pending, approved, denied |
| Automation state | `u_automation_state` | Choice matching the engine states |

Approval must eventually come from Morgan's authenticated ServiceNow session, with field ACLs preventing Alex from editing the decision or automation state. A server-side rule must validate eligibility and resolve the manager. A reference field alone is not an approval control. Do not trust a submitted manager email or editable status as proof of approval.

After the table and permissions exist, use REST API Explorer to read a synthetic record. Next configure a dedicated integration identity with only the required read and status-write permissions and obtain an OAuth token locally. The adapter uses `SN_INSTANCE` and `SN_TOKEN` values supplied by server-side code; it does not load environment variables itself. Do not use the administrator account for the integration. Token refresh is not implemented.

Official references:
- https://www.servicenow.com/docs/r/application-development/personal_developer_instance_guide.html
- https://www.servicenow.com/docs/r/api-reference/rest-apis/c_TableAPI.html
- https://www.servicenow.com/docs/r/api-reference/rest-api-explorer/r_RESTOAuthExample.html

## Milestones and acceptance evidence

1. **Local workflow (implemented):** run tests and explain each state in the demo.
2. **ServiceNow intake and approval (next):** submit as Alex, approve as Morgan, import validated input, and write automation status back. Prove Alex cannot approve or set provisioning status. The REST client is a starting point; the import/worker bridge still needs implementation.
3. **Real sandbox identity integration:** implement desired membership, verify it after every operation, and reconcile after timeouts. Add durable expiry jobs, backoff, and manual recovery for failed revocation.
4. **Portfolio case study:** record a real request end to end, a denied request, a failed provision/recovery, and expiration. Include a diagram, requirements, runbook, and measured test results. Identify simulated components explicitly; do not claim customer savings from synthetic benchmarks.

This backend cannot run on GitHub Pages. Keep credentials on a local/server process. The public portfolio can later link to a clearly labeled demonstration and this source.
