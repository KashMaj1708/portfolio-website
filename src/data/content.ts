export const profile = {
  name: 'Kashyap Majumdar',
  firstName: 'Kashyap',
  lastName: 'Majumdar',
  location: 'New York, NY',
  availability: 'Open to relocate',
  email: 'kashyapmajumdar1708@gmail.com',
  phone: '+1 934-246-0868',
  linkedin: 'https://www.linkedin.com/in/kashyap-s-majumdar/',
  github: 'https://github.com/KashMaj1708',
  intro: "I'm Kashyap, an engineer in New York building RL environments, verifiers and evals for LLM agents, and the systems underneath them.",
  about: [
    "I work where RL meets real software: building the environments, verifiers and graders that decide whether an LLM's answer actually counts. At Stony Brook's LUNR Lab I post-train models with GRPO on molecular design, where correctness rewards come from deterministic RDKit checks instead of an LLM judge.",
    'Before that I spent two years at eQ Technologic, my company before grad school, building enterprise data connectors, and I interned at Meta on subscription and payments infrastructure. GordianBench came out of that systems background: a benchmark that grades coding agents on real distributed-systems bugs under fault injection.',
  ],
  stats: [
    { value: '3+', label: 'Years of experience', kind: 'resume', href: '#resume', ariaLabel: 'Scroll to resume' },
    { value: '22', label: 'Repositories', kind: 'github', href: 'https://github.com/KashMaj1708', target: '_blank', rel: 'noopener noreferrer', ariaLabel: '22 repositories on GitHub' },
  ],
  education: [
    { degree: 'MS Computer Science', school: 'Stony Brook University', dates: '2024 to 2026', detail: 'GPA 3.7/4' },
    { degree: 'B.Tech Information Technology', school: 'Institute of Engineering and Management, Kolkata', dates: '2018 to 2022', detail: 'GPA 9.16/10, elected Best Student of the batch' },
  ],
}

export const focusTags = ['RL Environments', 'Verifiers & Evals', 'Distributed Systems']

export const experience = [
  { role: 'Research Assistant', org: 'LUNR Lab, Stony Brook University', dates: 'Jan 2025 to present', location: 'Stony Brook, NY', bullets: ['Post-training LLMs with GRPO on open-ended molecular design; built the verifiable small-molecule environment (GuacaMol, MOSES, ZINC, MolOpt tasks) where RDKit checks validity and every stated constraint.', 'Compared correctness-only, diversity-only and combined rewards using structural diversity metrics over vLLM rollouts. Correctness-only reward collapsed answers onto near-identical molecules, and a set-level diversity reward got gamed by repeating one menu of molecules.', 'Built PolyBench, a 125K-task polymer-reasoning benchmark. QLoRA fine-tuned models beat GPT-4o and Claude-3.5-Sonnet on design and synthesis tasks, scored by an LLM judge validated against expert ratings.'], skills: ['Python', 'PyTorch', 'TRL', 'vLLM', 'GRPO', 'RDKit', 'QLoRA'] },
  { role: 'Software Engineering Intern', org: 'Meta', dates: 'Jun 2025 to Aug 2025', location: 'Menlo Park, CA', bullets: ['Unified grace-period subscription recovery across Instagram and Facebook into one idempotent PHP/GraphQL handler.', 'Cut involuntary churn 28% with a 3-arm controlled experiment, rollout gated on statistical power with instant revert.'], skills: ['PHP', 'GraphQL', 'React', 'A/B Testing'] },
  { role: 'Software Engineer', org: 'eQ Technologic', dates: 'Aug 2022 to Jul 2024', location: 'Pune, India', bullets: ['Built a Java connector framework for the eQube-MI integration platform that moved 1+ PB of PLM data for aerospace and defense clients.', 'Shipped 36 unit-tested REST APIs, cutting p99 latency by 70% across 1M+ daily requests.'], skills: ['Java', 'Kafka', 'TypeScript', 'React', 'AWS'] },
  { role: 'Intern', org: 'Keysight Technologies', dates: 'Nov 2021 to May 2022', location: 'Kolkata, India', bullets: ['Built Python CI/CD benchmarking pipelines for the Cloud Peak NFVI validation platform, gating throughput and tail-latency regressions.'], skills: ['Python', 'Kubernetes', 'Docker', 'CI/CD'] },
]

export const featuredProjects = [
  { title: 'RL with Verifiable Rewards for Molecular Design', description: 'Stony Brook LUNR Lab research: GRPO post-training where RDKit verifies validity and constraints, plus diversity-aware reward design and a documented reward-gaming failure.', tags: ['RL', 'GRPO', 'Verifiers'], href: '', label: 'Lab research' },
  { title: 'GordianBench', description: 'An environment where coding agents fix distributed-systems bugs in a sandboxed git workspace, graded by liveness and safety oracles under injected chaos, so band-aid patches still fail. In a pre-registered multi-model sweep, the fix mechanism a model chose predicted success better than its tier.', tags: ['Agent Evals', 'Python', 'Go'], href: 'https://github.com/KashMaj1708/GordianBench' },
  { title: 'ByzHeist', description: 'A red-vs-blue agent arena built at the Gemini 4 NYC Hackathon: a Gemini attacker agent tries to steal from a 4-replica PBFT bank while a watchdog agent quarantines faulty nodes. Caught 15 of 16 held-out attacks with zero false quarantines.', tags: ['Red Teaming', 'Multi-Agent', 'PBFT'], href: 'https://github.com/KashMaj1708/ByzHeist' },
]

