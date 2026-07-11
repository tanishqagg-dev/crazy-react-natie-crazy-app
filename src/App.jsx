import './App.css'
import PixelPortfolioGame from './PixelPortfolioGame.jsx'

const profile = {
  name: 'Tanishq Aggarwal',
  headline:
    'Student Founder | CEO, Topperly | Co-founder & CTO, Project GRID + Aestrum | Building Education Products, Student Innovation Programs, AI Interfaces & Health-Tech Prototypes',
  location: 'Delhi, India',
  school: 'Bal Bharati Public School, Pitampura',
  email: 'tanishqaggarwal.work@gmail.com',
  linkedin: 'https://www.linkedin.com/in/tanishq-aggarwal-/',
  photo: '/assets/tanishq-linkedin-headshot.png',
}

const profilePoints = [
  {
    label: 'Student founder',
    text:
      'Class 12 student building products, programs, and technical systems from inside the exact student world they are meant to serve.',
  },
  {
    label: 'Delhi / school',
    text:
      'Based in Delhi and studying at Bal Bharati Public School, Pitampura. The edge is simple: this is not a distant founder story, it is a student building from the middle of the problem.',
  },
  {
    label: 'Work style',
    text:
      'Moves across product direction, full-stack prototyping, program architecture, design, automation, outreach, and AI-assisted execution instead of staying in one lane.',
  },
  {
    label: 'Focus areas',
    text:
      'Education technology, student innovation, civic problem solving, automation systems, AI-native interfaces, and health-tech experimentation.',
  },
]

const interests = [
  {
    label: 'Making things since Scratch',
    text:
      'Likes making things from scratch, literally and technically: Scratch games, small experiments, playful mechanics, and rough prototypes that turn into real product instincts.',
  },
  {
    label: 'Game-dev brain',
    text:
      'Drawn to game loops, levels, progression, feedback, scoring, and tiny interactions because good products also need rhythm, reward, and a reason to keep going.',
  },
  {
    label: 'Student learning systems',
    text:
      'Obsessed with turning messy school workflows into clean systems: planning, practice, revision, resources, question banks, mock papers, and daily academic execution.',
  },
  {
    label: 'Youth innovation',
    text:
      'Drawn to arenas where students do not just attend events, but build, pitch, get judged, receive mentorship, and learn through real execution pressure.',
  },
  {
    label: 'AI-native product work',
    text:
      'Interested in AI as an operating layer for research, interface exploration, automation, content systems, and product speed, not as a decorative feature label.',
  },
  {
    label: 'Civic and community problem solving',
    text:
      'Project GRID points toward student builders working on real community problems, NGO-sourced challenge statements, and execution paths that do not stop at a pitch deck.',
  },
  {
    label: 'Founder chaos into systems',
    text:
      'Interested in the messy middle of building: taking half-formed ideas, random notes, outreach threads, feature lists, and turning them into something organized enough to ship.',
  },
  {
    label: 'Healthcare prototypes',
    text:
      'Oroscan shows interest in screening tools, clinical-context workflows, and health-tech prototypes that can be discussed in serious testing environments.',
  },
  {
    label: 'Automation as leverage',
    text:
      'Likes systems that remove boring work: repeated messages, messy workflows, follow-ups, content drafts, research loops, and operations that can run cleaner.',
  },
  {
    label: 'Interface craft',
    text:
      'Aestrum and the portfolio work point toward sharp digital surfaces, product pages, automation interfaces, and design that feels intentionally built instead of assembled from templates.',
  },
  {
    label: 'Public proof and reputation',
    text:
      'Interested in how a young builder becomes legible online: what to publish, how to explain proof, how to rank for a name, and how to make work look serious without sounding fake.',
  },
  {
    label: 'Competitions and pressure rooms',
    text:
      'Likes environments where ideas are tested in public: hackathons, pitches, judges, bootcamps, student competitions, and deadlines that force clarity.',
  },
  {
    label: 'Community-building',
    text:
      'Drawn to groups of builders, not only solo projects: student communities, peer-led learning, collaborative programs, and people who actually want to make things.',
  },
  {
    label: 'Visual product storytelling',
    text:
      'Interested in pages, demos, graphics, and product stories that make an idea feel alive quickly instead of burying it under generic resume language.',
  },
]

