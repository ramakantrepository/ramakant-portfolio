# Rama Kant Upadhyay — Developer Portfolio

A responsive, dark-theme developer portfolio built with standalone Angular components. It is designed as a professional starting point for a Senior Software Engineer / .NET Full Stack profile.

## Included sections

- Hero / professional headline
- About and career summary
- Technical skills
- Experience timeline
- MCSA certification placeholder
- Contact links

## Before publishing — personalize these details

Search the project for `YOUR_` and replace placeholders:
- `YOUR_EMAIL@example.com` — your preferred professional email
- LinkedIn URL — your actual LinkedIn profile
- GitHub URL — your actual GitHub profile
- Add your verified Credly certification URL
- Confirm project descriptions and metrics are accurate and safe to disclose
- Add your resume PDF under `src/assets/` and optionally add a Download CV link

The current project uses a generic employer description and avoids naming clients or exposing confidential project details. Confirm the experience dates and all achievement metrics before publishing.

## Requirements

- Node.js LTS (use a currently supported LTS release)
- npm

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:4200`.

## Production build

```bash
npm run build
```

The production output is created under `dist/portfolio/browser`.

## Publish free with GitHub Pages

### Option A — recommended: GitHub Actions

1. Create a public GitHub repository, for example `ramakant-portfolio`.
2. Push this project to the repository's `main` branch.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, select **GitHub Actions**.
5. Add `.github/workflows/deploy.yml` (included in this project).
6. In the workflow, the base href is automatically set to `/<repository-name>/`.
7. Push to `main`. When the workflow succeeds, the site will be available at:
   `https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPOSITORY/`

For a repository named `YOUR_GITHUB_USERNAME.github.io`, the site is served from the root domain:
`https://YOUR_GITHUB_USERNAME.github.io/`

### Option B — deploy with angular-cli-ghpages

1. Install dependencies: `npm install`
2. Update the `YOUR_GITHUB_REPOSITORY` placeholder in `package.json` scripts with your repository name (without slashes).
3. Run:

```bash
npm run build:github
npx angular-cli-ghpages --dir=dist/portfolio/browser
```

## Notes

- This portfolio uses anchor navigation, so no server-side route rewrite is required for GitHub Pages.
- GitHub Pages is static hosting. Do not put secrets, API keys, private configuration or backend credentials in this repository.
- This starter does not claim that a demo project is a publicly deployed production application. Add verified demo/source links when you have them.
