import celebrationImage from '../assets/projects/celebration-ecards.webp'
import nextClassImage from '../assets/projects/nextclass.webp'
import bitsProImage from '../assets/projects/bitspro-website.webp'
import nexTripImage from '../assets/projects/nextrip-global.webp'

export const profile = {
  name: 'Dairo Esther Odunayo',
  shortName: 'Esther Dairo',
  role: 'Technical Project Manager | Agile Delivery | Cross-Functional Software Delivery',
  headline: 'I coordinate people, processes and technology to turn product requirements into structured, measurable delivery.',
  intro:
    'My strength is coordinating technical delivery across Product, UI/UX, Frontend, Backend, QA and stakeholders — keeping dependencies visible, decisions clear and delivery moving.',
  currentRole: 'Lead Project Manager at BitsPro',
  location: 'Nigeria',
  linkedin: 'https://www.linkedin.com/in/dairo-odunayo/',
  email: '',
  cvUrl: '',
  availability: 'Open to international and remote Technical Project Management opportunities.',
}

export const metrics = [
  { value: '3+', label: 'Years of project delivery experience' },
  { value: 'Agile', label: 'Scrum ceremonies & iterative delivery' },
  { value: 'XFN', label: 'Cross-functional software teams' },
  { value: 'Digital', label: 'Products coordinated from requirements to release' },
]

export const deliveryLifecycle = [
  { step: '01', title: 'Product', copy: 'Discovery, requirements, scope and product priorities.' },
  { step: '02', title: 'UI/UX', copy: 'Design coordination, flows, wireframes and handoff clarity.' },
  { step: '03', title: 'Frontend', copy: 'Implementation tracking, dependencies and interface readiness.' },
  { step: '04', title: 'Backend', copy: 'API/data dependencies, integration readiness and blockers.' },
  { step: '05', title: 'QA', copy: 'Test cases, defects, UAT coordination and quality visibility.' },
  { step: '06', title: 'Release', copy: 'Deployment readiness, launch support and post-launch follow-up.' },
]

export const capabilities = [
  {
    number: '01',
    title: 'Software Delivery Lifecycle',
    description:
      'Coordinating work from product discovery and requirements through design, engineering, QA, release readiness and post-launch improvement.',
  },
  {
    number: '02',
    title: 'Agile & Scrum Delivery',
    description:
      'Sprint planning, stand-ups, reviews, retrospectives, backlog refinement, sprint goals, blockers, dependencies and continuous improvement.',
  },
  {
    number: '03',
    title: 'Requirements Management',
    description:
      'PRDs, user stories, acceptance criteria, functional and non-functional requirements, prioritisation, clarification, scope and traceability.',
  },
  {
    number: '04',
    title: 'Project Planning',
    description:
      'Defining scope, deliverables, milestones, timelines, dependencies, risks, resources, ownership and delivery structure.',
  },
  {
    number: '05',
    title: 'Cross-Functional Coordination',
    description:
      'Aligning Product, UI/UX, Frontend, Backend, Full-stack, QA and business stakeholders around shared delivery goals.',
  },
  {
    number: '06',
    title: 'Quality & Release Coordination',
    description:
      'Using requirements-based testing, defect reporting, test summaries and UAT coordination to keep quality part of delivery — not an afterthought.',
  },
]

export const toolkit = [
  { group: 'Project & Delivery', items: ['ClickUp', 'Notion', 'Jira', 'Trello'] },
  { group: 'Communication', items: ['Slack', 'WhatsApp', 'Google Meet', 'Zoom'] },
  { group: 'Product & Design', items: ['Figma', 'PRDs', 'User Stories', 'Wireframes', 'Prototypes'] },
  { group: 'Development Collaboration', items: ['GitHub', 'Issue Workflows', 'Project Boards'] },
  { group: 'Testing & QA', items: ['Test Cases', 'Bug Reports', 'Test Summaries', 'UAT Coordination'] },
  { group: 'AI & Productivity', items: ['Otter.ai', 'Notion AI', 'Meeting Transcription', 'Action Extraction'] },
]