const skills = [
  {
    label: 'Product direction',
    text:
      'Turns rough ideas into usable product surfaces: who it serves, what it should do first, what should be cut, and what actually needs to ship.',
  },
  {
    label: 'Full-stack prototyping',
    text:
      'Builds usable early versions of products, websites, learning tools, automation interfaces, and fast product experiments instead of leaving ideas as decks.',
  },
  {
    label: 'Scratch and game prototyping',
    text:
      'Builds playful systems and early game-like experiments, especially through Scratch-style thinking: sprites, states, scenes, levels, loops, and instant feedback.',
  },
  {
    label: 'Game mechanics thinking',
    text:
      'Uses progression, constraints, rewards, scoring, pacing, and challenge design to make products and programs feel less flat.',
  },
  {
    label: 'Creative coding',
    text:
      'Comfortable turning a visual or interactive idea into a working browser surface, prototype, or small tool without waiting for a perfect spec.',
  },
  {
    label: 'Program architecture',
    text:
      'Designs the machinery behind hackathons, outreach programs, challenge tracks, judging systems, mentorship flows, finalist rounds, and incubation paths.',
  },
  {
    label: 'Hackathon design',
    text:
      'Can shape a student innovation program from theme and tracks to selection rounds, judging criteria, finalists, communications, and post-event direction.',
  },
  {
    label: 'Challenge design',
    text:
      'Turns vague problem areas into clearer prompts, tracks, judging angles, and builder-friendly challenge statements.',
  },
  {
    label: 'Judging and evaluation flows',
    text:
      'Thinks through how submissions should be reviewed, shortlisted, scored, and explained so the process feels credible to students and partners.',
  },
  {
    label: 'AI-assisted execution',
    text:
      'Uses AI to compress research, copy, interface exploration, workflow design, and implementation speed while keeping product judgment human.',
  },
  {
    label: 'AI workflow design',
    text:
      'Builds with AI as a workflow layer: research assistants, content pipelines, interface helpers, decision support, and repeatable execution loops.',
  },
  {
    label: 'Research synthesis',
    text:
      'Can pull scattered inputs into usable summaries, program structures, product requirements, and public-safe explanations.',
  },
  {
    label: 'Interface and UX design',
    text:
      'Shapes layout, copy hierarchy, interaction flow, and visual clarity so products feel understandable, credible, and fast to read.',
  },
  {
    label: 'Visual hierarchy',
    text:
      'Knows how to make a page read in the right order: what should scream, what should support, and what should quietly prove the point.',
  },
  {
    label: 'Product copy',
    text:
      'Writes copy that explains what something is, why it matters, who it is for, and why it is credible without turning everything into corporate filler.',
  },
  {
    label: 'Automation systems',
    text:
      'Thinks in repeatable systems: reducing manual work, connecting tools, and making operations run cleaner through structured automation.',
  },
  {
    label: 'Operations cleanup',
    text:
      'Good at noticing messy workflows, repeated manual effort, unclear ownership, and missing structure, then turning them into cleaner systems.',
  },
  {
    label: 'Partnership and outreach thinking',
    text:
      'Useful for Project GRID-style work: finding collaborators, explaining the program clearly, and coordinating students, mentors, judges, and community organizations.',
  },
  {
    label: 'Outreach writing',
    text:
      'Can frame a program for partners, NGOs, institutions, students, mentors, and judges without making the ask feel vague.',
  },
  {
    label: 'Community coordination',
    text:
      'Understands the human side of programs: keeping students moving, partners informed, and collaborators aligned.',
  },
  {
    label: 'Founder execution',
    text:
      'Does not only brainstorm. Moves from idea to copy, page, workflow, outreach, prototype, and iteration fast.',
  },
  {
    label: 'Learning architecture',
    text:
      'Shapes academic tools and programs around how students actually study, revise, practice, forget, panic, and recover.',
  },
  {
    label: 'Health-tech product thinking',
    text:
      'Can think about early screening tools, clinical-context constraints, testing signals, and careful public claims without overhyping a prototype.',
  },
  {
    label: 'Founder-brand building',
    text:
      'Understands that the public profile, search result, project proof, LinkedIn, site copy, and visual presence all have to tell one coherent story.',
  },
  {
    label: 'Credible storytelling',
    text:
      'Turns proof, roles, programs, and outcomes into a sharp public narrative while keeping every claim defensible.',
  },
]

