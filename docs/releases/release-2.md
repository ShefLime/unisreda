# release 2 (no backend release) - visual learning workspace

The second frontend variant retains the Sky palette, Mantine theme, existing learning
flows, and both color schemes. It is prepared for interface review on `ivatra/release_2`.

## Course cards and covers

- Course titles and descriptions use larger existing typography sizes on both dashboards
  and in the course catalogue.
- The cover editor includes the existing abstract artwork and two ready-made subject
  scenes per discipline. Selecting a preset updates the preview; Save persists the optional
  `coverStyle` key. Cancel preserves the previous selection. A custom upload remains available.
- Teachers can upload a JPG, PNG, or WebP cover up to 5 MB, adjust its position and zoom,
  apply the crop, save it, or restore the default abstract artwork.
- The crop preview and displayed image share an 8:3 ratio. Cancelling the editor preserves
  the saved image. Unapplied crops block saving, including after a failed replacement upload.
- Uploaded images are resized and compressed in the browser. The current mock collection
  stores the resulting data URL in the optional `coverImage` field.

Review: `teacher/courses/all/` → edit-cover icon → upload → adjust → Apply crop → Save.
Open `student/courses/all/` in the same browser origin to inspect the result.

## Lesson artwork

- Lesson editors support the same upload, crop, preview, and reset workflow.
- Default artwork now follows individual lesson topics instead of repeating one image
  across every lesson in a discipline.
- Mathematics includes separate examples for the chain rule, products, and function
  analysis, with plots calculated from the displayed functions.
- Law includes distinct treaty, legal-position, and case-note illustrations. Language
  lessons have separate negotiation, compromise, and meeting-follow-up scenes.
- A known topic is selected locally from the lesson title in Russian or English.
  Unknown topics receive a neutral initial-based cover; no generated image or remote
  model is claimed. A teacher-uploaded image takes precedence.
- Lesson lists and detail pages distinguish the duration of the whole lesson from the
  linked practice duration. Both values come from their own records; a 90-minute lesson
  can contain a 10- or 12-minute quiz. The fixture durations have not been changed.

Review: `teacher/lessons/all/` → Edit → cover controls → Save draft. Publication remains
a separate action. Inspect the student course sections `course/math/lessons`,
`course/law/lessons`, and `course/english/lessons`.

## Home pages and practice formats

- The student's priority assignment and last opened activity both use full-width subject
  artwork above their content. A custom lesson image takes precedence for the resumed lesson.
  The teacher's review summary retains its supporting study illustration. Existing actions,
  counts, and the weekly summary remain.
- Home recommendations and upcoming lessons use the same subject artwork, including the
  derivative formula and graph. Subject illustrations scale to the full card width at their natural
  aspect ratio, including full-row cards, without a height cap. Custom lesson covers keep
  their image presentation.
- Quiz, flashcard, case/task, mistake-review, oral, and exam practice have distinct compact
  illustrations. The catalogue and practice introduction use the same format artwork.
  Duration, attempts, AI policy, answer controls, and grading behavior are unchanged.

Review: `student/home/all/`, `teacher/home/all/`, and `student/course/law/practice`.

## Material cards

- Cards display readable excerpts from existing material text.
- Attached PNG, JPEG, and WebP images have an actual thumbnail; file names remain visible.
  Other attachments retain their normal detail and download workflow. PDF contents are
  not extracted or represented as generated previews.
- Excerpts use the full content width, with secondary actions below them.

Review: `teacher/knowledge/all/` and `student/course/law/materials`.

## Empty materials and review queues

- A genuinely empty material collection displays a small library illustration and role-specific
  guidance. Teachers can open the material editor; students can return to the course overview.
  An unsuccessful search instead offers to clear the search, without claiming the collection is empty.
- An empty pending-review queue uses a completed-checklist illustration. It reports all work
  reviewed only when previously reviewed submissions exist in the selected courses. A collection with no
  submissions has a distinct no-new-work message. Search and other status filters do not imply
  that grading has been completed. The action opens existing submissions or assignments.

## Room discussion and translation

- The topic and conversation share one panel, with a message stream and integrated composer.
- Notes, language help, and audio tools sit beside the conversation on wide screens.
  Participants use a compact list; materials and glossary are grouped below the chat.
- Room cards show the actual mock message count alongside the existing presence indicator.
- A message's translation icon opens a compact language menu. Selecting a language inserts
  its translation directly below the original. Each message can use a different target
  language; changing or hiding a translation leaves the original and other messages intact.
- Translate all messages explicitly applies a chosen language to the current conversation
  snapshot. Its control is replaced in place by Hide all translations. Per-message translation
  and hide controls are absent in this mode and return after it is disabled. Original messages
  stay visible. Newly sent messages are not translated automatically; a hint explains how to
  include them by disabling and enabling the mode again. Messages already in the target
  language are not duplicated.
- Inline translation headings show the target language without an example label.
- Prepared RU, EN, and FR fixture translations demonstrate the interaction. Unknown user
  messages show an explicit unavailable state. The interface does not pretend to call a
  translation service and does not translate the entire conversation automatically.
- Underlined words in prepared translations open a keyboard-accessible dictionary popover
  with RU, EN, and FR equivalents and a contextual explanation. Escape closes it and restores
  focus. The local dictionary covers selected terms; arbitrary words and remote dictionary
  lookup are not represented as available.
- Existing message sending, saved notes, observer mode, and meeting-link validation remain.

Review: `student/room/law/room-ru` → translation icon → English or French → inline result
→ change language or Hide translation. Repeat in `student/room/law/room-fr` with Russian.
Use Translate all messages in the discussion heading to apply one language to all current
messages, inspect an underlined word, then use Hide all translations to return to individual
translation controls.

## Teacher analytics

- Topics needing support appear before topics without identified support needs.
- Cards expose existing theory, application, and problem-solving metrics and identify the
  number of students with results. Missing metrics remain missing rather than becoming zero.
- Prepare practice creates an editable draft using the existing flow; it does not publish
  generated content or grades. Detailed evidence remains available from the card action.

Review: `teacher/analytics/all/` → Details or Prepare practice.

## Motion, compatibility, and delivery

- Cover changes have a brief reveal transition that is disabled for reduced-motion users.
- Existing clipboard restrictions remain limited to active question practice and editable
  student assignment answers. Room messages, notes, and teacher forms remain unrestricted.
- Existing MGIMO sidebar identity and navigation are retained.
- There are no new backend endpoints or confirmed backend release dependencies. Optional
  cover fields preserve older mock records. Current data remains local to each browser origin.
- The runtime-only Dockerfile packages an already built `apps/web/dist`. It contains no
  Node.js installation, dependency installation, or frontend build stage. Compose uses
  `unisreda:release-2`; recipients can load the prepared image and start with `--no-build`.

## Validation

Validation covers type checking, architecture lint, RU/EN dictionaries, formatting,
production build, the existing startup test, and headless interaction checks for covers,
material images, room tools, translation, and analytics navigation. Both themes and narrow
and wide layouts are included. Visual preference remains subject to interface review.

The illustrated walkthroughs and exported diagram/PDF describe the previous approved
interface. Their screenshots will be refreshed after the second variant is visually approved.
