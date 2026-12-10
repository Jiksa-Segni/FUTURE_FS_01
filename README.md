# Personal Professional Portfolio Website

A responsive personal portfolio built with **React and Vite** to showcase my professional profile, technical skills, projects, and development experience.

This project was developed as **Task 1 – Personal Professional Portfolio Website** for the Future Interns Full Stack Web Development Internship.

## Live Demo

[View the live portfolio](https://jiksa-segni-dev-portfolio-lfnambl0m-jiksa-segni.vercel.app/)

## About the Project

The portfolio presents my background as a Full-Stack Developer and Electrical and Computer Engineering graduate. It provides visitors with an overview of my technical capabilities, selected projects, professional experience, and contact information.

The website is designed to provide a clear and accessible way for recruiters, collaborators, and other developers to explore my work.

## Features

- **Professional Profile:** Introduction and professional background.
- **Interactive Portfolio:** Selected projects and their descriptions.
- **Technical Skills:** Overview of programming languages, frameworks, and tools.
- **Experience and Education:** Academic and professional background.
- **Contact Form:** Accessible form validation and EmailJS delivery when credentials are configured.
- **Responsive Design:** Layout adapts to different screen sizes.
- **SEO Metadata:** Page title, description, canonical URL, and Open Graph/Twitter sharing metadata.
- **Social Links:** Direct access to professional platforms.
- **Project Highlights:** Addis Eats and the AI-assisted short film *The Broken Door*.

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| HTML5 | Page structure |
| CSS3 | Styling and responsive layout |
| EmailJS | Contact form email integration |
| Lucide React | Icons |
| Git & GitHub | Version control and source code hosting |

## Getting Started

Follow these instructions to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/Jiksa-Segni/FUTURE_FS_01.git
```

### 2. Navigate into the project

```bash
cd FUTURE_FS_01
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root and add your EmailJS credentials if you want to enable contact form delivery:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Replace the example values with your own EmailJS credentials.

**Security note:** Never commit `.env.local` or share your private configuration values.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

### 6. Build for production

```bash
npm run build
```

## Deployment

The portfolio is deployed on Vercel at [jiksa-segni-dev-portfolio-lfnambl0m-jiksa-segni.vercel.app](https://jiksa-segni-dev-portfolio-lfnambl0m-jiksa-segni.vercel.app/).

To deploy your own copy, import the GitHub repository into Vercel and keep the detected Vite settings: `npm run build` for the build command and `dist` for the output directory. Add the three `VITE_EMAILJS_*` variables in the Vercel project settings before deploying if the contact form should send email. Vite serves the project locally with `npm run dev` and generates the production site with `npm run build`.

## Project Structure

```text
FUTURE_FS_01/
├── public/
│   ├── images/
│   ├── Jiksa Segni Cv.pdf
│   └── profile.jpg
├── src/
│   ├── main.jsx
│   └── styles.css
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## Contact

**Jiksa Segni**

- GitHub: https://github.com/Jiksa-Segni
- Email: jiksasegni21@gmail.com
- Location: Addis Ababa, Ethiopia

## Internship Information

- **Organization:** Future Interns
- **Track:** Full Stack Web Development
- **Task:** Task 1 – Personal Professional Portfolio Website
- **Repository:** FUTURE_FS_01

---

Developed by Jiksa Segni.
