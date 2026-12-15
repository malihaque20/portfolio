<template>
  <div class="min-h-screen p-4 md:p-8 bg-[#1e1e20] text-gray-100 font-sans relative">
    <div class="max-w-6xl mx-auto space-y-6 pb-16">
      <nav class="flex justify-between items-center text-xs font-bold tracking-widest uppercase border-b border-white/10 pb-4">
        <router-link to="/" class="text-gray-400 hover:text-white transition-colors">← Back to Welcome</router-link>
        <div class="flex gap-6 text-gray-400">
          <a href="#about" class="hover:text-white transition-colors">Who Am I</a>
          <a href="#skills" class="hover:text-white transition-colors">Skills</a>
          <a href="#projects" class="hover:text-white transition-colors">Projects</a>
          <a href="#experience" class="hover:text-white transition-colors">Experience</a>
          <a href="#contact" class="hover:text-white transition-colors">Contact</a>
        </div>
      </nav>

      <header class="relative bg-[#2c2c2e] rounded-3xl p-8 md:p-14 overflow-hidden border border-white/10 shadow-2xl flex flex-col justify-between min-h-[400px]">
        <span class="absolute top-6 left-8 display text-7xl md:text-9xl text-[#ff007f]/30 select-none pointer-events-none">Maliha's</span>
        <div class="relative z-10 my-auto pt-10">
          <h1 class="display text-7xl sm:text-9xl md:text-[10rem] tracking-wider uppercase leading-[0.8] text-white">PORTFOLIO</h1>
          <p class="text-sm md:text-base text-gray-300 font-light mt-4 max-w-xl leading-relaxed">
            International Media and Computing student focused on front-end development, intuitive UI/UX design, and digital health.
          </p>
          <div class="flex flex-wrap items-center gap-4 mt-6">
            <p class="text-xs md:text-sm font-mono uppercase tracking-widest text-gray-400">International Media and Computing · HTW Berlin · 6th Semester</p>
          </div>
        </div>
      </header>

      <div class="grid grid-cols-1 md:grid-cols-12 gap-6">
        <section id="about" class="md:col-span-7 bg-[#2c2c2e] rounded-3xl p-8 border border-white/10 space-y-4">
          <span class="text-xs font-bold uppercase tracking-widest text-[#ff007f] block">// Introduction</span>
          <h2 class="display text-3xl text-white uppercase">Who Am I</h2>
          <p class="text-sm text-gray-300 leading-relaxed">
            I'm Maliha, an International Media and Computing student at HTW Berlin. I work at the intersection of front-end development and UI/UX design, with a growing interest in digital health — this semester I'm exploring WebXR and Python-based medical data visualization.
          </p>
          <p class="text-sm text-gray-300 leading-relaxed">
            My strongest practical experience comes from major academic projects like <strong class="text-white">ThesisManager</strong>, where I owned core UI/UX and front-end work end-to-end, from concept to a deployed, graded product.
          </p>
          <p class="text-sm text-gray-300 leading-relaxed">I value the international environment of my studies and I'm looking for my next opportunity to apply that at a company.</p>
        </section>

        <section id="skills" class="md:col-span-5 bg-[#2c2c2e] rounded-3xl p-8 border border-white/10 space-y-6">
          <div>
            <span class="text-xs font-bold uppercase tracking-widest text-[#ff007f] block">// Core Stack</span>
            <h2 class="display text-3xl text-white uppercase">Tech &amp; Tools</h2>
            <div class="flex flex-wrap gap-1.5 text-xs mt-3">
              <span v-for="skill in coreSkills" :key="skill" class="px-2.5 py-1 rounded-full bg-[#ff007f]/20 text-[#ff007f] border border-[#ff007f]/30">{{ skill }}</span>
            </div>
          </div>
          <div class="pt-4 border-t border-white/10">
            <h3 class="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">// Also Familiar With</h3>
            <div class="flex flex-wrap gap-1.5 text-xs">
              <span v-for="skill in familiarSkills" :key="skill" class="px-2.5 py-1 rounded-full bg-white/10 text-white">{{ skill }}</span>
            </div>
          </div>
          <div class="pt-4 grid grid-cols-2 gap-4 text-center border-t border-white/10">
            <div v-for="stat in stats" :key="stat.label">
              <p class="display text-3xl text-[#ff007f]">{{ stat.value }}</p>
              <p class="text-[10px] uppercase tracking-widest text-gray-400 mt-1">{{ stat.label }}</p>
            </div>
          </div>
        </section>
      </div>

      <section id="projects" class="bg-[#2c2c2e] rounded-3xl p-8 border border-white/10 space-y-6">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span class="text-xs font-bold uppercase tracking-widest text-[#ff007f] block mb-2">// Selected Work</span>
            <h2 class="display text-3xl text-white uppercase">Projects</h2>
          </div>
          <div class="flex gap-2 text-[11px] font-mono">
            <button v-for="category in ['All', 'Media', 'Code', 'Both']" :key="category" @click="filter = category"
              class="px-3 py-1.5 rounded-full border transition-colors"
              :class="filter === category ? 'bg-[#ff007f] text-white border-[#ff007f]' : 'border-white/10 text-gray-300 hover:text-white'">
              {{ category }}
            </button>
          </div>
        </div>
        <div class="grid md:grid-cols-2 gap-4">
          <article v-for="project in filteredProjects" :key="project.title" @click="openProject(project)"
            class="bg-white/[0.04] rounded-2xl p-6 border border-white/10 hover:border-[#ff007f]/40 transition-all cursor-pointer group">
            <div v-if="project.previewImage || project.images?.length" class="mb-5 aspect-video overflow-hidden rounded-xl bg-black/50">
              <img :src="project.previewImage || project.images?.[0]?.url"
                :alt="project.previewCaption || project.images?.[0]?.caption || project.title"
                class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
            </div>
            <div class="flex justify-between items-center mb-2">
              <p class="text-[11px] font-mono" :class="project.tag === 'Media' ? 'text-[#ff007f]' : 'text-[#a78bda]'">{{ project.tag.toUpperCase() }} · {{ project.year }}</p>
              <span class="text-xs text-gray-500 group-hover:text-[#ff007f] transition-colors">View details</span>
            </div>
            <h3 class="display text-2xl text-white uppercase mb-2 group-hover:text-[#ff007f] transition-colors">{{ project.title }}</h3>
            <p class="text-sm text-gray-300 leading-relaxed mb-3">{{ project.desc }}</p>
            <p class="text-[11px] font-mono text-gray-500">{{ project.stack }}</p>
          </article>
        </div>
      </section>

      <section id="experience" class="bg-[#2c2c2e] rounded-3xl p-8 border border-white/10">
        <span class="text-xs font-bold uppercase tracking-widest text-[#ff007f] block mb-4">// General Work Experience</span>
        <div>
          <div v-for="(job, index) in experience" :key="job.role" class="grid md:grid-cols-12 gap-3 py-5" :class="index !== 0 ? 'border-t border-white/10' : ''">
            <p class="md:col-span-2 font-mono text-sm text-gray-400">{{ job.period }}</p>
            <div class="md:col-span-10">
              <h3 class="font-semibold text-white">{{ job.role }} <span class="text-gray-400 font-normal">— {{ job.org }}</span></h3>
              <p class="text-sm text-gray-400 mt-1">{{ job.desc }}</p>
            </div>
          </div>
        </div>
      </section>

      <footer id="contact" class="bg-[#2c2c2e] rounded-3xl p-8 md:p-12 border border-white/10 grid md:grid-cols-2 gap-8">
        <div>
          <span class="text-xs font-bold uppercase tracking-widest text-[#ff007f] block mb-3">// Get in Touch</span>
          <h2 class="display text-4xl text-white uppercase mb-4">Let's talk</h2>
          <p class="text-sm text-gray-300 leading-relaxed max-w-sm mb-6">Open to job offers, internships, freelance collaborations, and interesting conversations about media, design, and medicine.</p>
          <a href="mailto:malihahaque04@gmail.com" class="text-lg font-semibold text-[#ff007f] hover:underline">malihahaque04@gmail.com</a>
        </div>
        <div class="text-sm text-gray-400 space-y-2 md:text-right">
          <p><a href="https://linkedin.com/in/maliha-haque-dev" target="_blank" rel="noreferrer" class="hover:text-white transition-colors">LinkedIn</a></p>
          <p>
            <a href="https://gitlab.rz.htw-berlin.de/s0594623/b5" target="_blank" rel="noreferrer" class="hover:text-white transition-colors">GitLab</a>
            <span class="block text-[11px] text-gray-500">private university repo — access on request</span>
          </p>
          <p class="text-[11px] font-mono pt-4 text-gray-500">© {{ year }} Maliha Haque</p>
        </div>
      </footer>
    </div>

    <div v-if="activeProject" @click.self="closeProject" class="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-6 overflow-y-auto">
      <div class="bg-[#2c2c2e] border border-white/20 rounded-3xl max-w-3xl w-full p-6 md:p-10 relative shadow-2xl space-y-8 my-auto">
        <button @click="closeProject" class="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors bg-white/5 px-4 py-2 rounded-full border border-white/10 w-fit">
          <span>←</span> Back to projects
        </button>
        <div>
          <span class="text-xs font-mono text-[#ff007f] uppercase tracking-widest">{{ activeProject.tag }} · {{ activeProject.year }}</span>
          <h3 class="display text-4xl md:text-5xl text-white uppercase mt-1">{{ activeProject.title }}</h3>
        </div>
        <div class="space-y-6">
          <div class="space-y-2">
            <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">// Overview &amp; Impact</h4>
            <p class="text-sm md:text-base text-gray-200 leading-relaxed">{{ activeProject.longDesc }}</p>
          </div>
          <div v-if="activeProject.features?.length" class="space-y-2">
            <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">// Key Features &amp; Architecture</h4>
            <ul class="list-disc list-inside text-sm text-gray-300 space-y-1">
              <li v-for="feature in activeProject.features" :key="feature">{{ feature }}</li>
            </ul>
          </div>
          <div v-if="activeProject.contributions" class="space-y-2">
            <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">// My Contributions</h4>
            <p class="text-sm text-gray-300">{{ activeProject.contributions }}</p>
          </div>
          <div v-if="activeProject.stack" class="space-y-2 pt-2">
            <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">// Tech Stack &amp; Tools</h4>
            <p class="text-xs font-mono text-[#a78bda] bg-white/5 p-4 rounded-xl border border-white/10">{{ activeProject.stack }}</p>
          </div>
          <div v-if="activeProject.pdfUrl" class="space-y-4 pt-4">
            <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">// {{ activeProject.pdfTitle }}</h4>
            <div class="w-full h-[550px] bg-black/50 rounded-2xl overflow-hidden border border-white/10 p-2">
              <object :data="activeProject.pdfUrl" type="application/pdf" class="w-full h-full rounded-xl">
                <div class="flex flex-col items-center justify-center h-full text-center p-6 text-gray-400">
                  <p class="text-xs mb-2">Your browser can't display this PDF inline.</p>
                  <a :href="activeProject.pdfUrl" target="_blank" rel="noreferrer" class="text-xs font-bold text-[#ff007f] underline">Download the PDF instead</a>
                </div>
              </object>
            </div>
          </div>
          <div v-if="activeProject.images?.length" class="space-y-6 pt-2">
            <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">// Screenshots &amp; Impressions</h4>
            <div v-for="image in activeProject.images" :key="image.url" class="space-y-2 bg-black/30 p-4 rounded-2xl border border-white/10">
              <div class="w-full bg-black/50 rounded-xl overflow-hidden flex items-center justify-center p-2">
                <img :src="image.url" :alt="image.caption" class="rounded-lg max-h-[400px] object-contain w-full shadow-lg" />
              </div>
              <p class="text-xs text-center font-mono text-[#ff007f] pt-1">{{ image.caption }}</p>
            </div>
          </div>
          <div v-if="activeProject.links?.length" class="space-y-2 pt-2">
            <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400">// Project Links</h4>
            <div class="flex flex-wrap gap-3">
              <a v-for="link in activeProject.links" :key="link.text" :href="link.url" target="_blank" rel="noreferrer"
                class="text-xs bg-[#ff007f]/20 text-[#ff007f] border border-[#ff007f]/30 px-3.5 py-2 rounded-xl hover:bg-[#ff007f]/30 transition-colors font-mono">
                {{ link.text }} ↗
              </a>
            </div>
          </div>
        </div>
        <div class="pt-6 border-t border-white/10 flex justify-between items-center">
          <span class="text-xs text-gray-500">Maliha Haque Portfolio</span>
          <button @click="closeProject" class="px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#ff007f] hover:bg-[#ff007f]/80 text-white transition-colors">Close</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'

