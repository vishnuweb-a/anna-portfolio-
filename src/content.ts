export const profile = {
 name: 'Vaibhavi Mithraa M',
 title: 'Film strategist · IP consultant · Business strategist',
 headline: 'The person behind the strategy.',
 intro: 'I work where creative vision meets the decisions that make it real. From the invisible pen to the world screen, I connect stories, systems and markets.',
 review: true,
 email: '', // Set only after founder approval.
 siteUrl: '', // Set production canonical origin before launch.
 inquiryEndpoint: '', // Set HTTPS lead endpoint after server-side validation and consent review.
}
export const chapters = [
 ['The Spark','Curiosity before certainty','The beginnings of a journey through people, stories, commerce and culture. The details of education and early influences will be added after founder review.'],
 ['The Numbers','The discipline of finance','A foundation in the finance environment shaped a practical language of value, diligence, risk and opportunity.'],
 ['The Stage','Building moments across borders','Live experiences bring together audiences, people, deadlines and the orchestration of many moving parts.'],
 ['The Invisible Pen','Finding a voice behind the scenes','Ghostwriting and creative development taught the importance of voice, trust, anonymity and respect for authorship.'],
 ['The Transformer','From writing to developing writers','Story development and script doctoring connect the emotional core of a story with its structure and clarity.'],
 ['Many Tongues','Culture changes the story','Language-market thinking means understanding context and audiences, not simply translating words.'],
 ['The Architect','Before the camera rolls','Screenplay and pre-production consulting bring creative decisions, schedules, departments and feasibility together.'],
 ['The Asia Strategist','Beyond one market','International film strategy is about cultural calibration, rights, packaging and the appropriate path to an audience.'],
 ['The Founder & Mentor','Building systems for creative people','Asta Katha House and ZEEBRAA Creation represent distinct proposed approaches to story development and filmmaking ecosystems.'],
 ['What Comes Next','The future of creative work','Exploring intellectual property, emerging formats, AI-supported workflows and cross-border business with human craft at the center.'],
] as const
export const services = [
 {slug:'film-strategy',num:'01',title:'Story to screen',category:'FILM & DEVELOPMENT',headline:'A film is a story. It is also a sequence of decisions.',description:'From a premise or overlooked screenplay to a coherent development roadmap and production-ready plan.',items:['Story diagnosis & narrative architecture','Screenwriting, adaptation & script doctoring','Pre-production feasibility & milestone planning','Film positioning & international launch strategy'],art:'film',intent:'Film / script strategy'},
 {slug:'ip-and-markets',num:'02',title:'IP & global markets',category:'RIGHTS & DISTRIBUTION',headline:'Protect the story. Prepare the rights. Understand the market.',description:'Connect content, formats, rights and the most relevant territories for a project to travel.',items:['Rights inventory & chain-of-title readiness','Content acquisition & slate packaging','Asia cinema & cross-border market mapping','Series, feature & vertical microdrama strategies'],art:'markets',intent:'IP / cross-border'},
 {slug:'business-advisory',num:'03',title:'Business & growth',category:'BRAND & VENTURE STRATEGY',headline:'Storytelling trained my instincts. Finance sharpened my structure.',description:'Make the next decision clearer for founders, brands and businesses exploring growth.',items:['Business diagnosis & positioning','Go-to-market & brand storytelling','Retail, franchise & expansion strategy','Cross-border partner mapping'],art:'business',intent:'Business / brand / growth'},
 {slug:'mentorship',num:'04',title:'People & craft',category:'MENTORSHIP',headline:'Help the storyteller find their own voice.',description:'A cross-craft view of filmmaking, creative development and knowledge-sharing.',items:['Writer & filmmaker development','Creative leadership & decision-making','Integrated filmmaking craft frameworks','Human-led AI-supported workflows'],art:'craft',intent:'Founder mentorship'},
 {slug:'press-speaking',num:'05',title:'Ideas in conversation',category:'SPEAKING & PARTNERSHIPS',headline:'The business of stories deserves better conversations.',description:'Explore thoughtful conversations around cinema, intellectual property, creativity and growth.',items:['Film and IP strategy','Lessons from finance, events and story development','Cross-border creative collaboration','Mentorship and future-facing filmmaking'],art:'talk',intent:'Speaking / media'},
] as const
export const paths = [
 {label:'I have a screenplay or film',title:'Develop a story worth making.',desc:'Story diagnostics, development roadmap and pre-production planning.',slug:'film-strategy'},
 {label:'I represent a producer / platform',title:'Make content market-ready.',desc:'IP readiness, rights inventory and acquisition packaging.',slug:'ip-and-markets'},
 {label:'I work across markets',title:'Find the right path across borders.',desc:'Territory mapping, positioning and format readiness.',slug:'ip-and-markets'},
 {label:'I run a business',title:'Make growth a clearer decision.',desc:'Brand positioning, retail models and expansion planning.',slug:'business-advisory'},
 {label:'I want a mentor',title:'Build confidence in your craft.',desc:'Creative development and an integrated view of filmmaking.',slug:'mentorship'},
 {label:'I want a speaker or partner',title:'Bring meaningful ideas together.',desc:'Conversation, strategy and collaborative opportunities.',slug:'press-speaking'},
] as const
export const ventures = [
 {name:'Asta Katha House',tag:'STORY / PRE-PRODUCTION',desc:'A proposed ecosystem for story development, film strategy, pre-production and feature-film or web-series IP. Rooted in respect for writers and their credit.',mark:'AK',status:'Proposed positioning'},
 {name:'ZEEBRAA Creation',tag:'CRAFT / FUTURE SYSTEMS',desc:'A proposed connected filmmaking ecosystem: craft mentorship, AI-supported workflows, vertical microdrama and cross-border film strategy.',mark:'Z',status:'Proposed positioning'},
] as const
export const essays = [
 {title:'Before the camera',category:'FILM SYSTEMS',body:'Strong pre-production makes creative intent legible to the people who will realize it. Align the script, departments, schedule and resources before uncertainty becomes cost.'},
 {title:'The business of stories',category:'IP & MARKETS',body:'A valuable story is not the same as a ready-to-license asset. Clear rights, thoughtful packaging, appropriate formats and a defined audience are separate decisions that need to connect.'},
 {title:'From the margin',category:'THE WRITING LIFE',body:'The invisible work of rewriting is often about listening. A story needs structure, but the process should preserve the writer’s voice and emotional intent.'},
]
export const intents=['Film / script strategy','IP / cross-border','Business / brand / growth','Founder mentorship','Speaking / media','Strategic partnership']
