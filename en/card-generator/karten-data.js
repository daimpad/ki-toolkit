// Englische Fassung, erzeugt von scripts/uebersetzen.py
const kartenData = [
  {
    "set": "Scenario",
    "titel": "Health & Care",
    "beschreibung": "An environment that deals with diagnosis, treatment, prevention and support for patients and care staff."
  },
  {
    "set": "Scenario",
    "titel": "City & Administration (Smart City)",
    "beschreibung": "Urban space and how it is run. Topics include public services, infrastructure, public safety and efficient processes at the town hall."
  },
  {
    "set": "Scenario",
    "titel": "Education & Learning",
    "beschreibung": "Settings such as schools, universities or professional training. Topics include personalised learning, teaching materials and knowledge management."
  },
  {
    "set": "Scenario",
    "titel": "Mobility & Logistics",
    "beschreibung": "Everything that moves: passenger transport (public and private), freight, supply chains and route planning."
  },
  {
    "set": "Scenario",
    "titel": "Environment & Agriculture",
    "beschreibung": "Protecting natural resources, monitoring environmental data, sustainable land use and better harvests."
  },
  {
    "set": "Scenario",
    "titel": "Production & Industry",
    "beschreibung": "The “smart factory”. Topics include quality control, predictive maintenance, robotics and supply chain management."
  },
  {
    "set": "Scenario",
    "titel": "Retail & E-Commerce",
    "beschreibung": "The shopping experience, online and offline. Topics include customer behaviour, personalised recommendations, stock-keeping and marketing."
  },
  {
    "set": "Scenario",
    "titel": "Energy & Utilities",
    "beschreibung": "Generating, distributing and using energy and water. Topics include grid stability, potential savings and renewable energy."
  },
  {
    "set": "Scenario",
    "titel": "Finance & Insurance",
    "beschreibung": "The world of banks and insurance companies. The focus is on fraud detection, risk assessment, customer advice and automated processes."
  },
  {
    "set": "Scenario",
    "titel": "Media & Culture",
    "beschreibung": "Creating and distributing content: journalism, entertainment (films, music), museums and the moderation of online content."
  },
  {
    "set": "Scenario",
    "titel": "Home & Everyday Life (Smart Home)",
    "beschreibung": "The private sphere. Topics include comfort, safety, energy management and assistance systems in people’s own homes."
  },
  {
    "set": "Scenario",
    "titel": "Research & Science",
    "beschreibung": "The academic world. Topics include analysing huge amounts of data, speeding up experiments and finding new patterns."
  },
  {
    "set": "Persona",
    "titel": "The Nurse",
    "beschreibung": "Works under great time pressure. Looks for relief from administrative tasks in order to have more time for patients."
  },
  {
    "set": "Persona",
    "titel": "The Patient",
    "beschreibung": "Wants to understand their own health better. Looks for reliable information, support in everyday life or a faster diagnosis."
  },
  {
    "set": "Persona",
    "titel": "The Urban Planner",
    "beschreibung": "Has to make complex decisions. Needs sound data to make the city more liveable and sustainable."
  },
  {
    "set": "Persona",
    "titel": "The Resident",
    "beschreibung": "Wants to feel safe and comfortable in the city. Looks for simple ways to communicate with the authorities or report problems."
  },
  {
    "set": "Persona",
    "titel": "The Teacher",
    "beschreibung": "Wants to respond to each pupil individually. Looks for tools to recognise different levels of learning and provide suitable materials."
  },
  {
    "set": "Persona",
    "titel": "The Student",
    "beschreibung": "Navigates a flood of information. Looks for efficient ways to learn, organise knowledge and prepare for exams."
  },
  {
    "set": "Persona",
    "titel": "The Farmer",
    "beschreibung": "Wants to farm sustainably. Looks for precise information (e.g. on irrigation, fertilising) to conserve resources and secure harvests."
  },
  {
    "set": "Persona",
    "titel": "The Dispatcher (Logistics)",
    "beschreibung": "Coordinates complex routes and schedules. Faces the challenge of managing delays and breakdowns in real time."
  },
  {
    "set": "Persona",
    "titel": "The Case Worker (Administration)",
    "beschreibung": "Processes repetitive applications every day. Looks for ways to speed up routine tasks in order to concentrate on complex cases."
  },
  {
    "set": "Persona",
    "titel": "The Customer Service Agent",
    "beschreibung": "Is the first point of contact for problems. Has to answer standard questions quickly and respond to individual concerns with empathy."
  },
  {
    "set": "Persona",
    "titel": "The Skilled Worker (Production)",
    "beschreibung": "Monitors complex machines. Wants to be warned early, before a fault occurs, to keep downtime to a minimum."
  },
  {
    "set": "Persona",
    "titel": "The Emergency Responder (Ambulance / Fire Service)",
    "beschreibung": "Has to make quick decisions under stress. Needs the most important information at a glance in confusing situations."
  },
  {
    "set": "Persona",
    "titel": "The Journalist",
    "beschreibung": "Has to check facts under time pressure. Looks for tools to analyse large amounts of text (e.g. reports, social media) quickly."
  },
  {
    "set": "Persona",
    "titel": "The Older Person",
    "beschreibung": "Wants to live independently for as long as possible. Looks for discreet technical support that provides safety without being patronising."
  },
  {
    "set": "Mission",
    "titel": "Relieve Public Services",
    "beschreibung": "Automate recurring enquiries, reduce waiting times, prioritise tickets."
  },
  {
    "set": "Mission",
    "titel": "Simplify Care Records",
    "beschreibung": "Dictation → structured record, fewer clicks, more time for people."
  },
  {
    "set": "Mission",
    "titel": "Manage Public Transport in Real Time",
    "beschreibung": "Predict delays, secure connections, send push updates at the stop."
  },
  {
    "set": "Mission",
    "titel": "Make Applications Understandable",
    "beschreibung": "People understand what official letters and forms say. Achieved when they know the next step without having to ask."
  },
  {
    "set": "Mission",
    "titel": "Find the Right Help",
    "beschreibung": "People seeking advice reach the right office straight away. Achieved when nobody is passed on again and again."
  },
  {
    "set": "Mission",
    "titel": "Give Advice in Their Own Language",
    "beschreibung": "Advice works even without a shared language. Achieved when both sides have understood the same thing and private matters stay private."
  },
  {
    "set": "Mission",
    "titel": "Live Independently",
    "beschreibung": "People get as much support in everyday life as they want. Achieved when they live in their own home and make their own decisions."
  },
  {
    "set": "Mission",
    "titel": "Notice Loneliness Early",
    "beschreibung": "Contact is made before someone withdraws completely. Achieved when a sign leads to a conversation, without anyone being monitored."
  },
  {
    "set": "Mission",
    "titel": "Report and Remove Barriers",
    "beschreibung": "Obstacles in buildings, on paths and in texts become known. Achieved when someone takes responsibility and the obstacle disappears."
  },
  {
    "set": "Mission",
    "titel": "Match Volunteers and Tasks",
    "beschreibung": "Tasks suit the volunteers’ time, skills and wishes. Achieved when they come back and no task is left undone."
  },
  {
    "set": "Mission",
    "titel": "Keep Knowledge in the Team",
    "beschreibung": "Experience stays in the organisation, even when someone leaves. Achieved when newcomers find the key answers without a long search."
  },
  {
    "set": "Data Source",
    "titel": "Images & Photos",
    "beschreibung": "Static visual data. (e.g. portraits, medical scans (MRI, X-ray), satellite images, product photos)."
  },
  {
    "set": "Data Source",
    "titel": "Video Data",
    "beschreibung": "Moving images. (e.g. live streams from surveillance cameras, recorded interviews, drone footage)."
  },
  {
    "set": "Data Source",
    "titel": "Audio (Speech)",
    "beschreibung": "Human speech. (e.g. recordings of phone calls in a service centre, dictation, podcasts, voice commands)."
  },
  {
    "set": "Data Source",
    "titel": "Audio (Noises & Sounds)",
    "beschreibung": "Non-speech sounds. (e.g. machine noise in a factory, ambient noise in a city, heartbeats)."
  },
  {
    "set": "Data Source",
    "titel": "Text (Documents & Web)",
    "beschreibung": "Written content. (e.g. emails, PDF reports, social media posts, web page content, legal contracts)."
  },
  {
    "set": "Data Source",
    "titel": "Tabular Data (Structured Data)",
    "beschreibung": "Clearly structured information in rows and columns. (e.g. Excel lists, database extracts, financial reports, customer lists)."
  },
  {
    "set": "Data Source",
    "titel": "Sensor Data (Time Series)",
    "beschreibung": "Measurements recorded over time. (e.g. temperature curves, GPS positions, stock prices, fill levels)."
  },
  {
    "set": "Data Source",
    "titel": "Geodata (Spatial Data)",
    "beschreibung": "Information tied to a specific place. (e.g. digital maps (GIS data), address lists, locations of vehicle fleets)."
  },
  {
    "set": "Data Source",
    "titel": "User Interactions (Logs)",
    "beschreibung": "Data about user behaviour. (e.g. click paths on a website, time spent, search queries, app usage statistics)."
  },
  {
    "set": "Data Source",
    "titel": "Survey Data",
    "beschreibung": "Opinions or facts collected for a purpose. (e.g. answers from customer surveys, employee feedback, market research studies)."
  },
  {
    "set": "Data Source",
    "titel": "3D Data",
    "beschreibung": "Spatial models. (e.g. LIDAR scans from autonomous vehicles, 3D models of buildings (BIM), 3D scans of objects)."
  },
  {
    "set": "AI Capability",
    "titel": "Classification (Sorting Things)",
    "beschreibung": "The AI learns to assign data to a category. (e.g. Is this email “spam” or “not spam”?)."
  },
  {
    "set": "AI Capability",
    "titel": "Prediction / Regression (Forecasting a Value)",
    "beschreibung": "The AI learns to forecast a future numerical value. (e.g. How high will “sales” be next month?)."
  },
  {
    "set": "AI Capability",
    "titel": "Generation (Creating Something New)",
    "beschreibung": "The AI learns to create new content of its own based on patterns. (e.g. write a “text”, paint a “picture”)."
  },
  {
    "set": "AI Capability",
    "titel": "Detection (Finding & Marking)",
    "beschreibung": "The AI learns to locate elements within data. (e.g. find all “faces” in a video)."
  },
  {
    "set": "AI Capability",
    "titel": "Recommendation (Suggesting What Fits)",
    "beschreibung": "The AI learns to make suitable suggestions based on past behaviour. (e.g. Which “film” should you watch next?)."
  },
  {
    "set": "AI Capability",
    "titel": "Clustering (Grouping Things)",
    "beschreibung": "The AI finds hidden similarities in data on its own and forms groups. (e.g. find “customer segments”)."
  },
  {
    "set": "AI Capability",
    "titel": "Transcription (Speech to Text)",
    "beschreibung": "The AI learns to understand spoken language and output it as written text. (e.g. type up “dictation”)."
  },
  {
    "set": "AI Capability",
    "titel": "Translation (Language to Language)",
    "beschreibung": "The AI learns to transfer content from one language to another. (e.g. show a “website” in English)."
  },
  {
    "set": "AI Capability",
    "titel": "Anomaly Detection (Finding the Unusual)",
    "beschreibung": "The AI learns the “normal state” in order to report rare deviations. (e.g. “attempted fraud” with credit cards)."
  },
  {
    "set": "AI Capability",
    "titel": "Summarisation (Shortening Text)",
    "beschreibung": "The AI learns to extract the key points from long texts. (e.g. the “executive summary” of a report)."
  },
  {
    "set": "Interaction (Digital)",
    "titel": "Dashboard (Visualisation)",
    "beschreibung": "A graphical user interface that brings AI insights together. (e.g. charts that show predictions)."
  },
  {
    "set": "Interaction (Digital)",
    "titel": "Chatbot / Voice Assistant",
    "beschreibung": "An interface based on dialogue. The user interacts with the AI through written or spoken language."
  },
  {
    "set": "Interaction (Digital)",
    "titel": "App Notification (Push)",
    "beschreibung": "A short, proactive message on a mobile device. (e.g. a warning when a sensor reading is critical)."
  },
  {
    "set": "Interaction (Digital)",
    "titel": "Text Summary",
    "beschreibung": "The AI presents its result as a concise generated text. (e.g. the key points of a long document)."
  },
  {
    "set": "Interaction (Digital)",
    "titel": "Recommendation List",
    "beschreibung": "The AI shows a sorted list of suggestions. (e.g. “You might also like these products”)."
  },
  {
    "set": "Interaction (Digital)",
    "titel": "Highlighting / Overlay",
    "beschreibung": "The AI highlights information directly in the source medium. (e.g. circles detected objects in an image)."
  },
  {
    "set": "Interaction (Digital)",
    "titel": "Email / Report",
    "beschreibung": "A detailed, automated report that the AI creates and sends. (e.g. a weekly analysis report)."
  },
  {
    "set": "Interaction (Digital)",
    "titel": "Score / Traffic Light System",
    "beschreibung": "A simplified rating signal. (e.g. a credit score from 1 to 100; a “red”/“yellow”/“green” risk indicator)."
  },
  {
    "set": "Interaction (Digital)",
    "titel": "Sorted Work List",
    "beschreibung": "The AI prioritises tasks or information for a person. (e.g. “These customer enquiries are the most urgent”)."
  },
  {
    "set": "Interaction (Digital)",
    "titel": "API (Interface)",
    "beschreibung": "The AI makes its result available not to a person but to other software. (e.g. sends a prediction to an ERP system)."
  },
  {
    "set": "Interaction (Physical)",
    "titel": "Camera (Visual Input)",
    "beschreibung": "The AI “sees” the world through a lens. (e.g. a camera on a machine for quality control)."
  },
  {
    "set": "Interaction (Physical)",
    "titel": "Microphone (Audio Input)",
    "beschreibung": "The AI “hears” the world. (e.g. a microphone that records voice commands or machine noise)."
  },
  {
    "set": "Interaction (Physical)",
    "titel": "GPS Module (Location Input)",
    "beschreibung": "The AI knows its own exact position or that of an object. (e.g. location tracking for delivery vehicles)."
  },
  {
    "set": "Interaction (Physical)",
    "titel": "Simple Sensor (Button / Contact)",
    "beschreibung": "The AI registers a simple yes/no action. (e.g. a button that starts a process; a door contact)."
  },
  {
    "set": "Interaction (Physical)",
    "titel": "Environmental Sensor (Measurement Input)",
    "beschreibung": "The AI measures physical conditions. (e.g. sensors for temperature, humidity or air quality)."
  },
  {
    "set": "Interaction (Physical)",
    "titel": "LED / Status Light (Visual Output)",
    "beschreibung": "The AI gives a simple visual signal. (e.g. a light turns “red” when the AI detects an error)."
  },
  {
    "set": "Interaction (Physical)",
    "titel": "Loudspeaker (Audio Output)",
    "beschreibung": "The AI gives an acoustic signal or a spoken message. (e.g. a warning tone in case of danger; a generated announcement)."
  },
  {
    "set": "Interaction (Physical)",
    "titel": "Display / Screen (Detail Output)",
    "beschreibung": "The AI shows text or simple graphics on a physical screen. (e.g. a status message on a machine)."
  },
  {
    "set": "Interaction (Physical)",
    "titel": "Motor / Actuator (Movement Output)",
    "beschreibung": "The AI triggers a physical movement. (e.g. a motor opens or closes a valve; a lock is engaged)."
  },
  {
    "set": "Interaction (Physical)",
    "titel": "Simple Gripper (Robotics Output)",
    "beschreibung": "The AI controls a simple robot action. (e.g. a gripper arm that sorts objects detected by the AI off the conveyor belt)."
  },
  {
    "set": "Reflection",
    "titel": "Fairness & Bias",
    "beschreibung": "Discuss: Who does our AI solution favour? Who could it put at a disadvantage? Is our training data based on historical prejudice?"
  },
  {
    "set": "Reflection",
    "titel": "Explainability (XAI)",
    "beschreibung": "Discuss: Can we (or the user) understand why the AI arrives at a particular result? Or is it a “black box”?"
  },
  {
    "set": "Reflection",
    "titel": "Data Protection (GDPR)",
    "beschreibung": "Discuss: Which data do we collect, especially personal data? Do we have consent? Is the data stored securely?"
  },
  {
    "set": "Reflection",
    "titel": "Responsibility & Liability",
    "beschreibung": "Discuss: Who is responsible if the AI makes a mistake that causes damage? The developer, the operator or the user?"
  },
  {
    "set": "Reflection",
    "titel": "Safety & Robustness",
    "beschreibung": "Discuss: How easily can our system be tricked or manipulated? What happens if the system fails?"
  },
  {
    "set": "Reflection",
    "titel": "Human Oversight (Human in the Loop)",
    "beschreibung": "Discuss: Where and when must a human make the final decision or be able to overrule the AI?"
  },
  {
    "set": "Reflection",
    "titel": "Transparency (For Users)",
    "beschreibung": "Discuss: Do we make it clear that the user is interacting with an AI? Or do we give the impression that it is a human?"
  },
  {
    "set": "Reflection",
    "titel": "Environmental Footprint",
    "beschreibung": "Discuss: How much energy does our AI use (in training and in operation)? Is the benefit in proportion to the effort?"
  },
  {
    "set": "Reflection",
    "titel": "Impact on Society",
    "beschreibung": "Discuss: Which human skills or jobs could our AI replace? Does it serve to support people or purely to automate?"
  },
  {
    "set": "Reflection",
    "titel": "Data Sovereignty",
    "beschreibung": "Discuss: Who “owns” the data the AI uses? Who “owns” the results it produces? Are users in control?"
  },
  {
    "set": "Scenario",
    "titel": "Law & Justice",
    "beschreibung": "The field of law and legal advice. (e.g. AI-supported contract analysis, research in case databases, fraud detection)."
  },
  {
    "set": "Scenario",
    "titel": "Human Resources (HR)",
    "beschreibung": "The field of managing staff. (e.g. smart matching of applicants, analysis of employee feedback, skills management)."
  },
  {
    "set": "Scenario",
    "titel": "Cyber & Physical Security",
    "beschreibung": "Protecting digital and real-world systems. (e.g. intrusion detection in networks, analysis of security camera streams, phishing detection)."
  },
  {
    "set": "Persona",
    "titel": "The Manager",
    "beschreibung": "Makes strategic decisions. Looks for data-driven insights (business intelligence) to improve KPIs and manage risks."
  },
  {
    "set": "Persona",
    "titel": "The Creative (Designer / Author)",
    "beschreibung": "Creates new content. Looks for inspiration, support with routine tasks (e.g. image editing) or co-creation (e.g. text drafts)."
  },
  {
    "set": "Persona",
    "titel": "The IT Administrator",
    "beschreibung": "Keeps systems running. Looks for ways to predict system failures, classify support tickets automatically or find security gaps."
  },
  {
    "set": "Data Source",
    "titel": "Software Code",
    "beschreibung": "Source code written in various programming languages. (e.g. code repositories for error analysis or optimisation)."
  },
  {
    "set": "Data Source",
    "titel": "Biometric Data",
    "beschreibung": "Unique physical characteristics. (e.g. fingerprints, iris scans, facial recognition features, heart rate variability)."
  },
  {
    "set": "Data Source",
    "titel": "Network Traffic Data (Logs)",
    "beschreibung": "Communication logs between computers. (e.g. server logs, IP addresses, packet data for analysing system health or attacks)."
  },
  {
    "set": "AI Capability",
    "titel": "Optimisation (Process Control)",
    "beschreibung": "The AI learns to find the best possible result in a system with many variables. (e.g. the most efficient route in real time; controlling a power grid)."
  },
  {
    "set": "AI Capability",
    "titel": "Sentiment Analysis (Recognising Mood)",
    "beschreibung": "The AI learns to assess the emotional tone of texts. (e.g. recognise “positive”, “negative” or “neutral” customer reviews)."
  },
  {
    "set": "AI Capability",
    "titel": "Simulation (Modelling Systems)",
    "beschreibung": "The AI learns the rules of a complex system in order to play through “what if” scenarios. (e.g. simulate traffic flow, climate models)."
  },
  {
    "set": "Interaction (Digital)",
    "titel": "Smart Input Help (Assistance)",
    "beschreibung": "The AI supports the user while they type. (e.g. code completion (copilot), text suggestions when writing emails)."
  },
  {
    "set": "Interaction (Digital)",
    "titel": "Automated Workflow (Process Bot)",
    "beschreibung": "The AI works in the background and triggers processes. (e.g. an invoice is recognised, checked and automatically approved for payment)."
  },
  {
    "set": "Interaction (Digital)",
    "titel": "Augmented Reality Overlay (AR)",
    "beschreibung": "The AI overlays contextual information on a live image (via smartphone camera or AR glasses). (e.g. maintenance instructions on a machine)."
  },
  {
    "set": "Interaction (Physical)",
    "titel": "RFID / NFC Reader (Identification Input)",
    "beschreibung": "The AI receives input by scanning a chip. (e.g. identifying a component in production; access control)."
  },
  {
    "set": "Interaction (Physical)",
    "titel": "Haptic Feedback (Tactile Output)",
    "beschreibung": "The AI gives feedback through vibration or resistance. (e.g. a vibrating wristband warns the user; a controller offers resistance)."
  },
  {
    "set": "Interaction (Physical)",
    "titel": "Physical Print (2D/3D Output)",
    "beschreibung": "The AI creates a design that is sent directly to a printer. (e.g. a generated 3D model is printed; a report is printed out automatically)."
  },
  {
    "set": "Reflection",
    "titel": "Mental Health (Addiction Potential)",
    "beschreibung": "Discuss: How does the AI affect the user’s well-being? Does it encourage addictive behaviour (e.g. “doomscrolling”) or unnecessary stress?"
  },
  {
    "set": "Reflection",
    "titel": "Dual Use (Potential for Misuse)",
    "beschreibung": "Discuss: Could our AI solution (or its technology) easily be misused for harmful or manipulative purposes?"
  },
  {
    "set": "Reflection",
    "titel": "Accessibility",
    "beschreibung": "Discuss: Can people with physical or cognitive impairments (e.g. visual or motor impairments) use our AI solution?"
  }
];
