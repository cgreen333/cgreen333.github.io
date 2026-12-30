# RosterFlow

A local employee lifecycle automation workbench: upload a roster, review proposed changes, approve a batch, apply account/group changes, and verify the outcome. Built as a portfolio learning project for service operations and automation engineering.

## Run it now — no accounts required

Install Node.js **24+**. Open a terminal in this directory:

```sh
npm test
npm start
```

Open **http://127.0.0.1:3000**. No npm packages or API keys are required.

1. Leave the **onboarding sample** loaded. Click **Preview changes**. The preview reads identities but makes no identity changes.
2. Review the three employees and account/group changes. Type `APPLY` and click **Approve & execute**.
3. Preview the same roster again. All three employees should show **No changes**. Executing it performs no identity writes.
4. Click **Load transfer / departure sample**, then preview. Alex will be disabled; Morgan moves from Engineering to Operations; Jordan stays unchanged.
5. Approve and execute. Open the execution audit and inspect the results.
6. Restart the server: history and simulated identities persist in `rosterflow-demo.db`.

The header explicitly says **DEMO · simulated identity** in this mode. This is a functioning workflow backed by a local simulator, not a live identity deployment.

## Connect to a real local Keycloak realm

Prerequisite: Docker Desktop (or Docker Engine with Compose) is installed and running. Use fictional employees only. The worker is deliberately restricted to a local `rosterflow` realm.

```sh
node configure.js
docker compose up -d
```

`configure.js` generates random local bootstrap and worker secrets in an ignored `.env`. It refuses to overwrite an existing file. Wait until http://127.0.0.1:8080 opens, then:

```sh
npm run setup
```

The setup script creates a dedicated realm, three department groups, and a service-account client. It grants that client `manage-users`, `view-users`, `query-users`, and `query-groups` in **this realm**; it is not a master-realm administrator. These are still broad realm permissions and require review before use outside a local lab. The script also enables admin editing of unmanaged user attributes so the worker's ownership markers persist.

Edit `.env` and change:

```text
RF_MODE=keycloak
```

Restart `npm start`. The header now says **KEYCLOAK · local identity**. Demo and Keycloak modes use separate databases by default. Repeat the sample walkthrough and inspect the actual users in Keycloak at http://127.0.0.1:8080/admin/. The local development admin username is `rosterflow-admin`; its generated password is `RF_BOOTSTRAP_PASSWORD` in `.env`. Do not publish the file or paste its values in chat.

Run `docker compose logs keycloak` if startup is still in progress. If setup fails because Keycloak is not ready, wait and retry `npm run setup`. Setup reuses an existing realm/client and does not reset their secrets. If you lose the original `.env`, restore it or deliberately reset your disposable lab; generating new secrets does not change credentials in an existing volume.

`docker compose stop` preserves identities. `docker compose down` removes the container but retains its named data volume. Do not delete the volume unless you intend to erase your lab identities.

### Validation status

Automated tests pass for the workflow, local HTTP app, and adapter against a local HTTP test double. **Docker/Keycloak startup, setup script, and a real Keycloak run could not be validated in the build environment because Docker is unavailable.** Browser layout has not been visually verified. The real-connector setup is ready for your local acceptance test; do not represent it as an already verified production integration.

## CSV contract

Exact header:

```csv
employee_id,first_name,last_name,email,department,status
1001,Alex,Rivera,alex@example.test,Operations,active
```

- Up to 100 rows / 64 KB. Quoted commas and doubled quotes are supported.
- Employee IDs are stable, case-normalized identifiers. Keycloak usernames are `employee-<employee_id>`; changing an email does not create another account.
- Departments: `Operations`, `Engineering`, `Finance`.
- Status: `active` or `terminated`. A missing employee is **never** interpreted as a termination.
- Duplicate IDs, duplicate emails, malformed records, unknown departments, and unsupported statuses reject the whole preview.
- The worker changes only accounts bearing both `managedBy=rosterflow` and the matching `employeeId` attribute. It never adopts an existing unmanaged username.

## Execution policy