const confidentialNote =
  'Certain internal delivery details, decision logs and project artefacts are intentionally omitted from the public portfolio. Supporting evidence can be discussed in interview where appropriate.'

export const projects = [
  {
    slug: 'celebration-ecards',
    number: '01',
    featured: true,
    title: 'Celebration eCards',
    type: 'Consumer Digital Product',
    status: 'Live Public Product',
    statusTone: 'live',
    image: celebrationImage,
    liveUrl: 'https://celebrationecards.com/',
    linkLabel: 'View Live Project',
    summary:
      'A personalised eCard platform designed to help users discover, personalise and send digital celebration cards for different occasions and relationships.',
    role: 'Technical Project / Product Delivery',
    team: 'Product stakeholder · UI/UX · Frontend · Backend · QA',
    focus: 'Requirements · Prioritisation · Agile delivery · Cross-functional coordination',
    tags: ['Requirements', 'Agile', 'UI/UX', 'Engineering', 'QA'],
    context:
      'Celebration eCards is a public-facing digital product built around personalised celebration experiences, with product areas including discovery, demos, pricing and account flows.',
    problem:
      'The client vision needed to be translated into coordinated product work across design, development and quality so the experience could move from idea to a usable public product.',
    responsibility:
      'Coordinated product/project planning, requirements clarification, prioritisation, cross-functional execution and delivery visibility across the product lifecycle.',
    teamAndStakeholders:
      'Worked across the client/product stakeholder relationship and delivery functions including UI/UX, frontend, backend and QA, keeping ownership and dependencies visible.',
    discovery:
      'Clarified product requirements and helped turn expected user and business needs into actionable delivery work for design and engineering.',
    planning:
      'Structured scope, priorities, owners, dependencies and review points so the team could move through the product incrementally rather than as one large handoff.',
    agile:
      'Used Agile delivery rhythms to track progress, blockers, priorities, reviews and follow-up across the team.',
    challenges:
      'The project required coordination across several connected product areas while maintaining a coherent consumer-facing experience and keeping delivery decisions aligned with the client vision.',
    decisions: confidentialNote,
    outcome:
      'The product is publicly accessible and provides a live, recruiter-verifiable example of coordinated digital product delivery.',
    lessons:
      'Consumer products benefit from early clarity around flows, ownership and acceptance criteria because small UX and integration dependencies can quickly affect the wider release.',
    evidence: ['Live product', 'Public product screenshot', 'Client-facing delivery outcome', 'Delivery artefacts available upon request'],
  },
  {
    slug: 'bitspro-website',
    number: '02',
    featured: true,
    title: 'BitsPro Website',
    type: 'Corporate Technology Website',
    status: 'Live Public Website',
    statusTone: 'live',
    image: bitsProImage,
    liveUrl: 'https://bitsproltd.com/',
    linkLabel: 'View Live Project',
    summary:
      'A public-facing technology company website presenting BitsPro’s software development, IT consulting, project management, training and procurement capabilities.',
    role: 'Lead Project Management / Delivery Coordination',
    team: 'Stakeholders · UI/UX · Frontend · Technical team · QA',
    focus: 'Requirements · Design coordination · Development tracking · QA · Launch support',
    tags: ['Website Delivery', 'Stakeholders', 'UI/UX', 'QA', 'Release'],
    context:
      'BitsPro needed a public website that could communicate a broad technology offering while presenting its services, portfolio, procurement product and company credibility clearly.',
    problem:
      'A multi-service technology business needed a coherent digital presence, which required alignment between content, visual direction, implementation and release quality.',
    responsibility:
      'Coordinated requirements, UI/UX collaboration, development tracking, review cycles, QA follow-up and launch support for the public-facing website.',
    teamAndStakeholders:
      'Worked with business stakeholders and technical contributors across design, implementation and review to keep the website aligned with the company’s intended positioning.',
    discovery:
      'Clarified what the website needed to communicate, which services and portfolio evidence mattered, and how the structure should support both credibility and conversion.',
    planning:
      'Tracked page scope, content dependencies, design handoffs, implementation progress, review feedback and launch readiness.',
    agile:
      'Used iterative review and feedback cycles to surface issues early and keep changes manageable as the website evolved.',
    challenges:
      'The project had to balance multiple service lines and portfolio evidence without allowing the website to become cluttered or inconsistent.',
    decisions: confidentialNote,
    outcome:
      'The BitsPro website is live and publicly demonstrates the company’s technology, consulting, project management and procurement offering.',
    lessons:
      'Corporate website delivery works best when content, design and engineering dependencies are managed as one delivery system rather than separate workstreams.',
    evidence: ['Live website', 'Public screenshot', 'Company portfolio references', 'QA/review evidence available upon request'],
  },
  {
    slug: 'nextclass',
    number: '03',
    featured: true,
    title: 'NextClass',
    type: 'EdTech Product',
    status: 'live',
    statusShort: 'Live Public Website',
    statusTone: 'paused',
    image: nextClassImage,
    liveUrl: 'https://next-class-frontend.vercel.app/',
    linkLabel: 'View Prototype',
    summary:
      'An EdTech tutor-matching experience focused on helping learners connect with tutors through a simple, approachable discovery journey.',
    role: 'Project Planning & Delivery Coordination',
    team: 'Stakeholders · Product · UI/UX · Frontend · Technical contributors',
    focus: 'Scope · Stakeholders · Risks · Constraints · Decisions · Lessons learned',
    tags: ['EdTech', 'Planning', 'Stakeholders', 'Risk', 'Delivery'],
    context:
      'NextClass was developed as an education technology experience centred on connecting learners with tutors and supporting flexible learning and scheduling.',
    problem:
      'The team needed a clear path from product concept to a coherent tutor-discovery experience while managing scope, stakeholder expectations and delivery constraints.',
    responsibility:
      'Coordinated planning, scope, stakeholder alignment, risk visibility, delivery constraints and decision follow-up through the project lifecycle.',
    teamAndStakeholders:
      'Worked across stakeholder, product/design and implementation conversations to keep expectations, ownership and delivery status visible.',
    discovery:
      'Helped shape the project around the core learning proposition, tutor connection journey and the requirements needed to support the experience.',
    planning:
      'Structured delivery around scope, milestones, ownership, risks and constraints, with emphasis on what was realistic to complete.',
    agile:
      'Used iterative progress reviews and structured follow-up to keep the project moving while decisions and constraints evolved.',
    challenges:
      'The project reached a completed product state but was not publicly launched, making launch readiness, stakeholder decisions and lessons learned as important as the build itself.',
    decisions: confidentialNote,
    outcome:
      'A completed product/prototype exists and can be reviewed as evidence of project planning and software delivery, although it was not released as a public production service.',
    lessons:
      'A project can be successfully managed even when it does not launch publicly. Clear closure, documented constraints and honest lessons are part of strong project management.',
    evidence: ['Prototype/demo deployment', 'Product screenshot', 'Planning evidence available upon request', 'Lessons from non-launch decision'],
  },
  {
    slug: 'nextrip-global',
    number: '04',
    featured: true,
    title: 'NexTrip Global',
    type: 'Travel & Global Mobility Platform',
    status: 'Live Public Website',
    statusTone: 'live',
    image: nexTripImage,
    liveUrl: 'https://nextripglobal.org/',
    linkLabel: 'View Live Project',
    summary:
      'A global mobility and visa-support platform combining service information with a structured multi-step China Business Visa application workflow.',
    role: 'Technical Delivery Coordination',
    team: 'Business stakeholders · UI/UX · Frontend · Form/workflow implementation · QA',
    focus: 'Requirements · Workflow coordination · Review · Release readiness',
    tags: ['Web Product', 'Workflow', 'Requirements', 'QA', 'Release'],
    context:
      'NexTrip Global presents travel and business-mobility services and includes a detailed application journey covering applicant data, family, education, next of kin, document uploads and agreement steps.',
    problem:
      'A high-information service experience needed to remain clear and usable while combining marketing content, eligibility information and a multi-stage application workflow.',
    responsibility:
      'Coordinated requirements-to-release delivery across stakeholder needs, interface flow, implementation review, quality checks and release readiness.',
    teamAndStakeholders:
      'Worked across business stakeholders and delivery contributors responsible for interface, workflow implementation and release quality.',
    discovery:
      'Mapped the information and workflow requirements needed to support both service understanding and a structured application journey.',
    planning:
      'Kept page content, workflow steps, validation needs, document-upload requirements and release dependencies visible during delivery.',
    agile:
      'Used iterative review and issue follow-up to improve the experience as content and workflow details were implemented.',
    challenges:
      'The main coordination challenge was keeping a long, multi-step application journey understandable while ensuring the surrounding service information remained consistent with the application flow.',
    decisions: confidentialNote,
    outcome:
      'The website is live with a recruiter-verifiable service experience and a multi-step application flow.',
    lessons:
      'Workflow-heavy products need especially clear requirements and acceptance criteria because small gaps in forms, content or validation can block a user’s end-to-end journey.',
    evidence: ['Live website', 'Public screenshot', 'Multi-step application workflow', 'Release/QA evidence available upon request'],
  },
  {
    slug: 'bitspro-procurement-platform',
    number: '05',
    featured: false,
    title: 'BitsPro Procurement Platform',
    type: 'Enterprise Procurement Software',
    status: 'Product Delivery',
    statusTone: 'product',
    liveUrl: 'https://bitsproltd.com/',
    linkLabel: 'View Company Reference',
    summary:
      'A procurement software product designed to streamline sourcing from vendor selection through order fulfilment, with efficiency, cost and compliance goals.',
    role: 'Technical Project Management',
    team: 'Product · UI/UX · Frontend · Backend · QA · Business stakeholders',
    focus: 'Scope · Requirements · Dependencies · Risk · Milestones · QA',
    tags: ['Enterprise', 'Procurement', 'Backend', 'QA', 'Risk'],
    context:
      'BitsPro’s proprietary procurement solution supports sourcing workflows from vendor selection to order fulfilment.',
    problem:
      'Procurement workflows require coordinated product, interface, engineering and quality work because business rules and technical dependencies cut across several parts of the system.',
    responsibility:
      'Coordinated product scope, requirements, UI/UX, frontend/backend dependencies, QA, delivery risks and milestones.',
    teamAndStakeholders:
      'Aligned product, design, engineering, QA and business stakeholders around delivery scope and dependencies.',
    discovery:
      'Clarified procurement workflow requirements, business expectations and the system behaviours that needed to be represented in product requirements and delivery work.',
    planning:
      'Tracked scope, milestones, dependencies, risks, owners and readiness across product and engineering workstreams.',
    agile:
      'Used Agile ceremonies and delivery tracking to keep sprint goals, blockers and dependency follow-up visible.',
    challenges:
      'The project required careful dependency management between business workflow requirements, interface behaviour, backend logic and testing.',
    decisions: confidentialNote,
    outcome:
      'The procurement solution is publicly referenced by BitsPro as a proprietary platform for improving sourcing efficiency, cost control and compliance.',
    lessons:
      'Enterprise workflow products benefit from strong requirement traceability so business rules, implementation and test coverage stay connected.',
    evidence: ['Public company product reference', 'Requirements artefacts available upon request', 'Delivery/QA evidence available upon request'],
  },
  {
    slug: 'navita-ai',
    number: '06',
    featured: false,
    title: 'Navita AI',
    type: 'AI-Enabled Career Platform',
    status: 'Live Public Product',
    statusTone: 'live',
    liveUrl: 'https://www.gonavita.com/',
    linkLabel: 'View Live Project',
    summary:
      'An AI-powered career platform with resume building, interview preparation, career navigation, skill-gap analysis and job-matching capabilities.',
    role: 'Product Requirements & Technical Delivery Coordination',
    team: 'Product · UX · Frontend · Backend/AI dependencies · QA',
    focus: 'Requirements · UX · Feature coordination · Dependencies · Testing',
    tags: ['AI Product', 'Requirements', 'UX', 'Dependencies', 'Testing'],
    context:
      'Navita AI brings multiple AI-enabled career-development features together in one user-facing product.',
    problem:
      'The product needed coordinated delivery across user experience, feature requirements and technical dependencies without confusing project-management ownership with AI engineering implementation.',
    responsibility:
      'Coordinated product requirements, user-experience considerations, feature delivery, technical dependencies and testing while keeping the PM role focused on delivery rather than AI engineering claims.',
    teamAndStakeholders:
      'Worked across product, UX, engineering and QA conversations where feature dependencies and expected user outcomes needed to stay aligned.',
    discovery:
      'Clarified product capabilities, user-facing expectations and feature requirements so engineering work could be planned against a coherent product direction.',
    planning:
      'Tracked feature scope, dependencies, priorities, testing needs and delivery progress across the product.',
    agile:
      'Supported iterative delivery and review so product behaviour could be validated as features progressed.',
    challenges:
      'AI-enabled features introduce additional dependency and expectation-management risks, making precise scope and ownership especially important.',
    decisions: confidentialNote,
    outcome:
      'Navita AI is publicly accessible as a career-intelligence platform with multiple AI-supported career tools.',
    lessons:
      'Technical PM credibility comes from coordinating the right questions, dependencies and validation — not from claiming to build the underlying AI models.',
    evidence: ['Live product', 'Public product capabilities', 'Requirements/testing artefacts available upon request'],
  },
  {
    slug: 'devees-global',
    number: '07',
    featured: false,
    title: 'Devees Global',
    type: 'Professional Portfolio Website',
    status: 'Delivered Client Project',
    statusTone: 'product',
    liveUrl: 'https://bitsproltd.com/',
    linkLabel: 'View Public Reference',
    summary:
      'A tailored professional portfolio website delivered for Devees Global, focused on a clean, modern presentation aligned with the client’s style.',
    role: 'Project Delivery Coordination',
    team: 'Client stakeholder · Design · Frontend · Review',
    focus: 'Client requirements · Review · Delivery · Handoff',
    tags: ['Client Delivery', 'Website', 'Stakeholders', 'Review'],
    context:
      'The project involved translating a client request for a simple professional portfolio into a tailored digital presentation.',
    problem:
      'The website needed to feel clean and personal to the client without adding unnecessary complexity to a relatively focused portfolio brief.',
    responsibility:
      'Coordinated client requirements, delivery progress, review feedback and final handoff across the project.',
    teamAndStakeholders:
      'Worked with the client stakeholder and delivery contributors responsible for design and frontend implementation.',
    discovery:
      'Clarified the client’s preferred style, content priorities and expectations for a simple professional portfolio.',
    planning:
      'Kept the project focused on the agreed content, visual direction, review points and handoff expectations.',
    agile:
      'Used short feedback loops to incorporate client review without allowing small changes to expand the project unnecessarily.',
    challenges:
      'The main delivery balance was keeping the experience tailored and polished while maintaining the simplicity the client asked for.',
    decisions: confidentialNote,
    outcome:
      'BitsPro publicly references the project and includes a client testimonial describing the portfolio as clean, modern and tailored to the client’s style.',
    lessons:
      'For small client products, disciplined scope and fast feedback can be more valuable than adding more features.',
    evidence: ['Public client reference', 'Client testimonial', 'Review/handoff evidence available upon request'],
  },
]

