# Lab Mechanic Website

Professional business website for **G.V. Ramesh – Lab Mechanic**, a Laboratory Equipment Repair & Maintenance Specialist based in Vijayawada, Andhra Pradesh.

Built with React 18, Vite, Tailwind CSS, and React Router as a fully static single-page application.

## Prerequisites

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0

## Installation

```bash
# Clone the repository
git clone <repository-url>
cd lab-mechanic-website

# Install dependencies
npm install
```

## Development

Start the local development server with hot module replacement:

```bash
npm run dev
```

The site will be available at `http://localhost:5173` by default.

## Production Build

Generate optimized, minified static assets:

```bash
npm run build
```

Output is written to the `dist/` directory. Preview the production build locally:

```bash
npm run preview
```

## Testing

Run the test suite:

```bash
npm run test
```

Run tests in watch mode during development:

```bash
npm run test:watch
```

## Deployment

The production build generates a static `dist/` folder that can be deployed to any static hosting platform.

### AWS Amplify

1. Push your code to a Git repository (GitHub, GitLab, Bitbucket, or CodeCommit).
2. Open the [AWS Amplify Console](https://console.aws.amazon.com/amplify/).
3. Click **New app** > **Host web app**.
4. Connect your repository and select the branch to deploy.
5. Amplify will auto-detect the build settings. Verify or set:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
   - **Base directory:** `lab-mechanic-website` (if the project is in a subdirectory)
6. Click **Save and deploy**.
7. Amplify will build and deploy the site. Subsequent pushes to the branch trigger automatic redeployments.

### Netlify

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket).
2. Log in to [Netlify](https://app.netlify.com/) and click **Add new site** > **Import an existing project**.
3. Connect your repository and select the branch to deploy.
4. Configure build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Base directory:** `lab-mechanic-website` (if the project is in a subdirectory)
5. Click **Deploy site**.
6. For client-side routing support, create a `public/_redirects` file with:
   ```
   /*    /index.html   200
   ```
7. Subsequent pushes to the branch trigger automatic redeployments.

## Project Structure

```
src/
├── components/     # Reusable UI components (Navbar, Footer, ServiceCard, etc.)
├── pages/          # Page-level components (HomePage, AboutPage, etc.)
├── data/           # Static data files (services, portfolio, SEO meta)
├── assets/         # Images and icons
├── hooks/          # Custom React hooks
├── test/           # Test setup and utilities
├── App.jsx         # Root component with routing
├── main.jsx        # Application entry point
└── index.css       # Tailwind CSS directives and base styles
```

## Tech Stack

| Layer      | Technology                  |
|------------|-----------------------------|
| Framework  | React 18                    |
| Styling    | Tailwind CSS 3              |
| Routing    | React Router v6             |
| Build Tool | Vite 6                      |
| Testing    | Vitest + React Testing Library + fast-check |
| Animation  | CSS transitions + Intersection Observer |

## Image Requirements

When adding real images to the project:

- Use **WebP** format for all images
- Each image file must be **<= 200KB**
- Place images in `src/assets/images/`
- Provide descriptive `alt` text (<= 125 characters) for all images
- Use lazy loading for images below the initial viewport fold

Currently the site uses placeholder references for images. Replace them with optimized WebP images before production deployment.

## License

Private project. All rights reserved.