| Event | Result |
| --- | --- |
| New active employee | Create disabled account, assign department group, then enable |
| Existing active employee | Update profile and reconcile department membership |
| Department transfer | Remove old managed group before adding the new one; preserve unrelated groups |
| Explicit termination | Disable account, request Keycloak session logout, remove managed department groups |
| Terminated employee with no account | Verified no-op |
| Identity changes after preview | Block that employee until a new preview is created |
| Failure after a partial write | Mark the employee failed; operator can approve a reconciliation retry |
| Finished row on retry | Skip it |
| Preview older than one hour | Require a fresh preview |

Local operator approval is a deliberate confirmation step, **not** separation of duties or authenticated manager approval. The app binds to `127.0.0.1`, checks Host/Origin and a custom request header, and has no public login flow. Do not publish it as a shared administrative service. Run one server process per database.

Only the worker's `rf-` department groups are managed. Other groups and direct roles remain unchanged. Disabling a Keycloak account and requesting session logout does not guarantee immediate invalidation of already issued access tokens in downstream applications. Do not claim this revokes every form of access across a company.

## Recovery and audit

Batches, row attempts, and audit events persist in SQLite. A row is checkpointed before external writes. If an external response is lost, retry reads current identity state and converges to the approved desired state rather than blindly creating another user. Retries require explicit operator approval and never run automatically in a tight loop.

If a batch has `needs_review`, inspect the row error and audit first. Fix the underlying local configuration/network problem and choose **Approve retry**. A first-attempt stale-preview failure always requires a fresh preview. After a partially applied row, retry reconciles against current state; there is no distributed transaction or automatic rollback across HTTP calls. If an external administrator makes concurrent changes during execution, re-preview before continuing.

A crashed server may leave a row marked `running`; reload history and approve a retry after checking the real identity state. Successful rows are not re-run. The audit log is useful operational history, not an immutable compliance log.

New Keycloak users have no password or enrollment invitation. This milestone provisions identities and group assignments; login enrollment is future work.

## Tests

`npm test` checks CSV validation, preview-only behavior, approval requirements, repeat-import idempotency, department transfers, explicit offboarding, account ownership, stale previews, response-loss recovery, interrupted logout, partial-batch recovery, persistence, local HTTP controls, and the Keycloak REST adapter with authenticated requests over a local HTTP test server.

The test server is not Keycloak. Complete the real acceptance walkthrough before claiming live integration:

- [ ] Start the pinned Keycloak container and run setup.
- [ ] Execute onboarding and inspect all three actual accounts/groups.
- [ ] Repeat onboarding; observe no proposed changes.
- [ ] Execute the transfer/departure sample and verify disabled Alex and transferred Morgan.
- [ ] Stop Keycloak during execution, observe failures, restore it and approve retry.
- [ ] Restart the app and inspect persisted history.

## Source map

- `csv.js`: bounded CSV parsing and roster policy.
- `workflow.js`: preview, approval, drift checks, execution, verification, audit.
- `providers.js`: persistent simulator and real Keycloak REST client.
- `server.js`: local HTTP API and static UI.
- `public/`: responsive workbench with safe text rendering.
- `configure.js`, `compose.yaml`, `setup.js`: local Keycloak setup.
- `samples/`: fictional onboarding and transfer/departure rosters.

This Node backend cannot run on GitHub Pages. It stays in a separate project directory; your existing portfolio can later link to a recorded demo and case study.

## Official references

- Keycloak Docker quickstart: https://www.keycloak.org/getting-started/getting-started-docker
- Admin REST API: https://www.keycloak.org/docs-api/latest/rest-api/index.html
- Administration guide: https://www.keycloak.org/docs/latest/server_admin/

## Next milestones

1. Validate the real Keycloak run on your computer.
2. Add authenticated requester/approver roles and a real enrollment flow.
3. Add a scheduled HR feed, reconciliation reporting, backoff, and alerting.
4. Record a short case study showing the same import twice, a department transfer, a departure, and recovery from a failed API call. Publish only measurements you actually collected.