export const featuredProjects = projects.filter((project) => project.featured)

export const experience = [
  {
    role: 'Lead Project Manager',
    company: 'BitsPro Limited',
    period: 'Current',
    environment: 'Digital Product Development & Technology Services',
    functions: ['Product', 'UI/UX', 'Frontend', 'Backend', 'QA', 'Business Stakeholders'],
    methodology: 'Agile / Scrum',
    summary:
      'Coordinate cross-functional software delivery, stakeholder communication, resources and project execution while keeping deliverables aligned with client expectations.',
    responsibilities: [
      'Translate product and business requirements into structured project plans, milestones, owners and delivery follow-up.',
      'Coordinate work across design, engineering, QA and stakeholders, with emphasis on dependencies and blocker visibility.',
      'Facilitate delivery rhythms including planning, stand-ups, reviews, retrospectives and structured action tracking.',
      'Support requirements clarification, scope management, risk tracking, review cycles, QA/UAT coordination and release readiness.',
      'Use meeting notes, action trackers, status reporting and decision follow-up as delivery-control mechanisms.',
    ],
    evidence: ['Celebration eCards', 'BitsPro Website', 'BitsPro Procurement Platform', 'NextClass', 'Navita AI', 'Devees Global'],
  },
]

export const principles = [
  ['Clarity over noise', 'Make priorities, ownership, dependencies and expectations understandable.'],
  ['Evidence over assumptions', 'Use requirements, testing and real delivery signals to challenge what the team thinks it knows.'],
  ['Progress over perfection', 'Create learning loops instead of waiting for perfect certainty.'],
  ['Collaboration over silos', 'Product, design, engineering, QA and stakeholders are one delivery system.'],
  ['Value over activity', 'The goal is working outcomes and measurable delivery — not simply a busy backlog.'],
]

