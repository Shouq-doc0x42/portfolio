/* =====================================================================
   PORTFOLIO CONTENT — single source of truth
   Every entry below comes from Shouq's supplied materials:
     CV  = "Shouq Althubaiti CV - DFIR.pdf"
     REC = honor/recognition text.txt
     project pages and certificate / honor images in this folder.
   To add an item, copy an existing object and change the fields.
   Paths are relative to index.html; spaces and Arabic names are fine
   (they are URL-encoded at render time).
   ===================================================================== */

window.PORTFOLIO = {

  /* ---------------------------------------------------------------- */
  projects: [
    {
      id: "aman-ai",
      featured: true,
      title: "AMAN-AI",
      subtitle: "Wazuh SOC detection pack for organizations that build AI",
      category: ["ai-security", "soc"],
      year: "2026",
      caseNo: "EVD-2026-AMAN",
      cover: "project-aman-ai-soc-screenshots-dashboard-theme.png",
      images: [
        { src: "project-aman-ai-soc-screenshots-dashboard-theme.png", cap: "AMAN·AI Command Center dashboard on Wazuh" },
        { src: "project-aman-ai-soc-screenshots-email-alert.png", cap: "P1 e-mail alert — AI agent prompt-injection kill chain (UC-17)" },
        { src: "project-aman-ai-soc-screenshots-login.png", cap: "Branded owner-only login page" }
      ],
      summary: "A Wazuh 4.x detection pack with 30 custom use cases for an Ubuntu GPU/AI compute node and a Windows staff endpoint, covering classic intrusions and the threats specific to AI teams.",
      problem: "Standard SOC rule sets do not watch for AI-specific threats: backdoored model weights, unsafe pickle models, poisoned training data, Arabic and English prompt injection, personal data leaking through LLM answers, and AI agents abused into exfiltrating data.",
      implementation: [
        "80 custom Wazuh rules (IDs 100001–100303) across 30 use cases — 17 for the Ubuntu AI node and 13 for the Windows endpoint.",
        "Correlation of a prompt injection that passes the guardrail with a high-risk agent tool call into one critical incident.",
        "Active response that scans new pickle-capable model files with modelscan before anyone loads them.",
        "Saudi context: National ID, Iqama, SA IBAN and +966 patterns for PDPL; privileged changes checked against the Friday–Saturday weekend and Riyadh working hours.",
        "Two importable dashboards (Command Center, AI & LLM Security), branded owner login, and a notifier for Teams, Slack, Telegram and e-mail with P1 routing.",
        "157 rule-logic test assertions run each rule against attack samples and benign look-alikes."
      ],
      tech: ["Wazuh 4.x", "Sysmon", "auditd", "modelscan", "MITRE ATT&CK", "MITRE ATLAS", "OWASP LLM Top 10", "NCA ECC", "PDPL", "Python", "Bash", "PowerShell"],
      contribution: "Independent portfolio project.",
      outcomes: ["30 use cases", "80 custom rules", "157 passing test assertions", "21 P1 use cases routed to on-call"],
      stats: [["30", "use cases"], ["80", "custom rules"], ["157", "test assertions"]],
      links: [{ label: "Open project showcase", href: "project-aman-ai-soc-showcase.html" }],
      note: "AMAN-AI is an independent portfolio project and is not affiliated with SDAIA or any government entity. Dashboard figures in the screenshots are illustrative lab data."
    },
    {
      id: "scenemind",
      featured: true,
      title: "SceneMind",
      subtitle: "Digital forensics & incident response platform",
      category: ["dfir", "ai-security"],
      year: "2026",
      caseNo: "CASE 2026-SM-001",
      cover: "project-scenemind-SceneMind_files-interface.png",
      images: [
        { src: "project-scenemind-SceneMind_files-interface.png", cap: "Main dashboard — evidence tree, metadata, timeline and suspicious hits" },
        { src: "project-scenemind-SceneMind_files-smart-watch.png", cap: "Smartwatch Forensic Analyzer" },
        { src: "project-scenemind-SceneMind_files-voice.png", cap: "Audio Vault — forensic audio analysis" },
        { src: "project-scenemind-SceneMind_files-ai-assistant.png", cap: "AI Report Narrative" },
        { src: "project-scenemind-SceneMind_files-device-data.png", cap: "Device fingerprint dataset editor" },
        { src: "project-scenemind-SceneMind_files-signal-2026-04-15-160308_004.jpeg", cap: "Exhibit A — staged scene used for the project" }
      ],
      summary: "A Python-based forensic analysis platform that brings mobile, smartwatch, audio, memory and reporting workflows into one investigation workspace. Built during the Tuwaiq Academy Cybercrime & DFIR Bootcamp.",
      problem: "Investigators move between separate tools for mobile extractions, wearables, audio and memory, then assemble reports by hand. SceneMind connects these steps so raw evidence becomes a readable case narrative.",
      implementation: [
        "Mobile forensics: analysis of Android, iOS and Cellebrite UFDR archives — calls, messages, app data and activity timelines.",
        "Smartwatch forensics for Samsung, Apple Watch and Huawei Health data, with GPS tracks and health metrics.",
        "Audio Vault: spectrograms, ENF analysis for timestamp verification, Wav2Vec2 deepfake detection and speaker diarization.",
        "AI investigation assistant using Groq with RAG-lite context injection; AI report narrative with Ollama (local) or Groq (cloud).",
        "Memory analysis with Volatility3 and hash lookups against VirusTotal.",
        "Automatic DOCX and PDF report export in full technical and executive-summary modes."
      ],
      tech: ["Python", "Volatility3", "Wav2Vec2", "Groq", "Ollama", "VirusTotal", "Cellebrite UFDR"],
      contribution: "Team project with Rahaf Alshahrani and Jumana Alsobhi. Shouq was the developer who built the platform end to end: she coded the backend and frontend, researched and chose the libraries, created the custom forensic artifacts used to test the analysis, wrote the prompts for the AI assistant that explains artifacts to the investigator, designed the smartwatch analysis structure for both Android and iOS watches, and added deepfake voice detection with a Hugging Face model (Wav2Vec2).",
      outcomes: ["Six integrated investigation modules", "Automated DOCX / PDF reports in full technical and executive-summary modes"],
      stats: [["6", "modules"], ["3", "investigators"]],
      links: [
        { label: "Open project page", href: "project-scenemind-SceneMind.html" },
        { label: "Live page (GitHub Pages)", href: "https://shouq-doc0x42.github.io/scenemind.html", ext: true }
      ]
    },
    {
      id: "hudhud",
      featured: true,
      title: "HUDHUD — الهدهد",
      subtitle: "UAV forensics framework · Every flight leaves a trace",
      category: ["dfir", "ai-security"],
      year: "2026",
      caseNo: "CASE HDH-0427",
      cover: "screens-hudhud-workflow.jpg",
      images: [
        { src: "screens-hudhud-workflow.jpg", cap: "From raw log to sealed evidence in five steps" },
        { src: "screens-hudhud-formats.jpg", cap: "Seven drone log formats on one timeline" },
        { src: "screens-hudhud-tamper.jpg", cap: "Spotting a tampered flight log (illustrative track)" },
        { src: "screens-hudhud-analysis.jpg", cap: "Integrity indicators — jump + satellites lost" }
      ],
      summary: "An offline forensic workstation for drone flight logs. It parses, replays and analyses every flight, then seals it as evidence with a hash-chained chain of custody.",
      problem: "Drone evidence is scattered across seven formats with different clocks and units, is easy to challenge in court without hashes and custody, and typical viewers send case coordinates to third-party map and weather services.",
      implementation: [
        "Native parsers for DJI flight records, MAVLink .tlog, ArduPilot .bin, PX4 .ulg and Litchi, Airdata and DroneLogbook CSV — every packet CRC-checked.",
        "SHA-256 fingerprint of each source file on arrival; 3D replay with real heading, pitch and roll.",
        "Integrity indicators: reversed or missing timestamps, impossible position jumps, jamming/spoofing patterns, and physically impossible battery readings.",
        "Onboard vs. ground-station log comparison: UTC alignment, clock-offset correction, and median / 95th-percentile / worst-point gap with a verdict.",
        "Hash-chained chain-of-custody record — any edit, deletion or reordering fails verification and names the part that changed.",
        "Fully local: zero outbound connections, enforced by Content-Security-Policy; local AI assistant through Ollama that answers from the flight's own data in Arabic or English."
      ],
      tech: ["DJI", "MAVLink", "ArduPilot", "PX4", "SHA-256", "Ollama", "CSP", "Docker", "Android", "AGPL-3.0"],
      contribution: "Designed and presented by Shouq.",
      outcomes: ["7 log formats parsed natively", "0 network connections leave the machine"],
      stats: [["7", "log formats"], ["0", "network calls"]],
      links: [],
      note: "Screenshots are taken from the project's presentation. Flight tracks marked 'illustrative' are demo data."
    },
    {
      id: "guide",
      title: "The Digital Examiner's Guide",
      subtitle: "Steps for connection and forensic extraction (Arabic, 11 pages)",
      category: ["dfir", "training"],
      year: "2026",
      caseNo: "",
      cover: "guide-page-01.jpg",
      doc: true,
      images: [
        { src: "guide-page-01.jpg", thumb: "guide-thumb-01.jpg", cap: "Page 1 of 11" },
        { src: "guide-page-02.jpg", thumb: "guide-thumb-02.jpg", cap: "Page 2 of 11" },
        { src: "guide-page-03.jpg", thumb: "guide-thumb-03.jpg", cap: "Page 3 of 11" },
        { src: "guide-page-04.jpg", thumb: "guide-thumb-04.jpg", cap: "Page 4 of 11" },
        { src: "guide-page-05.jpg", thumb: "guide-thumb-05.jpg", cap: "Page 5 of 11" },
        { src: "guide-page-06.jpg", thumb: "guide-thumb-06.jpg", cap: "Page 6 of 11" },
        { src: "guide-page-07.jpg", thumb: "guide-thumb-07.jpg", cap: "Page 7 of 11" },
        { src: "guide-page-08.jpg", thumb: "guide-thumb-08.jpg", cap: "Page 8 of 11" },
        { src: "guide-page-09.jpg", thumb: "guide-thumb-09.jpg", cap: "Page 9 of 11" },
        { src: "guide-page-10.jpg", thumb: "guide-thumb-10.jpg", cap: "Page 10 of 11" },
        { src: "guide-page-11.jpg", thumb: "guide-thumb-11.jpg", cap: "Page 11 of 11" }
      ],
      summary: "A practical Arabic field guide for examiners: the physical kit, preparing Android and iPhone devices, and step-by-step extractions in Cellebrite UFED and Magnet AXIOM, from selecting the device to analysing the evidence.",
      problem: "New examiners lose time and risk evidence integrity at the connection stage: the wrong cable, a phone that locks or loses power mid-extraction, or a device left on the network. The guide turns that stage into clear, illustrated steps.",
      implementation: [
        "Physical tools and their role in an investigation: UFED cable kit and adapter, Y-cable power, Faraday bags against remote wipe, SIM reader and SIM cloning, and the Logicube Falcon NEO imager with write-blocking and hashing.",
        "Preparing Android: enabling developer options, USB debugging and Stay Awake so the device keeps responding during extraction.",
        "Preparing iPhone: pairing records, Apple drivers and disabling auto-lock.",
        "Cellebrite UFED: Smart Flow mode, searching for the device, choosing the extraction type and location.",
        "Magnet AXIOM Process for mobile and cloud sources (for example a Google account with a date range), then reviewing results in AXIOM Examine.",
        "A legal notice that extraction is done only under official authority, citing the Saudi Criminal Procedure Law and the Law of Evidence."
      ],
      tech: ["Cellebrite UFED", "Magnet AXIOM", "Faraday bags", "Logicube Falcon NEO", "Android", "iOS"],
      contribution: "Written and designed by Shouq for the Advanced Cybercrime and Digital Forensics Bootcamp at Tuwaiq Academy, supervised by Mr. Mohammed Al-Munajjem.",
      outcomes: ["11-page illustrated guide", "Covers both Android and iPhone preparation"],
      stats: [["11", "pages"]],
      links: [{ label: "Open the PDF", href: "project-Digital-Examiners-Guide_Steps-for-Forensic-Delivery-and-Extraction.pdf" }]
    },
    {
      id: "noriben",
      title: "Noriben Visualizer",
      subtitle: "Dynamic malware analysis, made readable",
      category: ["malware"],
      year: "2026",
      caseNo: "EVD-2026-NRB",
      cover: "screens-noriben-summary.jpg",
      images: [
        { src: "screens-noriben-summary.jpg", cap: "Run summary, process lineage and findings" },
        { src: "screens-noriben-findings.jpg", cap: "Findings mapped to MITRE ATT&CK techniques" },
        { src: "screens-noriben-indicators.jpg", cap: "Activity over time, file-write locations and copy-ready indicators" }
      ],
      summary: "A browser-based visualizer for Noriben sandbox output. Drop a Noriben timeline CSV and its report and it turns hundreds of raw events into a readable story of what the sample did.",
      problem: "Noriben (Procmon-based) produces long event lists where the sample's own activity is mixed with Windows background noise, which makes triage slow.",
      implementation: [
        "Process lineage graph — click a process to filter the event log.",
        "Rule-based findings run on the sample's own activity, each linked to its evidence and to MITRE ATT&CK.",
        "Activity-over-time chart per event type; folders the sample wrote to, with what remained on disk.",
        "Indicator export (hashes, hosts, paths, registry keys) ready for a report or VirusTotal.",
        "'Hide Windows noise' filter; all files stay in the browser."
      ],
      tech: ["JavaScript", "HTML/CSS", "Noriben", "Procmon", "MITRE ATT&CK"],
      outcomes: ["Sample run: 1,154 events, 729 attributed to the sample, 303 s capture"],
      stats: [["729", "sample events"], ["303 s", "capture"]],
      links: [{ label: "Open the visualizer", href: "project-Noriben-Visualizer---dynamic-malware-analysis-index.html" }]
    },
    {
      id: "xray",
      title: "X-ray Baggage Screening Prototype",
      subtitle: "AI-assisted screening with signed digital evidence",
      category: ["ai-security", "dfir"],
      year: "2026",
      caseNo: "EVD-2026-XRY",
      cover: "screens-xray-demo-poster.jpg",
      video: { src: "project-X-ray-screening-lauggage-projectDemo.mp4", poster: "screens-xray-demo-poster.jpg", cap: "Demo: 3D conveyor, live detections and the officer panel" },
      images: [
        { src: "screens-xray-overview.jpg", cap: "Project documentation and conveyor simulation" },
        { src: "screens-xray-simulation.jpg", cap: "Evidence log and officer queue — hash-chained, officer-signed alarms" }
      ],
      summary: "A prototype that spots prohibited items in luggage X-ray images, diverts flagged bags to a secondary lane, and turns every alarm into a hash-chained evidence record. A human officer always makes the final call.",
      problem: "Most open X-ray detection projects stop at drawing a box around a weapon. This design covers what happens after the alarm: trustworthy evidence, an accountable human decision, and safe behaviour when the detector fails.",
      implementation: [
        "Two YOLO26 models (s and n) trained with identical settings on the PIDray dataset (47,677 images, 12 categories) and reported side by side.",
        "Evidence records with SHA-256 hashes linked to the previous record; officer confirmation with Ed25519 signatures.",
        "A single Diverter interface so simulation and physical hardware share the same decision code; fail-safe to manual inspection.",
        "Security-style evaluation: missed items per class and recall at fixed false-alarm rates on easy, hard and hidden sets.",
        "FastAPI + WebSocket live state, MQTT divert commands, Three.js conveyor scene and officer tools."
      ],
      tech: ["YOLO26", "PIDray", "Python", "FastAPI", "WebSocket", "MQTT", "Three.js", "SHA-256", "Ed25519"],
      contribution: "Individual personal project.",
      outcomes: ["Stage 1 prototype in progress — research paper and pilot planned"],
      stats: [["2", "YOLO26 models"], ["12", "item classes"]],
      links: [],
      note: "Research prototype, not an operational screening system. The scan view in the simulation is a drawn illustration, not a real X-ray or model output."
    },
    {
      id: "apt",
      title: "Malware Analysis Report: ValleyRAT",
      subtitle: "Static and dynamic analysis of a SilverFox sample (34-page report)",
      category: ["malware", "threat-intel"],
      year: "2026",
      caseNo: "",
      cover: "malware-report-page-01.jpg",
      doc: true,
      images: [
        { src: "malware-report-page-01.jpg", thumb: "malware-report-thumb-01.jpg", cap: "Page 1 of 34" },
        { src: "malware-report-page-02.jpg", thumb: "malware-report-thumb-02.jpg", cap: "Page 2 of 34" },
        { src: "malware-report-page-03.jpg", thumb: "malware-report-thumb-03.jpg", cap: "Page 3 of 34" },
        { src: "malware-report-page-04.jpg", thumb: "malware-report-thumb-04.jpg", cap: "Page 4 of 34" },
        { src: "malware-report-page-05.jpg", thumb: "malware-report-thumb-05.jpg", cap: "Page 5 of 34" },
        { src: "malware-report-page-06.jpg", thumb: "malware-report-thumb-06.jpg", cap: "Page 6 of 34" },
        { src: "malware-report-page-07.jpg", thumb: "malware-report-thumb-07.jpg", cap: "Page 7 of 34" },
        { src: "malware-report-page-08.jpg", thumb: "malware-report-thumb-08.jpg", cap: "Page 8 of 34" },
        { src: "malware-report-page-09.jpg", thumb: "malware-report-thumb-09.jpg", cap: "Page 9 of 34" },
        { src: "malware-report-page-10.jpg", thumb: "malware-report-thumb-10.jpg", cap: "Page 10 of 34" },
        { src: "malware-report-page-11.jpg", thumb: "malware-report-thumb-11.jpg", cap: "Page 11 of 34" },
        { src: "malware-report-page-12.jpg", thumb: "malware-report-thumb-12.jpg", cap: "Page 12 of 34" },
        { src: "malware-report-page-13.jpg", thumb: "malware-report-thumb-13.jpg", cap: "Page 13 of 34" },
        { src: "malware-report-page-14.jpg", thumb: "malware-report-thumb-14.jpg", cap: "Page 14 of 34" },
        { src: "malware-report-page-15.jpg", thumb: "malware-report-thumb-15.jpg", cap: "Page 15 of 34" },
        { src: "malware-report-page-16.jpg", thumb: "malware-report-thumb-16.jpg", cap: "Page 16 of 34" },
        { src: "malware-report-page-17.jpg", thumb: "malware-report-thumb-17.jpg", cap: "Page 17 of 34" },
        { src: "malware-report-page-18.jpg", thumb: "malware-report-thumb-18.jpg", cap: "Page 18 of 34" },
        { src: "malware-report-page-19.jpg", thumb: "malware-report-thumb-19.jpg", cap: "Page 19 of 34" },
        { src: "malware-report-page-20.jpg", thumb: "malware-report-thumb-20.jpg", cap: "Page 20 of 34" },
        { src: "malware-report-page-21.jpg", thumb: "malware-report-thumb-21.jpg", cap: "Page 21 of 34" },
        { src: "malware-report-page-22.jpg", thumb: "malware-report-thumb-22.jpg", cap: "Page 22 of 34" },
        { src: "malware-report-page-23.jpg", thumb: "malware-report-thumb-23.jpg", cap: "Page 23 of 34" },
        { src: "malware-report-page-24.jpg", thumb: "malware-report-thumb-24.jpg", cap: "Page 24 of 34" },
        { src: "malware-report-page-25.jpg", thumb: "malware-report-thumb-25.jpg", cap: "Page 25 of 34" },
        { src: "malware-report-page-26.jpg", thumb: "malware-report-thumb-26.jpg", cap: "Page 26 of 34" },
        { src: "malware-report-page-27.jpg", thumb: "malware-report-thumb-27.jpg", cap: "Page 27 of 34" },
        { src: "malware-report-page-28.jpg", thumb: "malware-report-thumb-28.jpg", cap: "Page 28 of 34" },
        { src: "malware-report-page-29.jpg", thumb: "malware-report-thumb-29.jpg", cap: "Page 29 of 34" },
        { src: "malware-report-page-30.jpg", thumb: "malware-report-thumb-30.jpg", cap: "Page 30 of 34" },
        { src: "malware-report-page-31.jpg", thumb: "malware-report-thumb-31.jpg", cap: "Page 31 of 34" },
        { src: "malware-report-page-32.jpg", thumb: "malware-report-thumb-32.jpg", cap: "Page 32 of 34" },
        { src: "malware-report-page-33.jpg", thumb: "malware-report-thumb-33.jpg", cap: "Page 33 of 34" },
        { src: "malware-report-page-34.jpg", thumb: "malware-report-thumb-34.jpg", cap: "Page 34 of 34" }
      ],
      summary: "A full malware analysis report on a ValleyRAT sample tagged SilverFox, taken from MalwareBazaar and analysed in an isolated Windows 10 VM. It moves from static and dynamic analysis to IOCs, MITRE ATT&CK mapping, recommendations, and YARA and Sigma rules for detection.",
      problem: "SOC teams need behaviour-level understanding of active threats, not just hashes, to build detections that last. The report shows how the sample hides, runs and persists, and turns that into indicators and rules a SOC can use.",
      implementation: [
        "Static analysis: VirusTotal (49 of 68 vendors flagged it), hash verification, Detect It Easy, PEview, PEStudio, strings, PEiD and UPX unpacking, then IDA Pro.",
        "Found a DLL disguised as Secur32.dll, packed with UPX, with its payload in a resource section that fills 99.52% of the file.",
        "Dynamic analysis with Procmon and Hybrid Analysis: execution through rundll32.exe with ordinals #1–#5, anti-debugging checks, and injection into explorer.exe.",
        "Indicators of compromise: hashes, file attributes, network indicators, dropped files, imported DLLs, suspicious API calls and the execution chain.",
        "MITRE ATT&CK mapping, including T1027.002, T1036.005, T1055.001, T1071.001, T1105, T1218.011 and T1547.001.",
        "Security recommendations, YARA rules for ValleyRAT, and Sigma rules for SIEM detection (rundll32 proxy execution, C2 traffic, Run-key persistence)."
      ],
      tech: ["VirusTotal", "Detect It Easy", "PEview", "PEStudio", "PEiD", "UPX", "IDA Pro", "Procmon", "Hybrid Analysis", "MITRE ATT&CK", "YARA", "Sigma"],
      contribution: "Individual report written during the Advanced Cybercrime and Digital Forensics Bootcamp at Tuwaiq Academy.",
      outcomes: ["34-page report with IOCs", "YARA and Sigma detection rules"],
      stats: [["34", "pages"], ["49/68", "VirusTotal detections"]],
      links: [{ label: "Open the PDF", href: "project-Malware-Analysis-Report-by-Shouq-Althubaiti.pdf" }]
    },
    {
      id: "killchain",
      title: "Cyber Kill Chain Interactive Simulation",
      subtitle: "Attacker lifecycle, visualized for training",
      category: ["training"],
      year: "Academic",
      caseNo: "EVD-ACAD-CKC",
      cover: null,
      placeholder: "chain",
      images: [],
      summary: "An interactive simulation that explains attacker lifecycle models and turns advanced concepts into structured learning modules.",
      problem: "Attacker lifecycle models are abstract on paper; learners understand offensive and defensive strategy faster when they can see each stage play out.",
      implementation: [
        "Designed an interactive simulation explaining attacker lifecycle models.",
        "Translated advanced cybersecurity concepts into structured learning and training modules.",
        "Used visualization to improve understanding of offensive and defensive security strategies."
      ],
      tech: ["Cyber Kill Chain", "Simulation design", "Security training"],
      links: []
    }
  ],

  /* ---------------------------------------------------------------- */
  certificates: [
    {
      name: "eCDFP — Certified Digital Forensics Professional",
      org: "INE Security · Tuwaiq Academy",
      date: "June 1, 2026",
      img: "certificates-eCDFP.png",
      badge: "certificates-eDCFP.png",
      verify: "https://certs.ine.com/ac43ceeb-d7d6-4168-a4d4-68d4010c9c1d#acc.CpwnZENK",
      issuers: [{ src: "issuers-tuwaiq.png", name: "Tuwaiq Academy" }],
      tag: "Digital Forensics",
      desc: "Professional digital forensics certification awarded through INE Security in partnership with Tuwaiq Academy.",
      skills: ["Digital forensics", "Evidence handling", "Forensic analysis"]
    },
    {
      name: "Certified LLM Security Expert (CLLMSE)",
      org: "Red Team Leaders",
      date: "July 13, 2026",
      img: "certs-CLLMSE.jpg",
      file: "certificates-certified_CLLMSE.pdf",
      verify: "https://courses.redteamleaders.com/exam-completion/248b0cb070a2dfdb",
      issuers: [{ src: "issuers-red-team-leaders.png", name: "Red Team Leaders", wide: true }],
      tag: "AI Security",
      desc: "Exam-based certification in securing large language model applications, at expert level.",
      skills: ["LLM security", "Prompt injection", "OWASP LLM risks"]
    },
    {
      name: "Certified LLM Security Professional (CLLMSP)",
      org: "Red Team Leaders",
      date: "June 1, 2026",
      img: "certs-CLLMSP.jpg",
      file: "certificates-certified_CLLMSP.pdf",
      verify: "https://courses.redteamleaders.com/exam-completion/68fd1f117bd8ae66",
      issuers: [{ src: "issuers-red-team-leaders.png", name: "Red Team Leaders", wide: true }],
      tag: "AI Security",
      desc: "Exam-based certification covering the security of large language model applications.",
      skills: ["LLM security", "AI threat modelling"]
    },
    {
      name: "Advanced Cybercrime & Digital Forensics Bootcamp",
      org: "Tuwaiq Academy",
      date: "25 Jan – 16 Apr 2026 · 360 hours",
      img: "certificates-bootcamp-completion.jpg",
      issuers: [{ src: "issuers-tuwaiq.png", name: "Tuwaiq Academy" }],
      tag: "DFIR",
      desc: "Certificate of achievement for completing 360 hours of intensive cybercrime and advanced digital forensics training.",
      skills: ["Digital forensics", "Incident response", "Malware analysis", "Threat hunting"]
    },
    {
      name: "Building Transformer-Based NLP Applications",
      org: "NVIDIA",
      date: "",
      img: "certificates-Build-Transformer-NLP-application.png",
      issuers: [{ src: "issuers-nvidia.png", name: "NVIDIA" }],
      tag: "AI",
      desc: "Certificate of Competency for completing NVIDIA's course on building transformer-based natural language processing applications.",
      skills: ["Transformers", "NLP", "Deep learning"]
    },
    {
      name: "Certified Human Trafficking Awareness Professional (CHTAP)",
      org: "Red Team Leaders",
      date: "June 14, 2026",
      img: "certs-CHTAP.jpg",
      file: "certificates-certified_CHTAP.pdf",
      verify: "https://courses.redteamleaders.com/exam-completion/6473a2de6d32a511",
      issuers: [{ src: "issuers-red-team-leaders.png", name: "Red Team Leaders", wide: true }],
      tag: "Investigations",
      desc: "Exam-based awareness certification on recognising indicators of human trafficking.",
      skills: ["Investigative awareness"]
    },
    {
      name: "Training Program — Information Crimes",
      org: "Department of Criminal Evidence, Madinah",
      date: "June – August 2024 · 360 hours",
      img: "certificates-شهادة-اكمال-تدريب-صيفي.jpg",
      issuers: [{ src: "issuers-criminal-evidence.png", name: "Criminal Evidence" }],
      tag: "Field Training",
      desc: "Completion certificate for the Information Crimes training program at the Information Crimes Examination Division, Forensic Evidence Department.",
      skills: ["Forensic imaging", "Chain of custody", "Forensic reporting"]
    }
  ],

  /* ---------------------------------------------------------------- */
  /* Toolbox — logos: images in assets/tools/ (light: true puts it on a white tile).
     Tools without logos fall back to icon, a key in TOOL_ICONS (js-interactions.js).
     usedIn is shown only where a project documents the tool. */
  tools: [
    { group: "Acquisition & mobile forensics", items: [
      { name: "Cellebrite UFED 4PC", icon: "phoneDown", usedIn: "Digital Examiner's Guide", logos: [{ src: "tools-cellebrite-ufed.png" }] },
      { name: "XRY Pro", icon: "phoneSearch", logos: [{ src: "tools-xry-pro.png", light: true }] },
      { name: "FTK Imager", icon: "disk", logos: [{ src: "tools-ftk-imager.png" }] }
    ]},
    { group: "Forensic & memory analysis", items: [
      { name: "Magnet AXIOM", icon: "layersSearch", usedIn: "Digital Examiner's Guide", logos: [{ src: "tools-magnet-axiom.png", light: true }] },
      { name: "Volatility3", icon: "ram", usedIn: "SceneMind", logos: [{ src: "tools-volatility3.png", light: true }] }
    ]},
    { group: "Network, SOC & incident response", items: [
      { name: "Wireshark", icon: "packets", logos: [{ src: "tools-wireshark.png" }] },
      { name: "Wazuh", icon: "shieldPulse", usedIn: "AMAN-AI", logos: [{ src: "tools-wazuh.png" }] },
      { name: "TheHive + Cortex + MISP", icon: "hexNodes", note: "Set up organizations, ran Cortex analyzers on IOCs and managed cases", logos: [{ src: "tools-thehive.png" }, { src: "tools-cortex.png", light: true }, { src: "tools-misp.png", light: true }] }
    ]},
    { group: "Malware analysis & reverse engineering", items: [
      { name: "Static + Dynamic Malware Analysis", icon: "bug", usedIn: "Noriben Visualizer" },
      { name: "ANY.RUN", icon: "sandbox", logos: [{ src: "tools-anyrun.png" }] },
      { name: "Jadx", icon: "apk", logos: [{ src: "tools-jadx.png" }] }
    ]},
    { group: "Drone & IoT", items: [
      { name: "AirData + UAV Viewer", icon: "drone", usedIn: "HUDHUD", logos: [{ src: "tools-airdata.png", light: true }] },
      { name: "MQTT + Node-RED", icon: "flow", logos: [{ src: "tools-node-red.png" }] }
    ]},
    { group: "Platforms & AI", items: [
      { name: "Kali Linux", icon: "terminal", logos: [{ src: "tools-kali.png" }] },
      { name: "Ollama", icon: "chipSpark", ai: true, usedIn: "HUDHUD · SceneMind", logos: [{ src: "tools-ollama.png", light: true }] },
      { name: "Computer Vision", icon: "eyeBox", ai: true, usedIn: "X-ray screening", logos: [{ src: "tools-computer-vision.png", light: true }] }
    ]}
  ],

  /* Training listed in the CV without a certificate image */
  extraTraining: [
    "Cybersecurity Incident Response Analysis — Misk Skills",
    "Junior Cybersecurity Track — Satr (Tuwaiq Initiative)"
  ],

  /* ---------------------------------------------------------------- */
  honors: [
    {
      title: "Interview on Al Ekhbariya TV",
      org: "Al Youm programme · Tuwaiq Academy, Riyadh",
      date: "November 2026",
      img: "honors-al-ekhbariya-interview-card.jpg",
      full: "honors-al-ekhbariya-interview.jpg",
      kind: "In the media",
      layout: "honor--wide",
      desc: "Interviewed on Al Ekhbariya's Al Youm programme during its coverage of Security and Technology Month (GSTS) programmes for developing digital talent, filmed at Tuwaiq Academy."
    },
    {
      title: "Best Project Award — Excellence Shield",
      org: "Tuwaiq Academy",
      date: "2026",
      img: "honor-Cyber-kill-chain-reward.jpg",
      layout: "honor--tall",
      kind: "Award",
      desc: "Excellence shield for the best applied cybersecurity project: simulating international cyberattacks with the Cyber Kill Chain framework inside a secure virtual training environment."
    },
    {
      title: "Thanks & Appreciation",
      org: "Tuwaiq Academy",
      date: "2026",
      img: "honor-شكر-وتقدير.jpg",
      layout: "honor--tall",
      kind: "Recognition",
      desc: "Plaque recognising her distinguished contribution to empowering trainees in the Advanced Cybercrime & Digital Forensics Bootcamp."
    },
    {
      title: "Outstanding Bootcamp Student — January",
      org: "Tuwaiq Academy",
      date: "25–29 Jan 2026",
      img: "honor-January-Outstanding-student.jpg",
      layout: "honor--tall",
      kind: "Academic honor",
      desc: "Named among Tuwaiq Academy's outstanding bootcamp students for the week, Cybercrime & Digital Forensics track."
    },
    {
      title: "Outstanding Bootcamp Student — April",
      org: "Tuwaiq Academy",
      date: "12–16 Apr 2026",
      img: "honor-April-Outstanding-student.jpg",
      layout: "honor--tall",
      kind: "Academic honor",
      desc: "Named again among Tuwaiq Academy's outstanding bootcamp students, Cybercrime & Advanced Digital Forensics track."
    },
    {
      title: "Professional Recognition Feature",
      org: "DFIR Associate & Cyber Threat Hunter at Tuwaiq Academy",
      date: "2026",
      img: "honor-recognition.jpg",
      layout: "",
      kind: "Recognition",
      desc: "Public recognition of her digital forensics expertise and contribution to national cybersecurity capacity building."
    },
    {
      title: "Honoring Ceremony",
      org: "On stage",
      date: "2026",
      img: "honor-تكريم-تصوير.jpg",
      layout: "honor--tall",
      kind: "Ceremony",
      desc: "Receiving recognition on stage."
    },
    {
      title: "Guide (Mentor) — NVIDIA × Tuwaiq Academy",
      org: "Volunteer role",
      date: "August 2026",
      img: "volunteer-Guide-role-August-2026.jpg",
      layout: "",
      kind: "Volunteering",
      desc: "Served as a guide at an NVIDIA and Tuwaiq Academy program."
    }
  ],


  /* ---------------------------------------------------------------- */
  timeline: [
    { type: "edu",  date: "Jan 2020 – Jan 2026", title: "B.Sc. Cybersecurity and Forensic Computing", org: "University of Prince Mugrin", desc: "Focus on digital forensics, cybersecurity operations, incident response and investigative computing. Graduated with Very Good." },
    { type: "work", date: "Jun 2024 – Aug 2024", title: "Digital Forensics Associate (Summer Trainee)", org: "Criminal Evidence Department — Medina", desc: "360-hour Information Crimes program. Documented forensic imaging and acquisition, kept 100% Chain of Custody compliance, handled multiple cases daily and wrote forensic reports supporting legal decisions." },
    { type: "train", date: "Jan 2026 – Apr 2026", title: "Cybercrime & Advanced Digital Forensics Bootcamp", org: "Tuwaiq Academy", desc: "360 hours of intensive training. Outstanding Student and Best Project Award (Cyber Kill Chain). Built SceneMind with her team." },
    { type: "cert", date: "Jun – Jul 2026", title: "eCDFP · CLLMSP · CHTAP · CLLMSE", org: "INE Security · Red Team Leaders", desc: "Digital forensics professional certification and LLM security professional and expert certifications." },
    { type: "work", date: "Jun 2026 – Present", title: "Trainer Assistant — Cybercrime & Advanced Digital Forensics Bootcamp", org: "Tuwaiq Academy", desc: "Guides participants through hands-on labs, manages lab environments and provides career guidance." },
    { type: "work", date: "Aug 2026", title: "Guide (Mentor)", org: "NVIDIA × Tuwaiq Academy", desc: "Volunteer guide role." }
  ]
};
