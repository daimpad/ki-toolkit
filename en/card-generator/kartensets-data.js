// Englische Fassung, erzeugt von scripts/uebersetzen.py
const kartenSets = [
  {
    "id": "public-administration",
    "name": "Public administration",
    "karten": [
      {
        "set": "Scenario",
        "titel": "Citizens’ Office",
        "beschreibung": "ID cards, change of address, driving licences: many requests in a small space. It is about appointments, waiting times and information that is clear straight away."
      },
      {
        "set": "Scenario",
        "titel": "Building & Planning",
        "beschreibung": "Building applications, development plans and public participation. It is about complete documents, short procedures and plans that non-experts understand."
      },
      {
        "set": "Scenario",
        "titel": "Social & Youth Services",
        "beschreibung": "Basic income support, housing benefit, youth welfare. It is about entitlements, deadlines and people in difficult situations."
      },
      {
        "set": "Scenario",
        "titel": "Public Order Office",
        "beschreibung": "Illegal parking, noise, businesses, events. It is about tips from the public, inspections and proportionate responses."
      },
      {
        "set": "Scenario",
        "titel": "Streets, Parks & Waste",
        "beschreibung": "Potholes, city trees, refuse collection. It is about spotting damage early and planning rounds that match the need."
      },
      {
        "set": "Scenario",
        "titel": "Immigration & Integration",
        "beschreibung": "Residence permits, naturalisation, language courses. It is about many languages, long procedures and reliable information."
      },
      {
        "set": "Scenario",
        "titel": "Council & Participation",
        "beschreibung": "Council meetings, papers, public dialogues. It is about decisions people can follow and about hearing many voices."
      },
      {
        "set": "Scenario",
        "titel": "Civil Protection",
        "beschreibung": "Floods, heatwaves, power cuts. It is about situation reports, clear warnings and help for those who need it first."
      },
      {
        "set": "Scenario",
        "titel": "Internal Services",
        "beschreibung": "Staff, procurement, files and mail. It is about processes nobody sees from outside and on which everything inside depends."
      },
      {
        "set": "Persona",
        "titel": "The Case Worker in Social Services",
        "beschreibung": "Decides on applications that matter a great deal. Needs complete documents and time for the difficult cases."
      },
      {
        "set": "Persona",
        "titel": "The Receptionist at the Town Hall",
        "beschreibung": "Answers the same questions every day and guides people through the building. Has to know who is responsible for what."
      },
      {
        "set": "Persona",
        "titel": "The Head of Department",
        "beschreibung": "Is responsible for deadlines, budget and team. Looks for relief that is legally sound and that the staff council supports."
      },
      {
        "set": "Persona",
        "titel": "The Single Mother",
        "beschreibung": "Deals with official matters on her phone late in the evening. Needs short routes and does not want to enter anything twice."
      },
      {
        "set": "Persona",
        "titel": "The Newcomer",
        "beschreibung": "Knows neither the offices nor their language. Needs information he understands and someone he can ask."
      },
      {
        "set": "Persona",
        "titel": "The Pensioner without a Smartphone",
        "beschreibung": "Wants to speak to someone at the counter or on the phone. Should be no worse off than people who do everything online."
      },
      {
        "set": "Persona",
        "titel": "The Owner of a Small Business",
        "beschreibung": "Needs permits before she can work. Every week of waiting costs her money."
      },
      {
        "set": "Persona",
        "titel": "The Volunteer Councillor",
        "beschreibung": "Reads hundreds of pages of council papers in the evenings. Wants to know what matters most and what is still open."
      },
      {
        "set": "Persona",
        "titel": "The Municipal IT Manager",
        "beschreibung": "Keeps many specialist systems running with few staff. Watches over data protection, interfaces and dependence on suppliers."
      },
      {
        "set": "Mission",
        "titel": "Decide Faster",
        "beschreibung": "Complete applications no longer wait for weeks. Achieved when processing times fall and the decisions are still correct."
      },
      {
        "set": "Mission",
        "titel": "Complete Documents First Time",
        "beschreibung": "Gaps are noticed while people fill in the form. Achieved when hardly anyone has to submit anything later."
      },
      {
        "set": "Mission",
        "titel": "Offer Benefits Proactively",
        "beschreibung": "People learn what they are entitled to without having to search. Achieved when more of those entitled receive their benefit."
      },
      {
        "set": "Mission",
        "titel": "Write Clearly",
        "beschreibung": "Letters and decisions stay legally sound and are still understood. Achieved when fewer people have to call and ask."
      },
      {
        "set": "Mission",
        "titel": "Repair Damage Early",
        "beschreibung": "Potholes, diseased trees and broken lamps are noticed before anything happens. Achieved when reports turn into repairs."
      },
      {
        "set": "Mission",
        "titel": "Read Every Comment",
        "beschreibung": "In public consultations every contribution counts, including the quiet ones. Achieved when everyone can see what became of their comment."
      },
      {
        "set": "Mission",
        "titel": "Get New Staff Up to Speed",
        "beschreibung": "Rules and tricks of the trade can be found even when experienced staff retire. Achieved when new colleagues decide confidently after a few weeks."
      },
      {
        "set": "Mission",
        "titel": "Warn Everyone in an Emergency",
        "beschreibung": "Warnings arrive in time, also for people without a smartphone. Achieved when everyone affected knows what to do."
      },
      {
        "set": "Mission",
        "titel": "Mail to the Right Desk",
        "beschreibung": "Incoming mail goes straight to the team responsible. Achieved when nothing is left lying around and nobody has to search for files."
      },
      {
        "set": "Data Source",
        "titel": "Applications & Forms",
        "beschreibung": "Details and evidence that people submit on paper or online. (e.g. building application, housing benefit application, payslip)."
      },
      {
        "set": "Data Source",
        "titel": "Registers & Specialist Systems",
        "beschreibung": "Structured data from the offices’ software. (e.g. population register, trade register, vehicle registration)."
      },
      {
        "set": "Data Source",
        "titel": "Rules & By-Laws",
        "beschreibung": "The rules on which decisions are based. (e.g. laws, internal instructions, fee schedules, development plans)."
      },
      {
        "set": "Data Source",
        "titel": "Decisions & Files",
        "beschreibung": "Earlier decisions and the reasons for them. (e.g. electronic files, objections, court rulings)."
      },
      {
        "set": "Data Source",
        "titel": "Enquiries & Reports",
        "beschreibung": "What people write or say to the administration. (e.g. emails, phone calls, defect reports with photos)."
      },
      {
        "set": "Data Source",
        "titel": "Maps & Aerial Images",
        "beschreibung": "Data linked to a place. (e.g. land register maps, utility plans, tree inventory, drone images)."
      },
      {
        "set": "Data Source",
        "titel": "Council Papers",
        "beschreibung": "Documents from the council and its committees, mostly public. (e.g. proposals, minutes, resolutions, budgets)."
      },
      {
        "set": "Data Source",
        "titel": "Measurements from the City",
        "beschreibung": "Data from sensors and meters. (e.g. water levels, traffic counts, air quality, container fill levels)."
      },
      {
        "set": "Data Source",
        "titel": "Open Data",
        "beschreibung": "Freely available data that anyone may use. (e.g. official statistics, open data portals, weather data)."
      },
      {
        "set": "Reflection",
        "titel": "Who Really Decides?",
        "beschreibung": "Discuss: Does the AI only prepare the decision, or does everyone follow it in the end? Where is discretion needed that only a human may exercise?"
      },
      {
        "set": "Reflection",
        "titel": "Giving Reasons",
        "beschreibung": "Discuss: Can we explain to the person affected how the decision was reached? Would the reasons stand up in court?"
      },
      {
        "set": "Reflection",
        "titel": "Access without the Internet",
        "beschreibung": "Discuss: Who cannot cope with our solution? Is there still a way via counter, telephone or letter?"
      },
      {
        "set": "Reflection",
        "titel": "Equal Treatment",
        "beschreibung": "Discuss: Are people treated differently depending on their name, neighbourhood or language? How would we even notice?"
      },
      {
        "set": "Reflection",
        "titel": "Data Only for Its Purpose",
        "beschreibung": "Discuss: What was this data originally collected for? May we use it here, and on what legal basis?"
      },
      {
        "set": "Reflection",
        "titel": "Dependent on the Supplier",
        "beschreibung": "Discuss: Where is the data processed, and who controls the system? Could we still get away from it in five years?"
      },
      {
        "set": "Reflection",
        "titel": "Staff Council & Team",
        "beschreibung": "Discuss: What changes for employees? Are the staff council and the data protection officer involved from the start?"
      },
      {
        "set": "Reflection",
        "titel": "Wrong Information from the Authority",
        "beschreibung": "Discuss: What happens if the AI says something wrong and someone relies on it? Who puts it right?"
      },
      {
        "set": "Reflection",
        "titel": "Open to the Public",
        "beschreibung": "Discuss: Do citizens know where we use AI? Is it written somewhere that everyone can find and understand?"
      }
    ]
  },
  {
    "id": "civil-society",
    "name": "Civil society",
    "karten": [
      {
        "set": "Scenario",
        "titel": "Advice & Support",
        "beschreibung": "Advice centres for debt, addiction, displacement or violence. It is about trust, confidentiality and quick help."
      },
      {
        "set": "Scenario",
        "titel": "Food Banks & Neighbourly Help",
        "beschreibung": "Food, clothing, small everyday favours. It is about donations, distribution and rounds run by volunteers."
      },
      {
        "set": "Scenario",
        "titel": "Club Life",
        "beschreibung": "Sport, music, traditions. It is about members, dates and committee work after hours."
      },
      {
        "set": "Scenario",
        "titel": "Campaigns & Protest",
        "beschreibung": "Petitions, demonstrations, press work. It is about attention, solid facts and people who join in."
      },
      {
        "set": "Scenario",
        "titel": "Environment & Conservation",
        "beschreibung": "Counting species, tending land, reviewing plans. It is about data collected by many volunteers."
      },
      {
        "set": "Scenario",
        "titel": "Arriving After Displacement",
        "beschreibung": "The first months in a new country. It is about language, housing, dealing with authorities and mentoring."
      },
      {
        "set": "Scenario",
        "titel": "Donations & Grants",
        "beschreibung": "Applications, evidence, thank-you letters. It is about money that arrives in time and reports that are honest."
      },
      {
        "set": "Scenario",
        "titel": "Inclusion & Self-Help",
        "beschreibung": "People speak up for themselves. It is about exchange, access and aids that work in everyday life."
      },
      {
        "set": "Scenario",
        "titel": "Culture in the Neighbourhood",
        "beschreibung": "Community centres, choirs, festivals. It is about a programme for everyone, small budgets and an audience that helps to shape it."
      },
      {
        "set": "Persona",
        "titel": "The Volunteer with Little Time",
        "beschreibung": "Is happy to help, but only two hours a week. Wants to get started right away without filling in long forms."
      },
      {
        "set": "Persona",
        "titel": "The Volunteer Chair",
        "beschreibung": "Does the accounts, invitations and minutes after work. Has been looking for a successor for years."
      },
      {
        "set": "Persona",
        "titel": "The Volunteer Coordinator",
        "beschreibung": "Brings volunteers and tasks together. Juggles lists, cancellations and preferences."
      },
      {
        "set": "Persona",
        "titel": "The Person Seeking Advice",
        "beschreibung": "Often only comes when things are urgent. Has to pluck up courage and does not want to tell his story five times."
      },
      {
        "set": "Persona",
        "titel": "The Counsellor",
        "beschreibung": "Listens, clarifies and then writes everything down. Would like more time for conversations and less paperwork."
      },
      {
        "set": "Persona",
        "titel": "The Volunteer Interpreter",
        "beschreibung": "Interprets at the doctor’s and in government offices. Hears many hard stories and sometimes needs relief himself."
      },
      {
        "set": "Persona",
        "titel": "The Grants Officer at a Foundation",
        "beschreibung": "Reads many applications and wants to see impact. Needs comparable information without overwhelming small associations."
      },
      {
        "set": "Persona",
        "titel": "The Activist",
        "beschreibung": "Reacts quickly to news and rumours. Needs verified facts and protection from attacks online."
      },
      {
        "set": "Persona",
        "titel": "The Director of a Small Non-Profit",
        "beschreibung": "Runs a small team with many fixed-term projects. Looks for tools that are affordable and comply with data protection."
      },
      {
        "set": "Mission",
        "titel": "Less Paperwork, More Time",
        "beschreibung": "Reports and documentation take less effort. Achieved when the time saved benefits people."
      },
      {
        "set": "Mission",
        "titel": "Win New Volunteers",
        "beschreibung": "People find a commitment that suits them. Achieved when they are still there after three months."
      },
      {
        "set": "Mission",
        "titel": "Get Grant Applications Done",
        "beschreibung": "Small associations get funding too. Achieved when a good application no longer takes a whole month."
      },
      {
        "set": "Mission",
        "titel": "Distribute Donations Fairly",
        "beschreibung": "Food and goods go where they are needed. Achieved when less is wasted and nobody goes away empty-handed."
      },
      {
        "set": "Mission",
        "titel": "Counter False Reports",
        "beschreibung": "Rumours are spotted and answered factually. Achieved when the correct information arrives in time."
      },
      {
        "set": "Mission",
        "titel": "Everyone Has a Say",
        "beschreibung": "Meetings work with several languages, with and without disabilities. Achieved when people take part who used to stay silent."
      },
      {
        "set": "Mission",
        "titel": "Show Impact",
        "beschreibung": "The association knows what its work changes. Achieved when figures and stories match and are honest."
      },
      {
        "set": "Mission",
        "titel": "Spot Needs Early",
        "beschreibung": "Advice centres notice when an issue suddenly affects many people. Achieved when help is in place before the waiting list is full."
      },
      {
        "set": "Mission",
        "titel": "Observe Nature Together",
        "beschreibung": "Many eyes see more than a single survey. Achieved when the observations are so good that the authorities use them too."
      },
      {
        "set": "Data Source",
        "titel": "Membership Data",
        "beschreibung": "Names, contacts, fees and roles. (e.g. club software, spreadsheets, registration forms)."
      },
      {
        "set": "Data Source",
        "titel": "Counselling Notes",
        "beschreibung": "Confidential records of conversations. (e.g. case files, progress notes, anonymised statistics)."
      },
      {
        "set": "Data Source",
        "titel": "Donations & Funding",
        "beschreibung": "Figures and texts about money. (e.g. donation lists, funding guidelines, proof of how funds were used)."
      },
      {
        "set": "Data Source",
        "titel": "Rotas",
        "beschreibung": "Who helps when and where? (e.g. shift plans, volunteers’ skills, cancellations, routes)."
      },
      {
        "set": "Data Source",
        "titel": "Observations on the Ground",
        "beschreibung": "Data collected by volunteers. (e.g. bird photos, litter finds, obstacles on pavements)."
      },
      {
        "set": "Data Source",
        "titel": "Press & Social Media",
        "beschreibung": "What is being said in public. (e.g. articles, comments, press releases, hashtags)."
      },
      {
        "set": "Data Source",
        "titel": "Minutes & Annual Reports",
        "beschreibung": "The association’s memory. (e.g. resolutions, invitations, statutes, old project applications)."
      },
      {
        "set": "Data Source",
        "titel": "Stock & Donated Goods",
        "beschreibung": "What is there and what is missing. (e.g. stock lists, best-before dates, photos of furniture)."
      },
      {
        "set": "Data Source",
        "titel": "Voices of Those Affected",
        "beschreibung": "Feedback from the people concerned. (e.g. interviews, questionnaires, voice messages)."
      },
      {
        "set": "Reflection",
        "titel": "When Data Becomes Dangerous",
        "beschreibung": "Discuss: Who would our data put at risk if it fell into the wrong hands? What should we not store in the first place?"
      },
      {
        "set": "Reflection",
        "titel": "Not without Those Affected",
        "beschreibung": "Discuss: Did the people it is meant for help to develop it? What do they say about it, and who is listening?"
      },
      {
        "set": "Reflection",
        "titel": "Confidential Conversations",
        "beschreibung": "Discuss: May an AI listen in or analyse? Do people seeking advice know, and can they say no without losing support?"
      },
      {
        "set": "Reflection",
        "titel": "Where People Are Needed",
        "beschreibung": "Discuss: Where does a machine help, and where is a person needed? What is lost when the conversation disappears?"
      },
      {
        "set": "Reflection",
        "titel": "When the Funding Ends",
        "beschreibung": "Discuss: Who pays for and maintains the solution after the project? What happens to the data then?"
      },
      {
        "set": "Reflection",
        "titel": "Does It Fit Our Values?",
        "beschreibung": "Discuss: Which supplier does the AI come from, and how does it make money? Can we justify that to our members?"
      },
      {
        "set": "Reflection",
        "titel": "Images of Hardship",
        "beschreibung": "Discuss: Do we show real people, invented images or none at all? Do texts and photos preserve people’s dignity?"
      },
      {
        "set": "Reflection",
        "titel": "Burden on Volunteers",
        "beschreibung": "Discuss: Does the solution take work off volunteers, or create more? Who takes care of it when something does not work?"
      },
      {
        "set": "Reflection",
        "titel": "Who Is Overlooked?",
        "beschreibung": "Discuss: Who does our service not reach so far? Does the AI make this gap smaller or larger?"
      }
    ]
  },
  {
    "id": "companies",
    "name": "Companies",
    "karten": [
      {
        "set": "Scenario",
        "titel": "Customer Service",
        "beschreibung": "Questions, complaints and returns by phone, email and chat. It is about quick answers that are correct and friendly."
      },
      {
        "set": "Scenario",
        "titel": "Manufacturing & Quality",
        "beschreibung": "Machines, shifts, inspections. It is about consistent quality, little scrap and equipment that keeps running."
      },
      {
        "set": "Scenario",
        "titel": "Purchasing & Warehouse",
        "beschreibung": "Orders, suppliers, stock levels. It is about having material when it is needed without overfilling the warehouse."
      },
      {
        "set": "Scenario",
        "titel": "Sales & Quotations",
        "beschreibung": "Enquiries, costings, negotiations. It is about suitable quotations and relationships that last for years."
      },
      {
        "set": "Scenario",
        "titel": "HR & Onboarding",
        "beschreibung": "Applications, first days at work, training. It is about fair selection and about people settling in well and staying."
      },
      {
        "set": "Scenario",
        "titel": "Accounting & Controlling",
        "beschreibung": "Invoices, receipts, month-end closing. It is about correct figures, fixed deadlines and irregularities that someone checks."
      },
      {
        "set": "Scenario",
        "titel": "Trades & Construction Sites",
        "beschreibung": "Measuring up, materials, deadlines, weather. It is about planning that works outdoors too, and records without scraps of paper."
      },
      {
        "set": "Scenario",
        "titel": "Product Development",
        "beschreibung": "Ideas, drafts, tests. It is about the knowledge of customers and technology that goes into new products."
      },
      {
        "set": "Scenario",
        "titel": "Health & Safety at Work",
        "beschreibung": "Accidents, noise, heavy loads, stress. It is about spotting dangers early and about rules that people actually follow."
      },
      {
        "set": "Persona",
        "titel": "The Hotline Agent",
        "beschreibung": "Handles sixty conversations a day. Needs the right answer immediately and backing when someone gets loud."
      },
      {
        "set": "Persona",
        "titel": "The Foreman in Production",
        "beschreibung": "Can tell by the sound whether a machine is running smoothly. Wants early warnings and still wants to decide himself."
      },
      {
        "set": "Persona",
        "titel": "The Managing Director of a Mid-Sized Firm",
        "beschreibung": "Is responsible for a hundred jobs. Wants to know what pays off and which risks she is taking."
      },
      {
        "set": "Persona",
        "titel": "The Apprentice",
        "beschreibung": "Is new and does not dare to ask everything twice. Learns best on a real workpiece."
      },
      {
        "set": "Persona",
        "titel": "The Field Sales Representative",
        "beschreibung": "Spends a lot of time in the car and writes reports in the evening. Wants to know before each visit what happened last time."
      },
      {
        "set": "Persona",
        "titel": "The Works Council Member",
        "beschreibung": "Makes sure new technology does not monitor or push out anyone. Wants to be asked early on."
      },
      {
        "set": "Persona",
        "titel": "The Regular Customer",
        "beschreibung": "Has been ordering for years and expects to be known. Gets annoyed when he ends up on hold."
      },
      {
        "set": "Persona",
        "titel": "The Fitter on the Construction Site",
        "beschreibung": "Wears gloves and has poor reception. Needs plans and answers without a lot of typing."
      },
      {
        "set": "Persona",
        "titel": "The Colleague About to Retire",
        "beschreibung": "Knows every exception and never wrote most of them down. Is happy to pass on his knowledge if someone asks."
      },
      {
        "set": "Mission",
        "titel": "Write Quotations Faster",
        "beschreibung": "An enquiry becomes a suitable quotation the same day. Achieved when more are accepted and the costing is right."
      },
      {
        "set": "Mission",
        "titel": "Prevent Breakdowns",
        "beschreibung": "Wear is noticed before the machine stops. Achieved when maintenance can be planned and emergencies are rare."
      },
      {
        "set": "Mission",
        "titel": "Less Scrap",
        "beschreibung": "Faults are detected where they occur. Achieved when less material ends up as waste and the cause is known."
      },
      {
        "set": "Mission",
        "titel": "Pass on Experience",
        "beschreibung": "Knowledge stays in the company even when someone leaves. Achieved when new staff find answers they used to have to phone someone for."
      },
      {
        "set": "Mission",
        "titel": "Invoices without Retyping",
        "beschreibung": "Receipts are read, matched and checked. Achieved when only special cases end up on someone’s desk."
      },
      {
        "set": "Mission",
        "titel": "Learn from Complaints",
        "beschreibung": "Complaints show what is wrong with the product. Achieved when the same complaint does not come back."
      },
      {
        "set": "Mission",
        "titel": "Work More Safely",
        "beschreibung": "Near misses are reported and analysed. Achieved when dangers disappear before anyone gets hurt."
      },
      {
        "set": "Mission",
        "titel": "Save Energy & Materials",
        "beschreibung": "The company knows where it is wasteful. Achieved when consumption per unit falls and quality stays the same."
      },
      {
        "set": "Mission",
        "titel": "Plan Demand Better",
        "beschreibung": "Staff and materials match the order situation. Achieved when less is left over and there is less overtime."
      },
      {
        "set": "Data Source",
        "titel": "Orders & Sales",
        "beschreibung": "Who buys what, when and how often? (e.g. inventory system, till data, online shop, returns)."
      },
      {
        "set": "Data Source",
        "titel": "Machine Data",
        "beschreibung": "Readings from running equipment. (e.g. temperature, vibration, power consumption, running times, fault messages)."
      },
      {
        "set": "Data Source",
        "titel": "Customer Enquiries",
        "beschreibung": "What customers ask and complain about. (e.g. emails, chat histories, call notes, reviews)."
      },
      {
        "set": "Data Source",
        "titel": "Quotations & Contracts",
        "beschreibung": "Texts with prices, deadlines and terms. (e.g. tenders, costings, framework agreements)."
      },
      {
        "set": "Data Source",
        "titel": "Technical Documents",
        "beschreibung": "Describe how something is built and repaired. (e.g. manuals, drawings, parts lists, maintenance reports)."
      },
      {
        "set": "Data Source",
        "titel": "Invoices & Receipts",
        "beschreibung": "Documents from accounting. (e.g. incoming invoices, delivery notes, bank statements, travel expenses)."
      },
      {
        "set": "Data Source",
        "titel": "Photos of the Workpiece",
        "beschreibung": "Images showing condition and faults. (e.g. inspection camera, phone photo of damage, photos before and after assembly)."
      },
      {
        "set": "Data Source",
        "titel": "Shift & Staff Plans",
        "beschreibung": "Who works when, and who can do what? (e.g. rotas, qualifications, holidays, sick leave)."
      },
      {
        "set": "Data Source",
        "titel": "Stock & Delivery Data",
        "beschreibung": "What is in stock and what is on its way? (e.g. stock levels, delivery times, shipment tracking, supplier ratings)."
      },
      {
        "set": "Reflection",
        "titel": "Monitoring at Work",
        "beschreibung": "Discuss: Can the data reveal how fast someone works? Who may see it, and how do we prevent misuse?"
      },
      {
        "set": "Reflection",
        "titel": "Works Council & Co-Determination",
        "beschreibung": "Discuss: When do we involve the works council and the staff? What would they ask first?"
      },
      {
        "set": "Reflection",
        "titel": "Trade Secrets",
        "beschreibung": "Discuss: Which data do we give to an AI provider? May customer data and formulas leave the company?"
      },
      {
        "set": "Reflection",
        "titel": "Does It Pay Off?",
        "beschreibung": "Discuss: What will the solution cost over three years, including upkeep, training and checks? Could there be a simpler way?"
      },
      {
        "set": "Reflection",
        "titel": "What Becomes of the Tasks?",
        "beschreibung": "Discuss: Whose work changes? What will these people do afterwards, and who has talked to them?"
      },
      {
        "set": "Reflection",
        "titel": "When the Result Is Wrong",
        "beschreibung": "Discuss: Who checks before anything goes out? Who answers to the customer for the mistake?"
      },
      {
        "set": "Reflection",
        "titel": "Fair Selection",
        "beschreibung": "Discuss: Does the AI influence who is hired or promoted? Who does it filter out, and would we notice?"
      },
      {
        "set": "Reflection",
        "titel": "Can We Still Do It Ourselves?",
        "beschreibung": "Discuss: Which skills are lost when the AI takes over? How do we keep working if it fails?"
      },
      {
        "set": "Reflection",
        "titel": "Honest with Customers",
        "beschreibung": "Discuss: Do we say openly where AI is involved? Can customers still reach a human being?"
      }
    ]
  },
  {
    "id": "older-people",
    "name": "Older people",
    "karten": [
      {
        "set": "Scenario",
        "titel": "Growing Old at Home",
        "beschreibung": "One’s own home, familiar routes, small obstacles. It is about safety, housekeeping and as much independence as possible."
      },
      {
        "set": "Scenario",
        "titel": "Doctors & Medication",
        "beschreibung": "Several practices, many tablets, little time. It is about understanding, remembering and making sure nothing gets lost."
      },
      {
        "set": "Scenario",
        "titel": "Life in a Care Home",
        "beschreibung": "Daily life, care and community under one roof. It is about dignity, activities and time for attention."
      },
      {
        "set": "Scenario",
        "titel": "Meeting Places & Leisure",
        "beschreibung": "Seniors’ café, choir, exercise group. It is about contacts, activities nearby and going back again."
      },
      {
        "set": "Scenario",
        "titel": "Out and About",
        "beschreibung": "Shopping, taking the bus, going for a walk. It is about benches, toilets, steps and safe ways home."
      },
      {
        "set": "Scenario",
        "titel": "Money & Official Letters",
        "beschreibung": "Pension, care level, bank transfers, contracts. It is about difficult letters and decisions nobody has to make alone."
      },
      {
        "set": "Scenario",
        "titel": "Family & Neighbours",
        "beschreibung": "Children far away, help from next door. It is about arrangements, closeness and boundaries that everyone respects."
      },
      {
        "set": "Scenario",
        "titel": "Taking Part Digitally",
        "beschreibung": "Video calls, online banking, booking appointments. It is about technology that makes sense and help that embarrasses nobody."
      },
      {
        "set": "Scenario",
        "titel": "Living with Dementia",
        "beschreibung": "The familiar stays, the new slips away. It is about orientation, safety and good moments, for relatives too."
      },
      {
        "set": "Persona",
        "titel": "The 82-Year-Old Living Alone",
        "beschreibung": "Manages well and wants to keep it that way. Wants help when she calls for it and otherwise to be left in peace."
      },
      {
        "set": "Persona",
        "titel": "The Husband Caring for His Wife",
        "beschreibung": "Looks after his wife day and night. Needs breaks, reliable information and someone who asks how he is."
      },
      {
        "set": "Persona",
        "titel": "The Daughter in Another City",
        "beschreibung": "Organises a lot by phone and worries. Wants to know how things are without controlling."
      },
      {
        "set": "Persona",
        "titel": "The Man with Early Dementia",
        "beschreibung": "Forgets names and appointments and notices it himself. Wants to have a say for as long as possible."
      },
      {
        "set": "Persona",
        "titel": "The Night-Shift Carer",
        "beschreibung": "Is responsible for thirty people. Needs to know who really needs her right now."
      },
      {
        "set": "Persona",
        "titel": "The Pensioner with a New Smartphone",
        "beschreibung": "Is curious and afraid of breaking something. Likes to learn, but at her own pace."
      },
      {
        "set": "Persona",
        "titel": "The Man Who Can Hardly See",
        "beschreibung": "Knows his home by heart, but outside it gets difficult. Relies on voice, touch and habit."
      },
      {
        "set": "Persona",
        "titel": "The Pensioner with Two Homes",
        "beschreibung": "Came here to work when she was young and stayed. In old age she prefers to speak her first language again."
      },
      {
        "set": "Persona",
        "titel": "The Volunteer Visitor",
        "beschreibung": "Drops in for a coffee every Thursday. Is often the first to notice when something is wrong."
      },
      {
        "set": "Mission",
        "titel": "Prevent Falls",
        "beschreibung": "Hazards at home and unsteady walking are noticed early. Achieved when fewer people fall and they still stay active."
      },
      {
        "set": "Mission",
        "titel": "Take Medication Correctly",
        "beschreibung": "The right tablet at the right time. Achieved when interactions are noticed and nobody loses track."
      },
      {
        "set": "Mission",
        "titel": "Stay Connected",
        "beschreibung": "Old friendships last, new ones begin. Achieved when people really meet or talk to each other."
      },
      {
        "set": "Mission",
        "titel": "Relieve Relatives",
        "beschreibung": "Care is spread over more shoulders. Achieved when carers can sleep, work and see friends again."
      },
      {
        "set": "Mission",
        "titel": "Preserve Memories",
        "beschreibung": "Life stories, photos and songs stay alive. Achieved when they lead to conversations between generations."
      },
      {
        "set": "Mission",
        "titel": "Protect Against Fraud",
        "beschreibung": "Fake grandchildren and forged emails are recognised. Achieved when people become suspicious in time and nobody feels ashamed."
      },
      {
        "set": "Mission",
        "titel": "Stay Mobile",
        "beschreibung": "Trips can be planned, even with a walking frame and plenty of breaks. Achieved when someone goes out alone again."
      },
      {
        "set": "Mission",
        "titel": "More Time for Care",
        "beschreibung": "Less paperwork and less walking back and forth. Achieved when the time saved benefits the residents."
      },
      {
        "set": "Mission",
        "titel": "Technology without Hurdles",
        "beschreibung": "Devices can be used without instructions, even with shaky hands. Achieved when nobody has to call the grandchildren."
      },
      {
        "set": "Data Source",
        "titel": "Health Readings",
        "beschreibung": "Measurements of the body over time. (e.g. blood pressure, blood sugar, weight, pulse, sleep)."
      },
      {
        "set": "Data Source",
        "titel": "Medication Plan & Findings",
        "beschreibung": "Documents from doctors and hospitals. (e.g. medication plan, doctors’ letters, lab results, vaccination record)."
      },
      {
        "set": "Data Source",
        "titel": "Movement at Home",
        "beschreibung": "Shows whether daily life is running as usual. (e.g. motion detectors, door contacts, electricity use, fall sensor)."
      },
      {
        "set": "Data Source",
        "titel": "Care Records",
        "beschreibung": "What carers write down. (e.g. care plan, fluid intake record, handover between shifts)."
      },
      {
        "set": "Data Source",
        "titel": "Voice & Speech",
        "beschreibung": "Recordings of conversations and calls. (e.g. voice commands, home emergency calls, voice messages, dialect)."
      },
      {
        "set": "Data Source",
        "titel": "Photos & Life Stories",
        "beschreibung": "Personal memories. (e.g. photo albums, letters, favourite songs, stories told)."
      },
      {
        "set": "Data Source",
        "titel": "Appointments & Contacts",
        "beschreibung": "Who comes when, and who can be called? (e.g. calendar, address book, care service, emergency numbers)."
      },
      {
        "set": "Data Source",
        "titel": "Letters & Contracts",
        "beschreibung": "Mail that nobody likes to open. (e.g. pension notice, care insurance, service charges, insurance policies)."
      },
      {
        "set": "Data Source",
        "titel": "Routes & Places",
        "beschreibung": "Information about the surroundings. (e.g. benches, public toilets, lifts, stops, slopes)."
      },
      {
        "set": "Reflection",
        "titel": "Help or Surveillance?",
        "beschreibung": "Discuss: Who can see when someone gets up, eats or leaves the house? Can the person switch it off at any time?"
      },
      {
        "set": "Reflection",
        "titel": "Consent and Dementia",
        "beschreibung": "Discuss: Who decides when someone no longer understands the technology? How do we notice that the person rejects it?"
      },
      {
        "set": "Reflection",
        "titel": "The Right to Be Unreasonable",
        "beschreibung": "Discuss: May someone eat cake although the app warns against it? Where does care end and patronising begin?"
      },
      {
        "set": "Reflection",
        "titel": "Does It Replace the Visit?",
        "beschreibung": "Discuss: Does the family come less often because the technology is keeping watch? What is missing when nobody rings the bell?"
      },
      {
        "set": "Reflection",
        "titel": "Images of Old Age",
        "beschreibung": "Discuss: How do we picture older people? Have we talked with them or only about them?"
      },
      {
        "set": "Reflection",
        "titel": "False Alarm & Silence",
        "beschreibung": "Discuss: What happens when there is a false alarm? And what if the AI misses a real emergency?"
      },
      {
        "set": "Reflection",
        "titel": "Deceptively Human",
        "beschreibung": "Discuss: Does the person know they are talking to a machine? Is it all right if they think of it as a friend?"
      },
      {
        "set": "Reflection",
        "titel": "Who Can Afford It?",
        "beschreibung": "Discuss: What does the solution cost per month? Does it also help people with a small pension or without internet?"
      },
      {
        "set": "Reflection",
        "titel": "Sharing Health Data with Family?",
        "beschreibung": "Discuss: Which readings concern children, care services or insurers? Who decides that, and can it be changed?"
      }
    ]
  },
  {
    "id": "schools",
    "name": "Schools",
    "karten": [
      {
        "set": "Scenario",
        "titel": "Lessons",
        "beschreibung": "One class, thirty minds, 45 minutes. It is about attention, clear explanations and tasks for different levels."
      },
      {
        "set": "Scenario",
        "titel": "Homework & Practice",
        "beschreibung": "Learning in the afternoon, at home or in after-school care. It is about help at the right moment without giving away the answer."
      },
      {
        "set": "Scenario",
        "titel": "Exams & Grades",
        "beschreibung": "Class tests, presentations, reports. It is about fair assessment and feedback that helps pupils move on."
      },
      {
        "set": "Scenario",
        "titel": "Inclusion & Support",
        "beschreibung": "Children with and without disabilities learn together. It is about aids, suitable materials and shared experiences."
      },
      {
        "set": "Scenario",
        "titel": "Settling into Class",
        "beschreibung": "New to the country, new to the school. It is about language, friendships and abilities nobody has noticed yet."
      },
      {
        "set": "Scenario",
        "titel": "School Office & Organisation",
        "beschreibung": "Cover lessons, rooms, sick notes, trips. It is about plans that keep changing and information that reaches everyone."
      },
      {
        "set": "Scenario",
        "titel": "School & Parents",
        "beschreibung": "Parents’ evenings, talks, messages. It is about trust, many languages and little time on both sides."
      },
      {
        "set": "Scenario",
        "titel": "Career Guidance",
        "beschreibung": "Work experience, applications, first plans. It is about strengths, opportunities in the region and detours that are allowed."
      },
      {
        "set": "Scenario",
        "titel": "Playground & Class Chat",
        "beschreibung": "Friendship, arguments, exclusion, online and offline. It is about getting along and about help before things escalate."
      },
      {
        "set": "Persona",
        "titel": "The Class Teacher",
        "beschreibung": "Teaches, comforts, makes phone calls and marks work in the evening. Wants to do justice to every child and stay healthy herself."
      },
      {
        "set": "Persona",
        "titel": "The Pupil Who Always Finishes First",
        "beschreibung": "Gets bored and then disrupts the class. Needs tasks that make him really think."
      },
      {
        "set": "Persona",
        "titel": "The Pupil Who Never Raises Her Hand",
        "beschreibung": "Often knows the answer and says nothing. Is more confident when she can think it over alone first."
      },
      {
        "set": "Persona",
        "titel": "The Boy with Reading Difficulties",
        "beschreibung": "Is good at maths and fails at the word problem. Wants to show what he can do without standing out."
      },
      {
        "set": "Persona",
        "titel": "The Pupil Who Is Just Learning the Language",
        "beschreibung": "Used to be top of her class. Understands the subject, but not the language yet."
      },
      {
        "set": "Persona",
        "titel": "The Head Teacher",
        "beschreibung": "Manages a shortage of time, rooms and staff. Has to take responsibility for new technology and bring everyone along."
      },
      {
        "set": "Persona",
        "titel": "The School Secretary",
        "beschreibung": "Knows every child and every form. Is interrupted every two minutes."
      },
      {
        "set": "Persona",
        "titel": "The Father on Shift Work",
        "beschreibung": "Wants to help but is at work during parents’ evening. Reads messages from school on his phone during breaks."
      },
      {
        "set": "Persona",
        "titel": "The School Social Worker",
        "beschreibung": "Knows the worries behind the bad grades. Needs trust and time, not files on children."
      },
      {
        "set": "Mission",
        "titel": "Learn at Your Own Pace",
        "beschreibung": "Every child works on what comes next for them. Achieved when nobody is bored and nobody is left behind."
      },
      {
        "set": "Mission",
        "titel": "Feedback That Helps",
        "beschreibung": "Pupils quickly learn what is good and what is still missing. Achieved when the next version is better."
      },
      {
        "set": "Mission",
        "titel": "Cover without Chaos",
        "beschreibung": "The timetable is ready before the first lesson starts. Achieved when fewer lessons are cancelled and everyone is informed."
      },
      {
        "set": "Mission",
        "titel": "Read Better",
        "beschreibung": "Children enjoy reading and understand what they read. Achieved when they keep reading of their own accord."
      },
      {
        "set": "Mission",
        "titel": "Spot What Is False",
        "beschreibung": "Young people check images, sources and claims. Achieved when they ask questions before sharing something."
      },
      {
        "set": "Mission",
        "titel": "Reach All Parents",
        "beschreibung": "Important messages get through, in every language and without jargon. Achieved when those who are usually absent come too."
      },
      {
        "set": "Mission",
        "titel": "Less Desk Work",
        "beschreibung": "Preparation and marking no longer take up every evening. Achieved when teachers have more time for children and for themselves."
      },
      {
        "set": "Mission",
        "titel": "See Through AI",
        "beschreibung": "Pupils know how AI works and where it goes wrong. Achieved when they can explain when to use it and when not to."
      },
      {
        "set": "Mission",
        "titel": "Notice Early When Something Is Wrong",
        "beschreibung": "Withdrawal, absences and conflicts do not go unnoticed. Achieved when a person starts a conversation before it is too late."
      },
      {
        "set": "Data Source",
        "titel": "Pupils’ Texts & Solutions",
        "beschreibung": "What pupils write, calculate and draw. (e.g. essays, workings, exercise book pages, presentations)."
      },
      {
        "set": "Data Source",
        "titel": "Learning Levels & Grades",
        "beschreibung": "Results over the school year. (e.g. tests, comparative assessments, support plans, reports)."
      },
      {
        "set": "Data Source",
        "titel": "Curricula & Textbooks",
        "beschreibung": "What is to be learned and with what. (e.g. curriculum, textbooks, worksheets, open educational resources)."
      },
      {
        "set": "Data Source",
        "titel": "Timetables & Room Plans",
        "beschreibung": "Who is where and when? (e.g. timetable, cover lessons, room bookings, supervision duties)."
      },
      {
        "set": "Data Source",
        "titel": "Traces from Learning Apps",
        "beschreibung": "Show how someone goes about learning. (e.g. time spent, failed attempts, skipped tasks)."
      },
      {
        "set": "Data Source",
        "titel": "Reading & Speaking Aloud",
        "beschreibung": "Recordings of voices. (e.g. reading aloud, pronunciation in a foreign language, presentations)."
      },
      {
        "set": "Data Source",
        "titel": "Messages & Letters to Parents",
        "beschreibung": "What goes back and forth between school and home. (e.g. emails, absence notes, invitations, forms)."
      },
      {
        "set": "Data Source",
        "titel": "Readings from Science Lessons",
        "beschreibung": "Data collected by pupils themselves. (e.g. temperature, plant growth, sound level, times in sport)."
      },
      {
        "set": "Data Source",
        "titel": "School Surveys",
        "beschreibung": "What pupils, parents and staff think. (e.g. school climate, canteen, wishes for the all-day programme)."
      },
      {
        "set": "Reflection",
        "titel": "Children Need More Protection",
        "beschreibung": "Discuss: Which data about minors do we really need? Who gives consent, and when do we delete it?"
      },
      {
        "set": "Reflection",
        "titel": "Did You Think of It Yourself?",
        "beschreibung": "Discuss: What do pupils still learn when the AI solves the task? Which effort matters, and which can we save?"
      },
      {
        "set": "Reflection",
        "titel": "Fair Grades",
        "beschreibung": "Discuss: May an AI suggest grades? Who does it disadvantage, and how can pupils object?"
      },
      {
        "set": "Reflection",
        "titel": "Equal Opportunities",
        "beschreibung": "Discuss: Does everyone have a device, internet and help at home? Does the gap between children get smaller or larger?"
      },
      {
        "set": "Reflection",
        "titel": "Who Has a Say?",
        "beschreibung": "Discuss: Have pupils, parents and staff been consulted? What happens if a family does not want to take part?"
      },
      {
        "set": "Reflection",
        "titel": "Feelings Stay Private",
        "beschreibung": "Discuss: Should an AI measure mood or attention? The EU bans emotion recognition in schools with few exceptions."
      },
      {
        "set": "Reflection",
        "titel": "Labelled for Life",
        "beschreibung": "Discuss: What remains on record when a child has a bad year? Can they make a fresh start?"
      },
      {
        "set": "Reflection",
        "titel": "Wrong but Convincing",
        "beschreibung": "Discuss: How do children notice that an answer is wrong? Who checks content before it is used in lessons?"
      },
      {
        "set": "Reflection",
        "titel": "What Only Teachers Can Do",
        "beschreibung": "Discuss: Which parts of teaching depend on the relationship? What must the AI never take over?"
      }
    ]
  },
  {
    "id": "adult-education",
    "name": "Adult education",
    "karten": [
      {
        "set": "Scenario",
        "titel": "Adult Education Centre",
        "beschreibung": "From pottery to tax returns. It is about a broad programme, full and empty courses and people of all ages."
      },
      {
        "set": "Scenario",
        "titel": "Language & Integration Courses",
        "beschreibung": "Learning the language in order to live and work here. It is about mixed groups, exams and daily life getting in the way."
      },
      {
        "set": "Scenario",
        "titel": "Learning to Read & Write",
        "beschreibung": "Basic skills for adults. It is about small steps, patience and a place where nobody needs to feel ashamed."
      },
      {
        "set": "Scenario",
        "titel": "Learning at Work",
        "beschreibung": "Training, safety briefings, new machines. It is about knowledge that reaches the workplace and time for it."
      },
      {
        "set": "Scenario",
        "titel": "Online Course",
        "beschreibung": "Learning at the kitchen table whenever it suits. It is about motivation, questions with nobody opposite and technology that does not get in the way."
      },
      {
        "set": "Scenario",
        "titel": "Civic Education",
        "beschreibung": "Democracy, history, media. It is about arguing with respect, reliable sources and forming one’s own opinion."
      },
      {
        "set": "Scenario",
        "titel": "Catching Up on Qualifications",
        "beschreibung": "Evening school alongside work and family. It is about perseverance, gaps in knowledge and the exam at the end."
      },
      {
        "set": "Scenario",
        "titel": "Educational Guidance",
        "beschreibung": "Which course is right, and who pays for it? It is about finding one’s way through the options, funding and realistic goals."
      },
      {
        "set": "Scenario",
        "titel": "Learning in Retirement",
        "beschreibung": "Finally time for art, languages or technology. It is about curiosity, company and learning without exams."
      },
      {
        "set": "Persona",
        "titel": "The Freelance Course Tutor",
        "beschreibung": "Teaches in three places and prepares unpaid. Needs good materials and reliability."
      },
      {
        "set": "Persona",
        "titel": "The Woman Returning to Work",
        "beschreibung": "Spent ten years with her children. Can do more than she thinks and is looking for the right way back in."
      },
      {
        "set": "Persona",
        "titel": "The Participant After the Early Shift",
        "beschreibung": "Comes to the evening course tired. Needs breaks, clear goals and exercises that fit into a bus ride."
      },
      {
        "set": "Persona",
        "titel": "The Man Who Can Hardly Read",
        "beschreibung": "Has found excuses for decades. Wants to read to his granddaughter and is afraid of the first step."
      },
      {
        "set": "Persona",
        "titel": "The Programme Planner",
        "beschreibung": "Plans courses six months ahead. Wants to know what people need before they ask for it."
      },
      {
        "set": "Persona",
        "titel": "The Man Retraining",
        "beschreibung": "Has to change careers at fifty. Has a lot of experience and little practice in studying."
      },
      {
        "set": "Persona",
        "titel": "The Engineer from Abroad",
        "beschreibung": "Works below her abilities until her degree is recognised. Is learning technical language alongside her job."
      },
      {
        "set": "Persona",
        "titel": "The Curious Retiree",
        "beschreibung": "Takes something different every term. Asks questions nobody is prepared for."
      },
      {
        "set": "Persona",
        "titel": "The Training Manager",
        "beschreibung": "Is supposed to get a whole company ready for AI. Looks for courses that also work on the shop floor."
      },
      {
        "set": "Mission",
        "titel": "Find the Right Course",
        "beschreibung": "People find what suits their goal, level and schedule. Achieved when fewer courses are abandoned."
      },
      {
        "set": "Mission",
        "titel": "Keep Going",
        "beschreibung": "Anyone who misses a session finds their way back in. Achieved when more people finish the course they started."
      },
      {
        "set": "Mission",
        "titel": "Make Skills Visible",
        "beschreibung": "Experience from work and life counts, even without a certificate. Achieved when nobody has to learn what they already know."
      },
      {
        "set": "Mission",
        "titel": "Prepare Courses Well",
        "beschreibung": "Tutors quickly find materials that suit the group. Achieved when preparation takes fewer evenings."
      },
      {
        "set": "Mission",
        "titel": "Encourage Learning",
        "beschreibung": "People with bad memories of school dare to try again. Achieved when people come who never signed up before."
      },
      {
        "set": "Mission",
        "titel": "Practise Between Sessions",
        "beschreibung": "Short exercises keep what was learned fresh. Achieved when the group does not start from scratch next time."
      },
      {
        "set": "Mission",
        "titel": "Pass Exams",
        "beschreibung": "Gaps are noticed early, not only in the exam. Achieved when participants know what they can do and what is still missing."
      },
      {
        "set": "Mission",
        "titel": "Offer What Is Needed",
        "beschreibung": "The programme follows local needs. Achieved when fewer courses are cancelled and new groups come."
      },
      {
        "set": "Mission",
        "titel": "Use AI with Confidence",
        "beschreibung": "Adults try out AI and know its limits. Achieved when they check results and sometimes reject them."
      },
      {
        "set": "Data Source",
        "titel": "Course Programme",
        "beschreibung": "All courses with content, place and price. (e.g. course descriptions, dates, rooms, tutors)."
      },
      {
        "set": "Data Source",
        "titel": "Registrations & Attendance",
        "beschreibung": "Who signs up, who comes, who drops out. (e.g. attendance lists, waiting lists, cancellations)."
      },
      {
        "set": "Data Source",
        "titel": "Placement Tests",
        "beschreibung": "Show where someone should start. (e.g. language test, maths test, self-assessment)."
      },
      {
        "set": "Data Source",
        "titel": "Course Materials",
        "beschreibung": "What people learn with. (e.g. handouts, slides, videos, worksheets, open educational resources)."
      },
      {
        "set": "Data Source",
        "titel": "Feedback",
        "beschreibung": "What participants say after the course. (e.g. feedback forms, ratings, conversations during breaks)."
      },
      {
        "set": "Data Source",
        "titel": "CVs & Certificates",
        "beschreibung": "Evidence of training and experience. (e.g. foreign degrees, job references, certificates)."
      },
      {
        "set": "Data Source",
        "titel": "Posts on the Learning Platform",
        "beschreibung": "What people write and click online. (e.g. forum, quiz results, submitted tasks)."
      },
      {
        "set": "Data Source",
        "titel": "Voice Recordings",
        "beschreibung": "Learners’ spoken language. (e.g. pronunciation exercises, role plays, oral exams)."
      },
      {
        "set": "Data Source",
        "titel": "Labour Market Figures",
        "beschreibung": "Show which skills are in demand. (e.g. job adverts, occupational forecasts, regional statistics)."
      },
      {
        "set": "Reflection",
        "titel": "Learning Stays Voluntary",
        "beschreibung": "Discuss: Does the AI nudge people in one direction? Can they reject its recommendations and take their own detours?"
      },
      {
        "set": "Reflection",
        "titel": "Experience Counts",
        "beschreibung": "Discuss: Does the AI recognise life experience, or does only what is on certificates count? Who falls through the cracks?"
      },
      {
        "set": "Reflection",
        "titel": "Consequences for Tutors",
        "beschreibung": "Discuss: Does the AI use their materials, and are they paid for it? Do fees disappear, or does the work get better?"
      },
      {
        "set": "Reflection",
        "titel": "Who Owns the Material?",
        "beschreibung": "Discuss: Where do the texts and images generated by the AI come from? May we use them in the course and pass them on?"
      },
      {
        "set": "Reflection",
        "titel": "Accent & Dialect",
        "beschreibung": "Discuss: Does speech recognition understand everyone equally well? Who gets worse results although their pronunciation is fine?"
      },
      {
        "set": "Reflection",
        "titel": "As Equals",
        "beschreibung": "Discuss: Does the AI talk to adults as if they were children? Can people make mistakes without being graded?"
      },
      {
        "set": "Reflection",
        "titel": "Who Is Left Out?",
        "beschreibung": "Discuss: Who has no device, no internet or no experience with it? What do we offer these people?"
      },
      {
        "set": "Reflection",
        "titel": "Learning Profile in the Wrong Hands",
        "beschreibung": "Discuss: May employers or job centres see how someone learns? What could they conclude from it?"
      },
      {
        "set": "Reflection",
        "titel": "Learning Together",
        "beschreibung": "Discuss: What only happens in a group? Is it lost when everyone learns with their own AI?"
      }
    ]
  }
];
