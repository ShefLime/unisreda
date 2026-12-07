# release 2 (no backend release) - visual learning workspace

The second frontend variant retains the Sky palette, Mantine theme, existing learning
flows, and both color schemes. It is distributed on `ivatra/release_2`; `main` and
`ivatra/release_1` retain release 1.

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

- The student's priority assignment and last opened activity use subject artwork with a local
  contrast gradient. A custom lesson image takes precedence for the resumed lesson.
  The teacher's review summary has no supporting illustration. Existing actions,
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

## Consistent visual hierarchy and card layout

- Catalogue artwork is fully opaque, with titles below the image and no white title overlay.
  Home resume and course cards use artwork across about 85% of the card background, with
  a local gradient protecting readable foreground text. Custom images remain supported.
  The last activity can use a different illustration from a priority assignment on the same topic.
- Assignment descriptions sit in the card body. Icon actions sit to the right of centered
  due-date and points facts, which have no separate fill or border in catalogue cards. The
  assignment detail keeps bordered surface facts. Descriptions use a tinted excerpt. Revision uses an edit icon
  with a tooltip. Weekly summary labels and icons are larger than the neutral result values.
  Footer metadata and bottom-aligned lesson actions use shared typography and spacing tokens.
  Home resume actions share the metadata row; tutor topic actions share the heading row.
  Course teacher names and flags sit directly over the cover without a white metadata plate.
  The weekly summary heading has no decorative icon on Home and uses a chart icon in the tutor,
  matching the surrounding sections. Metric icons remain on both screens.
  Home priority, recent, and recommended work share one responsive grid. Teacher courses and
  lessons use up to three columns; medium screens reduce the column count before copy becomes
  cramped. Grid minimum widths share one token. The priority card has a neutral surface.
  Toolbar filters and creation buttons use 48 px controls with 16 px labels and input text.
  Progress course headings and their practice icons are larger than the table equivalents while
  retaining the same action axis. The teacher attention summary focuses on counts and actions.
- Course progress and its next deadline are grouped at the bottom. Deadlines distinguish
  today, tomorrow, two days away, and overdue with semantic colors and hover/focus explanations.
  There is no permanently displayed overdue line. Submitted
  and accepted work does not receive an action-required urgency treatment.
- The last opened card includes the assignment deadline, lesson date, or actual last-opened
  time as appropriate. Course context occupies the same cover position on both home cards.
- Tutor sections and discipline captions have distinct icons. Goal dates use calendar badges;
  topic status stays in the upper right. Answer options alternate subtle backgrounds while
  retaining the selected state. Sidebar collapse uses an accessible icon-only control.
- Teacher attention counts and course teacher identity use larger type. Review status is
  highlighted; student names open their review with a student breadcrumb. Group names open
  the same profile from both desktop rows and compact cards. Profile result tables share fixed
  column proportions across disciplines. Results and activity use consistent semantic indicators.
  Language flags are used in cards, profiles, course overviews, and room translation controls;
  full language names remain available. Material editor language selectors use text labels.
  The interface-language control uses quiet RU/EN text. Flag controls use a pointer.
  Teacher names and role blocks open teacher details with their actual languages and courses.
- Course program links signal navigation through accent typography without a trailing arrow.
  Material excerpts are centered and omit a repeated file icon; material type and publication
  state use different tones.
- Analytics scores distinguish low, developing, and strong results. Coverage is colored and
  explicitly described as the number of students with results, separate from answer quality.
  Metrics align at the bottom of paired cards. Preparing practice uses a plus icon with a
  duration-aware tooltip, with duration on the left and actions on the right. Repeated open, resume,
  practice, and review actions use labelled icon controls; the teacher home review action,
  toolbar creation, and consequential form submissions retain visible labels.
- Room cards use the same upper-right message counter for both roles, with a hover/focus
  explanation and an actual last-message bubble with a compact latest-in-chat caption. Discussion
  topics use semibold text below the main heading. The Russian presence label is “онлайн”.
  Analytics room names open the room. New messages save optional `lastMessageAt` timestamps;
  the activity table shows their date and recency. Older records without a timestamp explicitly
  say that the date was not recorded. No read/unread state is inferred.
- The welcome page identifies the product as a MGIMO project.

Review: `student/home/all/`, `student/assignments/all/`, `student/tutor/all/`,
`teacher/groups/all/`, `teacher/review/all/`, and `teacher/analytics/all/`.

## Material translation editing and cover service placeholder

- Translation editing is inside the material editor. Language selection, draft text, and explicit
  approval are saved together with the material. Cancelling the parent editor discards changes.
  Changing source text or its language clears earlier approvals; a subsequent explicit approval
  can confirm the revised translation. Publication remains a separate teacher action.
- Empty search results group the explanation and centered accented reset action.
- Course and lesson cover editors include a prompt field. The visible message says that the
  generation service is not connected and the prompt is not sent to a server. A local cover
  option can be selected and saved by the parent form. Changing the prompt clears the sample;
  cancellation preserves the saved cover. No remote model generation is represented as active.

Review: `teacher/knowledge/all/` → Edit → Translations → select language → edit/approve →
Save draft. For covers use `teacher/courses/all/` → cover editor → Create cover with AI, or a
lesson editor. Real model generation remains deferred until backend integration.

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