const publicAsset = (path) => `${import.meta.env.BASE_URL}${path}`
const year = new Date().getFullYear()
const filter = ref('All')
const activeProject = ref(null)

const coreSkills = ['Vue.js', 'Tailwind CSS', 'HTML & CSS', 'Git', 'Affinity Suite', 'Canva', 'Microsoft Office']
const familiarSkills = ['Java', 'JavaScript', 'SQL', 'Python', 'PocketBase', 'WebXR']

const stats = [
  { value: '6th', label: 'Semester' },
  { value: '5+', label: 'Projects' },
]

const projects = [
  {
    title: 'ThesisManager',
    tag: 'Both',
    year: '2026',
    desc: 'Digital thesis management platform for HTW Berlin that connects students, supervisors, and administration in one workflow.',
    longDesc: 'Developed as a group project for HTW Berlin, ThesisManager is a digital thesis workflow system connecting students, supervisors, the examination board, and administration in one platform. It replaces fragmented communication and manual coordination with a role-based web application for applications, validation, guidance, and colloquium administration.',
    features: [
      'Single Sign-On (SSO) & Smart Routing: automatic login via the HTW account and role-specific dashboard routing.',
      'Role-specific dashboards for students, supervisors, and administration to manage requests and status updates more clearly.',
      'Automated email notifications for important changes, approvals, and deadlines.',
      'Dynamic PDF generation for forms and colloquium protocols based on live project data.',
      'Excel export support for administrative processing and local archiving.'
    ],
    contributions: 'ThesisManager was a group project. My responsibilities included logo design and front-end development for the welcome screen, login, and application form. I also managed the repository and contributed to the project documentation and presentation.',
    stack: 'Vue 3 · Vue Router · Tailwind CSS · PocketBase · OIDC / OAuth2 · Docker · CI/CD (HTW Server)',
    images: [
      { url: publicAsset('images/b5-logo.jpg'), caption: 'Official Project Logo & Branding' },
      { url: publicAsset('images/welcome-screen.png'), caption: 'Welcome Screen & Landing View' },
      { url: publicAsset('images/login-screen.png'), caption: 'Secure Authentication & SSO' },
      { url: publicAsset('images/student-view-before.png'), caption: 'Student Dashboard (Initial State)' },
      { url: publicAsset('images/student-view-after.png'), caption: 'Student Dashboard (Application Submitted)' },
      { url: publicAsset('images/pdf-ansicht.png'), caption: 'Dynamic PDF Generator View' },
      { url: publicAsset('images/sachbearbeiter-view.png'), caption: 'Administration / Management Dashboard' }
    ],
    pdfUrl: publicAsset('docs/b5-showtime.pdf'),
    pdfTitle: 'Official Presentation & Documentation (PDF)',
    links: [
      { text: 'IMI Showtime Project Page', url: 'https://showtime.f4.htw-berlin.de/ss26/bachelor/b5-digitalisierung-abschlussarbeitsmanagement/' },
      { text: 'GitLab Repository & Docs', url: 'https://gitlab.rz.htw-berlin.de/s0594623/b5' }
    ]
  },
  {
    title: 'Chromatic Bodies',
    tag: 'Media',
    year: 'Dec 2025 – Feb 2026',
    desc: 'A self-conceived fashion editorial magazine developed for an HTW Berlin elective, using color to shape a visual story about the body.',
    longDesc: 'Created for an AWE course at HTW Berlin in the 2025/26 winter semester, Chromatic Bodies is a self-conceived fashion and lifestyle editorial inspired by contemporary fashion magazines. Its visual narrative moves from closeness to warmth, distance, and finally essence, using color and image treatment to explore the body.',
    features: [
      'RED — Presence: closeness, pulse, physicality, and intensity.',
      'WARMTH — In Light: a transition into openness, skin, and warmth.',
      'BLUE — Distance: retreat, coolness, and observation.',
      'MONOCHROME — Form: reducing imagery to structure and silhouette, leaving the body as an abstract form.',
      'The four chapters create a progression from closeness to warmth, distance, and essence.'
    ],
    contributions: 'I developed the concept and visual storytelling, edited and retouched royalty-free imagery, created symbolic vector graphics such as hands and the Red String motif, and designed the final magazine layout.',
    stack: 'Affinity Photo · Affinity Designer · Affinity Publisher',
    previewImage: publicAsset('images/magazine-cover.png'),
    previewCaption: 'Chromatic Bodies magazine cover',
    pdfUrl: publicAsset('docs/magazin-chromatic-bodies.pdf'),
    pdfTitle: 'Complete Magazine / Editorial Booklet (PDF)',
    images: [
      { url: publicAsset('images/pixel-original.jpg'), caption: 'The unedited picture before using Affinity Photo' },
      { url: publicAsset('images/pixel-final.jpg'), caption: 'The final edited picture using Affinity Photo' },
      { url: publicAsset('images/screenshot-vektor-body.png'), caption: 'Making of the vector graphic "body", used in the cover' },
      { url: publicAsset('images/screenshot-vektor-hands.png'), caption: 'Making of the vector graphic "hands", used in blue' },
      { url: publicAsset('images/screenshot-vektor-red-string.png'), caption: 'Making of the vector graphic "red string", used in blue' }
    ],
    links: [
      { text: 'View project on LinkedIn', url: 'https://www.linkedin.com/in/maliha-haque-dev/details/projects/edit/forms/572752251/' }
    ]
  },
  {
    title: 'Buddoo',
    tag: 'Code',
    year: '2025',
    desc: 'A personal progress tracker combining flexible notes, daily tasks, focus sessions, and academic planning in one private workspace.',
    longDesc: 'The name Buddoo combines “Bud,” a symbol of growth and new beginnings, with “To-do,” representing structure and action. The idea is that every completed task helps something grow. Buddoo brings notes, task planning, progress tracking, focus tools, and an academic calendar together to support learning, personal development, and everyday organization.',
    features: [
      'Minimalist notes with bold and italic formatting, adjustable font and notepad size, category tags, and category filtering.',
      'Save notes locally and download them as PDFs.',
      'Daily to-do lists organized into morning, afternoon, and evening, with completed and pending tasks tracked.',
      'Pomodoro timer with focus and break cycles and customizable work intervals.',
      'Visual calendar for planning deadlines and tracking assignments.',
      'A distraction-free, mobile-friendly workflow with data stored on the device using localStorage.'
    ],
    contributions: 'Buddoo was a group project. I mainly contributed to the design and overall structure, with a primary focus on the homepage and responsibility for the notes section.',
    stack: 'HTML · JavaScript · CSS3 · Flexbox & Grid · Responsive Design · localStorage · JSON',
    images: [
      { url: publicAsset('images/b-home-screen.jpeg'), caption: ' The home page displayed after successful login, providing an overview and access to main features' },
      { url: publicAsset('images/b-login.jpeg'), caption: ' Login interface where users enter their credentials to access the website.' },
      { url: publicAsset('images/b-nav-main.jpeg'), caption: 'Main navigation bar that allows access to different sections of the application.' },
      { url: publicAsset('images/b-nav-small.jpeg'), caption: 'Responsive Navigation Bar (small screen)' },
      { url: publicAsset('images/b-notes.jpeg'), caption: 'Notes section for writing and managing notes and ideas, creating and dividing it in categories, use different styles(bold/italic/larger font) and save as external pdf.' },
      { url: publicAsset('images/b-pomodoro.jpeg'), caption: ' Pomodoro timer interface designed to support time management and focus during study sessions' },
      { url: publicAsset('images/b-events.jpeg'), caption: 'Events and Calender section where users can add and view upcoming appointments or assignments.' }
    ],
    pdfUrl: '',
    pdfTitle: '',
    links: [
      { text: 'Full Project Documentation', url: publicAsset('docs/buddoo-project-doc.pdf')},
      { text: 'Github Repositry', url: 'https://github.com/Sophy408/BuddooWebApplication'}
    ]
  }
]

