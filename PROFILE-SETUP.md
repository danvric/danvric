# Profile Setup — Manual Account Settings

The repository now contains the redesigned profile README and its vector banner. A few account-level settings are not editable through the connected GitHub repository interface and must be changed from GitHub's website.

## 1. Update the account avatar

Use the supplied `profile-avatar.png` file. In GitHub, open **Settings → Public profile → Change avatar**, upload the PNG, and save. The avatar keeps the panda-incense mascot as the primary mark and the Linux penguin as its companion.

The editable SVG source is stored at `assets/profile-avatar.svg`.

## 2. Set the public profile fields

Suggested values:

- **Name:** `dan vric`
- **Bio:** `Nuclear engineering · Scientific computing · Software systems`
- **Website:** `https://danvero.mataroa.blog`

Do not add an employer-style job title or unsupported credentials. Keep location and contact fields only if you want them public.

## 3. Pin these repositories

Suggested order for the six available profile pins:

1. `dragon-reactor-notes-cn` — reactor-physics research and computational evidence.
2. `four-minds` — research-grounded Agent Skill and Python runtime.
3. `manual-api-gateway` — OpenAI-compatible human-in-the-loop developer tool.
4. `baymax` — humanoid engineering design and MuJoCo simulation.
5. `mataroa-github-bridge-for-fork` — reusable Python and GitHub Actions tool.
6. `NCWU-info-For-Surviving-Better` — community-maintained practical guide.

In the profile's **Customize your pins** section, select these repositories and arrange them in this order.

## 4. Add repository descriptions and topics

Use the following metadata in each repository's **About** panel.

| Repository | Suggested description | Topics |
|---|---|---|
| `dragon-reactor-notes-cn` | DRAGON5 learning notes and DONJON-based CANDU-6 refuelling optimisation research. | `nuclear-engineering`, `reactor-physics`, `candu`, `donjon`, `dragon5`, `scientific-computing` |
| `four-minds` | A research-grounded Agent Skill and Python runtime for multi-perspective reasoning. | `agent-skill`, `ai-research`, `reasoning`, `python`, `llm-tools`, `research-methodology` |
| `manual-api-gateway` | A local OpenAI-compatible gateway for human-in-the-loop development and agent debugging. | `openai-compatible`, `api-gateway`, `python`, `flask`, `developer-tools`, `human-in-the-loop` |
| `baymax` | Humanoid robot engineering design study with MuJoCo simulation and verification tests. | `robotics`, `mujoco`, `humanoid-robot`, `simulation`, `engineering-design` |
| `mataroa-github-bridge-for-fork` | Back up Mataroa posts, draft in Markdown, and publish with GitHub Actions. | `mataroa`, `github-actions`, `python`, `markdown`, `blog-backup`, `automation` |
| `NCWU-info-For-Surviving-Better` | A student-maintained practical campus guide for NCWU students. | `campus-guide`, `student-resources`, `community`, `knowledge-base`, `ncwu` |
| `ncwu-course-auditor` | A local Streamlit app for searching timetable exports and detecting schedule conflicts. | `streamlit`, `pandas`, `timetable`, `course-search`, `student-tool` |
| `MIT-6.0001` | Independent MIT OCW 6.0001 coursework and Python problem-set solutions. | `mit-opencourseware`, `python`, `computer-science`, `coursework` |
| `smallprogram` | A learning archive of small utilities and algorithm experiments. | `python`, `utilities`, `algorithms`, `learning` |

## 5. Verify GitHub Actions

The contribution-snake workflow is retained. Open **Actions → Generate Contribution Snake → Run workflow** after checking **Settings → Actions → General → Workflow permissions** permits repository contents write access. Confirm that the `output` branch contains `github-snake.svg` and `github-snake-dark.svg`.

The third-party statistics-card workflow is now manual-only because the redesigned profile no longer displays those cards.

## 6. Leave optional items unset for now

No payment or sponsorship link has been added. Only configure GitHub Sponsors or another payment provider after you have confirmed your own eligibility and payout details.