const partners = [
  {
    label: 'Apple',
    text:
      'Official Aurora prize partner connected to the overall winning team prize and one of the strongest public brand signals around the program.',
  },
  {
    label: 'Featherless AI',
    text:
      'Aurora AI infrastructure partner supporting builders with LLM credits, technical support, and the kind of tooling that makes an AI hackathon feel real.',
  },
  {
    label: 'Microwrld',
    text:
      'Project GRID collaboration connected to student innovation, outreach, and builder-community momentum.',
  },
  {
    label: 'IIT Delhi Outreach Department / TOH',
    text:
      'Metamorphosis outreach collaboration where you were part of the organizing team and your NGO served as the outreach partner.',
  },
  {
    label: 'NGOs and community organizations',
    text:
      'Community-side collaborators for problem statements, outreach, student participation, and challenge planning around real civic and social problems.',
  },
]

const impact = [
  {
    label: '30+ countries',
    text:
      'Aurora reached students across 30+ countries, showing that Project GRID can convene student builders beyond one school, city, or country.',
  },
  {
    label: '200-team shortlist',
    text:
      'The Aurora selection funnel moves from open submissions into a 200-team Stage 2 shortlist, which makes the program feel competitive and structured.',
  },
  {
    label: 'Top 20 finalist path',
    text:
      'Aurora pushes top teams toward finalist pitching, judge review, and a Project GRID incubation path instead of ending as a one-weekend event.',
  },
  {
    label: 'Hundreds of ideas',
    text:
      'Public Aurora recap language frames the program as hundreds of ideas converging on one student-led global stage.',
  },
  {
    label: '4 tracks and live judging',
    text:
      'Aurora is structured around four tracks, live virtual finalist pitches, independent judge scoring, and impact as part of the judging criteria.',
  },
  {
    label: 'Build-to-incubation pipeline',
    text:
      'Project GRID is framed as more than event management: the strongest student ideas are supposed to move toward mentorship, refinement, and possible implementation.',
  },
]

const projects = [
  {
    name: 'Topperly',
    role: 'CEO / Founder',
    text: 'Student-first learning product for preparation, practice, revision, and academic workflow clarity.',
    points: [
      'Built around the real daily pressure of students: knowing what to study, practicing properly, revising on time, and keeping academic work organized.',
      'The strongest direction is a Class 12-focused learning system with resources, courses, question practice, mock papers, revision support, practical work, and CS help.',
      'The role is founder execution: shaping the use case, deciding what is actually useful, and turning rough product ideas into working surfaces.',
    ],
  },
  {
    name: 'Project GRID',
    role: 'Co-founder / CTO',
    text:
      'Student-run innovation nonprofit building serious programs where young builders face real problems, mentors, judges, tracks, and execution pressure.',
    details:
      'Aurora Global Hackathon, Metamorphosis, Project Learn, GRID Community, NGO-sourced challenge planning, judging, outreach, and student-builder execution.',
    points: [
      'The core idea is to move students from loose ideas into execution through structured programs, challenge tracks, mentorship, judging, and technical direction.',
      'The CTO side is not only code. It includes program architecture, technical planning, collaborator-facing systems, challenge structures, and student-builder workflows.',
      'The public-facing signal is Aurora, while the broader portfolio includes outreach, learning programs, hardware tracks, NGO-sourced problem statements, and incubation paths.',
    ],
    programs: [
      {
        name: 'Aurora Global Hackathon',
        text:
          'Global, fully-online student innovation tournament where builders move from concept to prototype to pitch through staged selection, judging, finalist rounds, and incubation direction.',
      },
      {
        name: 'Metamorphosis',
        text:
          'Outreach and innovation program where you were part of the organizing team, with your NGO serving as the outreach partner of IIT Delhi Outreach Department and TOH.',
      },
      {
        name: 'Project Learn',
        text:
          'Community learning program connected to practical innovation, real-world problem discovery, and student-facing execution instead of passive learning.',
      },
      {
        name: 'GRID Community',
        text:
          'Student builder community around technology, entrepreneurship, applied problem solving, peer-led execution, and serious project momentum.',
      },
      {
        name: 'National challenge planning',
        text:
          'Challenge model built around verified problem statements, public-safe collaborator summaries, and community problem solving.',
      },
    ],
  },
  {
    name: 'Aestrum',
    role: 'Co-founder / CTO',
    text: 'Product, automation, and interface studio for polished digital systems, AI-assisted execution, and sharper online presence.',
    points: [
      'Focuses on websites, product interfaces, automation flows, and AI-assisted systems for people or businesses that need sharper execution.',
      'The role is technical and creative: shaping the interface, building the system, and making the digital surface feel polished enough to trust.',
      'The strongest public positioning is not generic agency work. It is productized execution across design, automation, and web systems.',
    ],
  },
  {
    name: 'Oroscan',
    role: 'Founding member / Co-developer',
    text: 'Oral cancer screening prototype connected to hospital-testing and health-tech workflow work.',
    points: [
      'Health-tech prototype focused on oral screening, early detection workflows, and clinical-context product thinking.',
      'The portfolio role is founding member / co-developer, which frames the contribution as early product and build work.',
      'The hospital-testing signal should be kept accurate and source-backed when the site goes public.',
    ],
  },
]

