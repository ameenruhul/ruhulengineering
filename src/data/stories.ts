import images from './image-sources.json';
export type StoryImage = { src: string; alt: string; width: number; height: number; position?: string };
export type Story = { slug: string; category: string; group: 'Dream Projects' | 'Field Engineering' | 'Origin Stories'; title: string; name: string; summary: string; source: string; attribution: string; hero: StoryImage; gallery: StoryImage[]; sections: { heading: string; text: string }[] };
function photo(id: string, alt?: string, position = '50% 50%'): StoryImage {
  const asset = images.find(image => image.id === id)!;
  return { src: asset.local, alt: alt || asset.alt, width: asset.width, height: asset.height, position };
}
// Replace hero.src with /images/uploads/your-file.webp to change a photo without changing layout.
export const stories: Story[] = [
  {
    slug: 'ruhul-bikes-v1', category: 'DREAM PROJECT / MADE IN RAJSHAHI', group: 'Dream Projects', title: 'WE BUILT AN ELECTRIC BIKE.', name: 'Ruhul Bikes V1',
    summary: 'A self-funded dream, a local workshop, and the determination to put an electric bike on the road.',
    source: 'https://ameenruhul.site/blog/project4', attribution: 'A Ruhul Engineering prototype. Built in Rajshahi, Bangladesh.',
    hero: photo('bikes-v1-hero', 'An early Ruhul Bikes V1 ride test outside a Rajshahi workshop', '50% 0%'),
    gallery: [photo('bikes-v1-concept'), photo('bikes-v1-frame'), photo('bikes-v1-finished')],
    sections: [
      { heading: 'A bike for everyday life.', text: 'The ambition was personal: build a bike and ride it. The purpose went further—exploring locally made electric transport for everyday and delivery riders.' },
      { heading: 'From screen to workshop.', text: 'Ruhul and Safaiat Hossain began with an angular 3D concept. Materials, workshop capabilities and a self-funded budget reshaped the design. Centre-of-mass and stability problems demanded repairs and another round of thinking.' },
      { heading: 'Build. Ride. Rethink.', text: 'The published account documents frame construction and early ride tests, followed by a finished prototype. This is a development story, not a production launch or a certified vehicle specification.' },
      { heading: 'Keep the wheels turning.', text: 'The next ambition described in the original article is to put the prototype to practical use while continuing R&D. The lesson is already tangible: a drawing becomes useful through patient, local making.' },
    ],
  },
  {
    slug: 'muthosech', category: 'ENGINEERING FOR EVERYDAY LIFE', group: 'Field Engineering', title: "THE FARMER’S MIDNIGHT WALK.", name: 'MuthoSech — Smart Irrigation',
    summary: 'A remote irrigation idea that began with a simple question: why walk to a pump just to flip a switch?',
    source: 'https://ameenruhul.site/blog/project1', attribution: 'Founder project history, developed during the early Tinkers Technologies and Arduino Community Bangladesh period. Not presented as a Ruhul Engineering client delivery.',
    hero: photo('muthosech-prototype', 'MuthoSech prototype integrated into a pump control board on a brick wall'), gallery: [],
    sections: [
      { heading: 'Start with the walk.', text: 'The founder recalls farmers travelling through dark fields to operate irrigation pumps. MuthoSech explored how affordable sensing and remote control could reduce that burden.' },
      { heading: 'Listen to the soil.', text: 'The reported prototype combined capacitive soil-moisture sensing with an ESP32. Local Wi-Fi or GSM connectivity supported remote interaction; solar charging, deep sleep and switched sensor power informed the energy design.' },
      { heading: 'Two kinds of power.', text: 'The design separated low-voltage logic from high-voltage pump controls. The original article includes a control-board prototype and demonstration videos, rather than a quantified impact evaluation.' },
      { heading: 'Access is an engineering decision.', text: 'The aim was to reduce unnecessary travel, water use and energy use. These are project intentions, not independently measured savings.' },
    ],
  },
  {
    slug: 'truckmystry', category: 'CONNECTED MACHINES / FIELD NOTES', group: 'Field Engineering', title: 'WHEN TRUCKS STARTED TALKING.', name: 'Truckmystry — Fleet Telemetry',
    summary: 'Giving older trucks a digital voice, without asking their owners to replace the truck.',
    source: 'https://ameenruhul.site/blog/project3', attribution: 'Ruhul Engineering / ESP32 fleet telemetry. Field work described in the founder’s original account.',
    hero: photo('truck-telemetry-field', 'An open telemetry unit held in front of older yellow trucks'), gallery: [photo('truck-telemetry-enclosure')],
    sections: [
      { heading: 'Work with what is there.', text: 'Older trucks use resistive fuel senders and analog gauges. The retrofit challenge was to read that existing signal and make fuel behaviour visible.' },
      { heading: 'A signal needs context.', text: 'An auxiliary microcontroller digitises and filters the fuel signal for an ESP32. GPS and an IMU add movement and position information, helping distinguish changing road conditions from a fuel drop while parked.' },
      { heading: 'A road without a signal.', text: 'Local buffering and store-and-forward uploads were designed for intermittent connectivity. The source reports a six-week field trial on commercial TATA trucks; the account is not an independent validation.' },
      { heading: 'The next question.', text: 'Machine-learning-based filtering appears in the original article as future exploration. It is not represented here as an already deployed capability of this prototype.' },
    ],
  },
  {
    slug: 'field-irrigation', category: 'FIELD ENGINEERING / AGRICULTURE', group: 'Field Engineering', title: 'ENGINEERING BEYOND THE LAB.', name: 'Automated Field Irrigation',
    summary: 'Custom electronics meet real soil, solar power and the practical work of installation.',
    source: 'https://ameenruhul.site/blog/project2', attribution: 'Ruhul Engineering project for British American Tobacco (BAT) Bangladesh, as attributed in the original article.',
    hero: photo('irrigation-field', 'Ruhul beside a solar-powered irrigation installation in an agricultural field'), gallery: [photo('irrigation-pcb'), photo('irrigation-installation')],
    sections: [
      { heading: 'Let conditions guide control.', text: 'The project set out to control irrigation using soil-moisture and ambient-humidity readings, rather than relying solely on manual decisions.' },
      { heading: 'A board built for the job.', text: 'A custom PCB uses an ESP32-S3-WROOM, relay switching, sensor connections and visible status indicators. A purpose-designed enclosure brings the electronics into a deployable assembly.' },
      { heading: 'The field is part of the design.', text: 'The original account describes solar pole stations, installation, wiring checks and sensor calibration in the field. Multiple units were built, but no production-scale claim is made here.' },
      { heading: 'From circuit to system.', text: 'The story shows why power infrastructure, housing and installation belong in the engineering brief alongside firmware. The source does not provide independently verified water or energy savings.' },
    ],
  },
  {
    slug: 'barn-automation', category: 'INDUSTRIAL AUTOMATION / BUILT FOR THE FIELD', group: 'Field Engineering', title: 'THE BARN THAT LEARNED TO BREATHE.', name: 'Barn Automation',
    summary: 'Temperature, humidity and airflow, brought together in a practical control panel.',
    source: 'https://ameenruhul.site/blog/project5', attribution: 'Ruhul Engineering project for British American Tobacco (BAT) Bangladesh. Post-harvest tobacco-curing automation.',
    hero: photo('barn-field', 'Ruhul holding the barn automation controller in a crop field'), gallery: [photo('barn-control-panel'), photo('barn-installation')],
    sections: [
      { heading: 'After the harvest.', text: 'Curing depends on temperature, humidity and airflow. The project addressed the challenge of bringing more consistent control to a traditionally manual process.' },
      { heading: 'An interface for the workplace.', text: 'A keypad and touchscreen share the control panel. Electronics sit in a metal enclosure; temperature and humidity monitoring informs damper-control signals.' },
      { heading: 'See beyond the panel.', text: 'The published account describes remote readings and a web dashboard for following drying cycles. Barn layout and airflow were considered alongside electronics and software.' },
      { heading: 'Control in context.', text: 'The photographs document the prototype and its field setting. No quantified improvement in curing quality is asserted here: the engineering story is the integration of sensing, actuation and a usable interface.' },
    ],
  },
  {
    slug: 'a-blinking-led', category: 'OUR ROOTS / MAKER CULTURE', group: 'Origin Stories', title: 'IT STARTED WITH A BLINKING LED.', name: 'Arduino Community Bangladesh',
    summary: 'Before the studio, there was a robotics lab—and the discovery that a few lines of code could move the world.',
    source: 'https://ameenruhul.site/blog/chapter1', attribution: 'Founder journey: Arduino Community Bangladesh. A community initiative, not a commercial Ruhul Engineering project. Tinkers Technologies is a separate entity.',
    hero: photo('maker-lab', 'Hands wiring an LED circuit during an early Arduino robotics-lab experiment'), gallery: [photo('maker-community'), photo('maker-workshop')],
    sections: [
      { heading: 'Code becomes something you can touch.', text: 'At the University of Rajshahi, Ruhul and Munem Shahriar discovered Arduino through the robotics lab. Programming became tangible: a light blinked, a motor moved.' },
      { heading: 'Make room for other makers.', text: 'Arduino Community Bangladesh grew from a desire to connect isolated campus enthusiasts. The founder’s account traces hands-on events, including Arduino Day 2017, and learning across institutions.' },
      { heading: 'Learning in your own language.', text: 'Workshops exposed a need for Bengali learning resources. The founders went on to write books that helped learners move from circuit instructions toward problem solving.' },
      { heading: 'A thread that continues.', text: 'That experience informs the studio’s maker culture: start small, share learning and build from real questions. The community and Tinkers history remain distinct from Ruhul Engineering’s commercial work.' },
    ],
  },
];
export const categories = ['All stories', 'Dream Projects', 'Field Engineering', 'Origin Stories'] as const;