export const insightIdeas = [
  {
    number: '01',
    title: 'How I Coordinate Cross-Functional Software Teams',
    summary:
      'Technical project management is less about controlling every discipline and more about making ownership, dependencies, blockers and decisions visible across Product, Design, Engineering and QA.',
  },
  {
    number: '02',
    title: 'Turning Product Requirements Into Actionable Project Plans',
    summary:
      'A useful plan connects requirements to scope, milestones, owners, dependencies, risks and acceptance criteria — so the team knows what “done” means before delivery becomes expensive.',
  },
  {
    number: '03',
    title: 'Why Project Managers Need to Understand the SDLC',
    summary:
      'I do not need to write the code to manage software delivery well, but I do need to understand how product decisions flow into design, frontend, backend, QA and release.',
  },
  {
    number: '04',
    title: 'Managing Dependencies Before They Become Blockers',
    summary:
      'Dependencies should be treated as planned delivery work. Surfacing them early makes sprint goals more realistic and gives teams time to resolve sequencing and ownership issues.',
  },
  {
    number: '05',
    title: 'What I Learned From a Project That Did Not Launch',
    summary:
      'A non-launch does not erase the project-management work. Closure, documented constraints, stakeholder decisions and lessons learned are part of responsible delivery.',
  },
  {
    number: '06',
    title: 'How Agile Ceremonies Improve Delivery Visibility',
    summary:
      'Stand-ups, reviews and retrospectives are useful when they produce visibility, decisions and action — not when they become meetings that exist only because the process says so.',
  },
  {
    number: '07',
    title: 'Managing Risks Before They Become Project Blockers',
    summary:
      'Risk management works best when it is connected to owners, triggers and response actions instead of living in a document that nobody revisits.',
  },
  {
    number: '08',
    title: 'From Product Roadmap to Project Timeline',
    summary:
      'The roadmap communicates product direction; project planning translates that direction into sequencing, ownership, milestones, dependencies and delivery accountability.',
  },
]
