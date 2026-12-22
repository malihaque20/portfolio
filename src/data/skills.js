import codeImage from '../assets/skills/code.webp'
import designImage from '../assets/skills/design.webp'
import healthImage from '../assets/skills/health.webp'
import aiImage from '../assets/skills/ai.webp'

export const skills = [
  {
    id: 'code',
    rank: 'A',
    suit: 'spades',
    color: 'black',
    title: 'Code',
    items: ['HTML', 'CSS', 'Vue 3', 'Tailwind CSS', 'JavaScript', 'Java'],
    image: codeImage,
  },
  {
    id: 'design',
    rank: 'K',
    suit: 'clubs',
    color: 'black',
    title: 'Design & Media',
    items: ['UI/UX', 'Canva', 'Affinity Suite', 'CapCut'],
    image: designImage,
  },
  {
    id: 'health',
    rank: 'Q',
    suit: 'hearts',
    color: 'red',
    title: 'Health (learning)',
    items: ['Python (data visualisation)', 'Bioinformatics (basics)', 'WebXR'],
    image: healthImage,
  },
  {
    id: 'ai',
    rank: 'J',
    suit: 'diamonds',
    color: 'red',
    title: 'AI & Workflow',
    items: ['Git', 'Gemini / Claude / ChatGPT / Copilot', 'Human-AI Interaction', 'Microsoft 365', 'Scrum'],
    image: aiImage,
  },
]
