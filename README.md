# Unisreda

Learning portal frontend with student and teacher workspaces. The demo supports RU/EN and light/dark appearance. The workspace entry page is available at `/`.

## Setup

Node.js 22.12–24 and pnpm 10.

```powershell
pnpm install --frozen-lockfile
pnpm dev
```

The application is available at http://localhost:5197.

## Container deployment

Docker Compose runs a prebuilt image without Node.js on the receiving machine:

```powershell
docker load --input unisreda-release-2.tar.gz
docker compose -p unisreda-release2 up -d --no-build
```

Open http://localhost:8082. The image serves the production frontend as a non-root user.
The container is read-only, with temporary runtime files in memory. `/healthz` reports
container readiness. This deployment contains the mocked frontend, not a backend.

The Dockerfile only packages an existing production build. It does not contain Node.js,
install dependencies, or compile the frontend. To prepare a new image, build on the host first:

```powershell
pnpm install --frozen-lockfile
pnpm build
docker compose build
docker compose up -d --no-build
docker image save --output unisreda-release-2.tar unisreda:release-2
```

The Docker build context contains only `apps/web/dist` and the server configuration;
source files, dependencies, and local records are excluded. A missing `dist` makes the
image build fail rather than installing or building anything inside Docker.
The runtime base image is pinned by digest. `UNISREDA_PORT` changes the host port;
`UNISREDA_BIND_ADDRESS` changes the bind address (default `127.0.0.1`). For access
from another machine, set the bind address to `0.0.0.0` and configure the host's
network access. Stop this deployment with `docker compose -p unisreda-release2 down`.

## Portal demo

Open http://localhost:5197/portal#/student/home/all/ or select a role on the startup page.
Use the Unisreda sidebar logo to return to the entry page and choose a workspace. Workspace selection is not authentication.
See the [Russian product overview and module guides](docs/overview.md).

The portal includes course workspaces, material drafts and reviewed translations, lessons,
assignments and teacher review, six practice formats, rooms, personal learning summaries,
group filters and topic analytics. Demo records are stored locally in the browser.
A denied or full browser store falls back to the current session only.

Language-model responses, document processing, speech recognition, real-time collaboration,
audio and server authorization are not connected. Assistance uses source-grounded local generators and rubric checklists. These are not semantic language-model responses.
The optional university administration view is outside the current prototype scope.

## UI kit preview

Open http://localhost:5197/ui-kit to review the component catalog and sample course screen.
See [UI kit](docs/ui-kit.md) for component states and visual references.

## Verification

```powershell
pnpm verify
pnpm --filter @unisreda/web exec playwright install chromium
pnpm test:e2e
```

`verify` runs type checks, linting, translation validation, formatting checks and a production build.
The startup e2e runs in headless Chromium on a separate server using port 5198.

## Data integration

`VITE_DATA_SOURCE` defaults to `mock`; `api` selects the API path.
No remote collection adapters or endpoint URLs have been agreed or implemented.
Selecting an unconfigured API produces an error rather than a silent mock fallback.
Source selection can be overridden by domain and operation in application configuration.

Operation adapters are typed and can be injected into the corresponding public components:

| Domain / operation                         | Input                                                                    | Output                                                             |
| ------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| assistant / reply                          | User, course, topic, activity, policy, progress, errors, allowed sources | Decision, answer, source quotes and versions                       |
| lesson / generate-draft                    | Course, topic, duration, request, selected sources                       | Editable goals, plan, cases, questions and practice suggestion     |
| practice / generate-quiz, generate-package | Topic, owner, visibility, policy, language, duration, sources            | New practice records and question identifiers                      |
| submission / prepare-review                | Answer, assignment instructions, rubric, sources                         | Criterion checklist and editable feedback proposal; no final grade |

Practice sessions retain question position, responses and the original exam start time.
The attempt identifier is stable when completion is retried. Last learning activity stores
one current target rather than a visit stream. Submission disclosure stores aggregate
assistance counters and source references; private dialogue content is never copied into it.
These records currently use the local collection adapter. A production server must validate
all generated content, enforce ownership, deduplicate attempts and produce trusted disclosures.
No endpoint paths or backend release compatibility are assumed.

Active question-based student practice and editable assignment answers prevent copying,
cutting, pasting, and drag/drop through their interface. Teacher previews, flashcards,
completed practice reviews, course materials, room discussions, and unrelated form fields
retain normal clipboard behavior. These client-side restrictions are not secure assessment
enforcement: browser storage, bundled mock answer keys, extensions, developer tools, manual
transcription, and uploaded answer files remain outside this protection. Trusted question
delivery, grading, attempt limits, and assessment policy enforcement require the backend.

Before real integration, agree authentication and role access, course/topic identifiers,
publication and translation approval, file storage, submission versioning, grades,
practice timing and attempt limits, room synchronization, and private assistance data.
All access checks and assessment restrictions must be enforced by the server.

## Dependencies

The root package.json contains workspace commands; apps/web/package.json lists application dependencies.
Direct dependency versions are exact, and pnpm-lock.yaml records the complete dependency tree.

## Releases

[Release 1 → Release 2 changelog (Russian)](docs/releases/release-2.md).

Release workflow in `ShefLime/unisreda`: `ivatra/release_N` → pull request into `main`.
Release 2 is distributed separately from `ivatra/release_2`. It is not merged into `main`;
`main` and `ivatra/release_1` retain release 1. Its image is `unisreda:release-2`, with
Compose project `unisreda-release2` and default host port 8082 for side-by-side deployment.
Release numbering in this repository starts at release 1. A separate visual direction belongs
to a subsequent release branch and must not be mixed into the current release.
PR title: release N (backend release M) - <summary>.
Without a backend release binding: release N (no backend release) - <summary>.

Local fixtures include linked topics, published and draft content, question-level attempts and submission states. Fixture revisions upgrade only unchanged defaults, retain edited/custom records and preserve deletions from each known fixture version. Unchanged default course programs can be upgraded independently of an edited title or policy. Collection mutations are serialized during asynchronous initialization. This behavior is specific to the local adapter; it does not define server synchronization.