const proof = [
  {
    label: 'Young Changemaker Bootcamp Season 6',
    text:
      'Winner at IIT Delhi. Outside recognition that supports the student-founder story with competition proof, not only self-written project claims.',
  },
  {
    label: 'CES BBPS Hackathon 2.0',
    text:
      'Runner-up signal from school-level innovation work, showing early build-and-present experience before the bigger Project GRID/Aurora arc.',
  },
  {
    label: 'PWSAT scholarship',
    text:
      'Scholarship recipient, listed in the older portfolio notes as approximately INR 1 lakh.',
  },
  {
    label: 'Project GRID / Aurora reach',
    text:
      'Project GRID and Aurora have public proof around global student reach, staged selection, finalist judging, and incubation direction.',
  },
  {
    label: 'Oroscan hospital testing',
    text:
      'Prototype testing signal connected to Sir Ganga Ram Hospital. Keep this present, but avoid exaggerating it beyond the available proof.',
  },
]

function App() {
  if (window.location.pathname === '/game') {
    return <PixelPortfolioGame />
  }

  return (
    <main className="profile-page">
      <section className="profile-hero" aria-label="Tanishq Aggarwal profile">
        <div className="profile-copy">
          <h1>{profile.name}</h1>
          <p className="headline">{profile.headline}</p>
          <p className="about">
            I am a Class 12 student founder from Delhi turning student problems
            into education products, innovation programs, automation systems,
            AI-assisted interfaces, and early health-tech prototypes.
          </p>
          <div className="profile-meta" aria-label="Profile details">
            <span>{profile.location}</span>
            <span>{profile.school}</span>
          </div>
          <div className="profile-actions">
            <a href="/game">Play the portfolio</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`}>Email</a>
          </div>
        </div>

        <figure className="profile-photo">
          <img src={profile.photo} alt="Tanishq Aggarwal" width="900" height="900" />
        </figure>
      </section>

      <section className="profile-section" aria-label="Profile details">
        <h2>Profile</h2>
        <div className="expanded-list">
          {profilePoints.map((point) => (
            <article className="expanded-row" key={point.label}>
              <h3>{point.label}</h3>
              <p>{point.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="profile-section" aria-label="Interests">
        <h2>Interests</h2>
        <div className="expanded-list">
          {interests.map((item) => (
            <article className="expanded-row" key={item.label}>
              <h3>{item.label}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="profile-section" aria-label="Skills">
        <h2>Skills</h2>
        <div className="expanded-list">
          {skills.map((item) => (
            <article className="expanded-row" key={item.label}>
              <h3>{item.label}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="profile-section" aria-label="Collaborations">
        <h2>Collaborations</h2>
        <div className="expanded-list">
          {partners.map((item) => (
            <article className="expanded-row" key={item.label}>
              <h3>{item.label}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="profile-section" aria-label="Impact">
        <h2>Impact</h2>
        <div className="expanded-list">
          {impact.map((item) => (
            <article className="expanded-row" key={item.label}>
              <h3>{item.label}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="profile-section" aria-label="Projects">
        <h2>Building</h2>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project-row" key={project.name}>
              <div>
                <h3>{project.name}</h3>
                <p>{project.role}</p>
              </div>
              <div>
                <p>{project.text}</p>
                {project.details ? <p className="project-details">{project.details}</p> : null}
                {project.points ? (
                  <ul className="detail-list">
                    {project.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                ) : null}
                {project.programs ? (
                  <div className="program-list" aria-label="Project GRID programs">
                    {project.programs.map((program) => (
                      <div className="program-row" key={program.name}>
                        <strong>{program.name}</strong>
                        <p>{program.text}</p>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="profile-section compact" aria-label="Proof">
        <h2>Proof</h2>
        <div className="expanded-list">
          {proof.map((item) => (
            <article className="expanded-row" key={item.label}>
              <h3>{item.label}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="profile-footer">
        <strong>{profile.email}</strong>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          linkedin.com/in/tanishq-aggarwal-
        </a>
      </footer>
    </main>
  )
}

export default App