const filteredProjects = computed(() =>
  filter.value === 'All' ? projects : projects.filter(project => project.tag === filter.value)
)

function openProject(project) {
  activeProject.value = project
}

function closeProject() {
  activeProject.value = null
}

function onKeydown(event) {
  if (event.key === 'Escape') closeProject()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))

watch(activeProject, (project) => {
  document.body.style.overflow = project ? 'hidden' : ''
})

const experience = [
  {
    period: '05/2026 — Present',
    role: 'Event Staff, Service & Security',
    org: 'B.E.S.T., Berlin',
    desc: 'Entry checks, accreditation, and guest support at large events; de-escalated conflicts and enforced safety standards under pressure.'
  },
  {
    period: '03/2025 — 10/2025',
    role: 'Sales Assistant & Service Staff',
    org: 'Yoli, Berlin',
    desc: 'Customer advice, cash handling, and preparation of specialty products; supported onboarding and selection of new team members.'
  },
  {
    period: '09/2023 — 10/2024',
    role: 'Retail Assistant',
    org: 'Smil GmbH, Berlin',
    desc: 'Customer advice and checkout; ran the store independently during shifts.'
  },
]
</script>

<style scoped>
.display {
  font-family: 'Bebas Neue', sans-serif;
  letter-spacing: 0.04em;
}
</style>