# Job Copilot frontend

The web interface for Job Copilot, a self-hosted assistant that scores job openings against your resume. Built with React, Vite and Tailwind CSS.

It needs the backend to work. **Follow the [full setup guide](https://github.com/SouvikBuilds/JOB_COPILOT_BACKEND#setup) in the backend repository.**

If the backend is already running:

```bash
npm install
cp .env.example .env
npm run dev
```

Then open <http://localhost:5173>.

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run lint` | Check the code |
| `npm run build` | Build for production into `dist` |
