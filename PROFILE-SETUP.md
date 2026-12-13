# Profile Setup — Final Account Actions

The profile repository now contains the new visual assets, a redesigned English Profile README, and a custom static website in `site/`. The website source is committed and ready for **GitHub Pages**. It will be live at this URL after Pages is enabled and the deployment workflow succeeds:

`https://danvric.github.io/danvric/`

## 1. Enable GitHub Pages

This is the one required website setting:

1. Open [danvric/danvric → Settings → Pages](https://github.com/danvric/danvric/settings/pages).
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Open the repository's **Actions** tab and run **Deploy Dan Vric Website** once if it has not started automatically.
4. When the workflow succeeds, visit `https://danvric.github.io/danvric/`.

The site source is in `site/`; the deployment workflow is `.github/workflows/deploy-pages.yml`. Future changes to `site/**` deploy automatically after Pages is enabled.

## 2. Set the GitHub account avatar

The final panda-and-penguin avatar is already stored in this repository:

**[Download the avatar image](https://raw.githubusercontent.com/danvric/danvric/main/assets/profile-avatar.png)**

To apply it to the GitHub account:

1. Open [GitHub profile settings](https://github.com/settings/profile).
2. Under **Public profile**, choose **Change avatar**.
3. Upload the downloaded `profile-avatar.jpg` and save.

The repository connection can commit image files, but it cannot change the account-level avatar itself. You do not need to send the image back here.

## 3. Set the public profile fields

Suggested values:

- **Name:** `dan vric`
- **Bio:** `Nuclear engineering · Scientific computing · Software systems`
- **Website:** `https://danvric.github.io/danvric/` (after Pages is live)

Keep the profile factual and concise. Do not add an employer-style job title or credentials that the projects do not establish.

## 4. Pin the six repositories

In **Customize your pins**, select and arrange these in order:

1. `dragon-reactor-notes-cn`
2. `four-minds`
3. `manual-api-gateway`
4. `baymax`
5. `mataroa-github-bridge-for-fork`
6. `NCWU-info-For-Surviving-Better`

This sequence leads with original research, then software and engineering work, followed by reusable automation and community documentation.

## 5. Add repository descriptions and topics

Use each repository's **About** panel.

| Repository | Description | Topics |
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

## 6. Verify deployment and profile appearance

After Pages is live:

- Check that the hero image and avatar load on desktop and mobile.
- Confirm the profile README's **PERSONAL SITE** link opens the site.
- Confirm the contribution snake still appears at the bottom of the README.
- Adjust the six pinned repositories if your priorities change.

No sponsorship or payment buttons are configured.