export const projects = [
  { title: 'KernelFuse', description: 'A fused residual-add + RMSNorm CUDA kernel patched into vLLM and SGLang, plus a serving benchmark across vLLM, SGLang and TensorRT-LLM.', tags: ['CUDA', 'Inference'], href: 'https://github.com/KashMaj1708/KernelFuse' },
  { title: 'ByzBank', description: 'A PBFT-consensus distributed banking system in Go.', tags: ['Go', 'PBFT'], href: 'https://github.com/KashMaj1708/ByzBank' },
  { title: 'MIGrate', description: 'A GPU inference scheduler that treats VRAM as a cache, with cache-aware multi-GPU routing.', tags: ['GPU', 'Inference'], href: 'https://github.com/KashMaj1708/MIGrate' },
  { title: 'HazardHash', description: 'A lock-free concurrent hashmap in C++ with hazard-pointer memory reclamation.', tags: ['C++', 'Concurrency'], href: 'https://github.com/KashMaj1708/HazardHash' },
  { title: 'Gene-ie', description: 'A rare-disease drug-repurposing engine built for HackRare 2026.', tags: ['Health Tech', 'ML'], href: 'https://github.com/KashMaj1708/hackrare2026tt10' },
  { title: 'TaskFlow', description: 'A real-time Kanban app with LLM card triage and natural-language board commands.', tags: ['TypeScript', 'LLM'], href: 'https://github.com/KashMaj1708/TaskFlow-Real-Time-Kanban-App', live: 'https://task-flow-real-time-kanban-app.vercel.app/' },
  { title: 'CodeCollab', description: 'A CRDT-based collaborative code editor built with Django and Vue.', tags: ['Django', 'Vue', 'CRDT'], href: 'https://github.com/KashMaj1708/CodeCollab-Collaborative-Code-Editor', live: 'https://code-collab-collaborative-code-edit.vercel.app/' },
  { title: 'DocuRAG', description: 'RAG over the SciPy library with dual FAISS indexes fused by reciprocal rank fusion.', tags: ['RAG', 'FAISS'], href: 'https://github.com/KashMaj1708/DocuRAG' },
  { title: 'Viam Robot Hackathon', description: 'TODO: Verify the description against the project README before publishing.', tags: ['Robotics', 'Viam'], href: 'https://github.com/KashMaj1708/viam_hackathon_armfarm14', hidden: true },
  { title: 'CodeReviewML', description: 'Fine-tunes CodeLlama-7B with QLoRA to generate code review comments from code diffs.', tags: ['CodeLlama', 'QLoRA'], href: 'https://github.com/KashMaj1708/CodeReviewML' },
  { title: 'Verus-IronRSL', description: 'TODO: Read the project README before publishing a description.', tags: ['Verification'], href: 'https://github.com/KashMaj1708/Verus-IronRSL', hidden: true },
]

export const skillGroups = [
  { title: 'RL & Evaluation', skills: ['GRPO/RLVR', 'Verifiable Rewards', 'Reward Design', 'Rollout Evaluation', 'LLM-as-a-Judge', 'TRL', 'vLLM'] },
  { title: 'ML', skills: ['PyTorch', 'Hugging Face Transformers', 'QLoRA/PEFT', 'CUDA', 'SGLang', 'RAG'] },
  { title: 'Languages', skills: ['Python', 'Go', 'C++', 'Java', 'TypeScript'] },
  { title: 'Infra', skills: ['Docker', 'Kubernetes', 'AWS', 'GCP', 'Kafka', 'PostgreSQL', 'Redis', 'CI/CD'] },
]

export const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
]

export const sectionCopy = {
  about: { number: '01', label: 'About', title: 'Engineering for reliable answers.', id: 'about-title' },
  experience: { number: '02', label: 'Experience', title: 'Where I have built.', id: 'experience-title' },
  projects: { number: '03', label: 'Selected work', title: 'Projects', id: 'projects-title' },
  skills: { number: '04', label: 'Toolkit', title: 'Tools', id: 'skills-title' },
  resume: { number: '05', label: 'Resume', title: 'A closer look at my experience.', id: 'resume-title' },
  contact: { number: '06', label: 'Contact', title: "Let's build something", id: 'contact-title' },
}

export const uiCopy = {
  skipToContent: 'Skip to content',
  homeLabel: 'Kashyap Majumdar, home',
  mainNavigation: 'Main navigation',
  mobileNavigation: 'Mobile navigation',
  openMenu: 'Open navigation menu',
  closeMenu: 'Close navigation menu',
  hireMe: 'Hire me',
  heroTitle: ['ML & RL', 'Systems', 'Engineer'],
  openToWork: 'Open to work',
  education: 'Education',
  photoAlt: 'Kashyap Majumdar',
  socialGitHub: 'GitHub',
  socialLinkedIn: 'LinkedIn',
  email: 'Email',
  openResume: 'Open resume in a new tab',
  moreProjects: 'More projects',
  viewProject: 'View project',
  liveProject: 'Live',
  viewProjectOnGitHub: 'View {project} on GitHub',
  downloadResume: 'Download resume',
  openResumeLink: 'Open in new tab',
  resumePreviewLabel: 'Kashyap Majumdar resume preview',
  pdfFallback: 'Your browser cannot display this PDF.',
  copyEmail: 'Copy email address',
  emailCopied: 'Email copied',
  footerCopyright: '© 2026 Kashyap Majumdar',
  backToTop: 'Back to top ↑',
}
