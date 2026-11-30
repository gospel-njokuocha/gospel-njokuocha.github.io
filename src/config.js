// Central site configuration. Edit values here; no need to touch components.

export const SITE = {
  name: 'Gospel Njokuocha',
  location: 'Nigeria',
  email: 'theofficialcybergee@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gospel-njokuocha-053aa03ba/',
}

// Put your CV at public/cv/Gospel-Njokuocha-CV.pdf (or change this path).
export const CV_URL = '/cv/Gospel-Njokuocha-CV.pdf'

// Contact form: set VITE_FORM_ENDPOINT (e.g. a Formspree URL). See README.
export const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || ''

// GitHub integration: set VITE_GITHUB_USERNAME once you have an account with repos.
export const GITHUB_USERNAME = import.meta.env.VITE_GITHUB_USERNAME || ''

export const TYPING_WORDS = [
  'Aspiring SOC Analyst',
  'Cybersecurity Enthusiast',
  'Security Operations Learner',
]

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Training' },
  { id: 'journey', label: 'Journey' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
]
