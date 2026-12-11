"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Github, Linkedin, Mail, ExternalLink, Code, Palette, ImageIcon, ArrowRight, Copy, Check } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog"
import { ProjectDetailsPage } from "@/components/ProjectDetailsPage"

export default function Portfolio() {
  const [theme, setTheme] = useState("blue")
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle")

  useEffect(() => {
    if (copyStatus === "idle") return
    const timeout = window.setTimeout(() => setCopyStatus("idle"), 2500)
    return () => window.clearTimeout(timeout)
  }, [copyStatus])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("aboodhoo@uiowa.edu")
      setCopyStatus("copied")
    } catch {
      setCopyStatus("error")
    }
  }
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)
  const [themeOpen, setThemeOpen] = useState(false)
  const pushedProjectHistoryRef = useRef(false)

  const openProject = (project: typeof projects[0]) => {
    window.history.pushState({ projectTitle: project.title }, "")
    pushedProjectHistoryRef.current = true
    setSelectedProject(project)
  }

  const closeProject = () => {
    setSelectedProject(null)
    if (pushedProjectHistoryRef.current) {
      pushedProjectHistoryRef.current = false
      window.history.back()
    }
  }

  useEffect(() => {
    const handlePopState = () => {
      if (pushedProjectHistoryRef.current) {
        pushedProjectHistoryRef.current = false
        setSelectedProject(null)
      }
    }
    window.addEventListener("popstate", handlePopState)
    return () => window.removeEventListener("popstate", handlePopState)
  }, [])
  
  // Track which experience card has its image gallery open
  const [expandedJobs, setExpandedJobs] = useState<Record<number, boolean>>({})

  const toggleJobImages = (index: number) => {
    setExpandedJobs(prev => ({ ...prev, [index]: !prev[index] }))
  }

  // Load theme from localStorage on component mount


  useEffect(() => {
    const savedTheme = localStorage.getItem("portfolioTheme")
    if (savedTheme) {
      setTheme(savedTheme)
    }
  }, [])

  // Save theme to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("portfolioTheme", theme)
  }, [theme])

  const themes: { [key: string]: string } = {
    blue: "bg-gradient-to-br from-blue-50 via-blue-50/50 to-indigo-50",
    purple: "bg-gradient-to-br from-purple-50 via-purple-50/50 to-pink-50",
    red: "bg-gradient-to-br from-red-50 via-red-50/50 to-orange-50",
    green: "bg-gradient-to-br from-green-50 via-green-50/50 to-emerald-50",
    pink: "bg-gradient-to-br from-pink-50 via-pink-50/50 to-rose-50",
    yellow: "bg-gradient-to-br from-yellow-50 via-yellow-50/50 to-amber-50",
    gray: "bg-gradient-to-br from-gray-50 via-gray-50/50 to-slate-50",
    emerald: "bg-gradient-to-br from-emerald-50 via-emerald-100/50 to-teal-50",
    cyan: "bg-gradient-to-br from-cyan-50 via-cyan-100/50 to-sky-50",
    orange: "bg-gradient-to-br from-orange-50 via-orange-100/50 to-red-50",
  }

  const textColors: { [key: string]: string } = {
    blue: "text-blue-600",
    purple: "text-purple-600",
    red: "text-red-600",
    green: "text-green-600",
    pink: "text-pink-600",
    yellow: "text-yellow-700",
    gray: "text-gray-600",
    emerald: "text-emerald-600",
    cyan: "text-cyan-600",
    orange: "text-orange-600",
  }

  const skills = [
    {
      name: "Python",
      category: "Backend",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    },
    {
      name: "Java",
      category: "Backend",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    },
    {
      name: "C++",
      category: "Backend",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
    },
    {
      name: "React.js",
      category: "Frontend",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    },
    {
      name: "Next.js",
      category: "Frontend",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    },
    {
      name: "TypeScript",
      category: "Frontend",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    },
    {
      name: "Node.js",
      category: "Backend",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    },
    {
      name: "PostgreSQL",
      category: "Database",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg",
    },
    {
      name: "Tailwind CSS",
      category: "Frontend",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
    },
    {
      name: "Git",
      category: "Tools",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    },
    {
      name: "R Coding",
      category: "Data Analysis",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg",
    },
    {
      name: "Bash",
      category: "Tools",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg",
    },
    {
      name: "Raspberry Pi",
      category: "Hardware",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/raspberrypi/raspberrypi-original.svg",
    },
    {
      name: "Matlab",
      category: "Tools",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/matlab/matlab-original.svg",
    },
    {
      name: "JUnit Testing",
      category: "Testing",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/junit/junit-original.svg",
    },
  ]

  const projects = [
    {
      title: "Gestura Gauntlet",
      description:
        "A wearable IoT smart glove that translates hand motion and grip pressure into zero-latency smart home controls. Features edge analytics, passive ambient feedback, active device targeting, and a digital twin simulator.",
      detailedDescription:
        "Gestura Gauntlet is a distributed edge-to-cloud IoT system built around a Pico 2W. It reads 6-axis motion via an MPU6050 and grip pressure via an FSR, streaming telemetry to a local Node.js hub (GauntNet). The backend analytics engine processes motion intensity to passively shift ambient lighting based on activity levels. For active control, users can squeeze the FSR to cycle through Kasa smart targets and adjust brightness or volume via analog pressure scaling. The system also features a web dashboard for granular gesture calibration and an interactive 3D digital twin to validate target selection and hardware logic in real-time.",
      technologies: [
        "MicroPython", 
        "Node.js", 
        "WebSockets", 
        "React", 
        "InfluxDB", 
        "Grafana", 
        "TP-Link Kasa API"
      ],
      githubUrl: "https://github.com/Amit-B8/Gestura-Gauntlet-IoT-Project",
      liveUrl: "#",
      image: "/GesturaGauntlet.jpg",
      images: [
        "/SystemOverview.jpg?height=200&width=300", 
        "/Simulator.jpg?height=200&width=300",
        "/Gauntlet.jpg?height=200&width=300",
        "/Dashboard.jpg?height=200&width=300"
      ],
      // videoDemo: "",
      challengesFaced:
        "A major challenge was eliminating network jitter to ensure the physical controls felt instantaneous. This was solved by configuring a dedicated local access point to isolate the WebSocket traffic, bringing latency down to near-zero.\n\nOn the edge logic side, translating raw analog sensor data into clean, predictable triggers required writing custom software filtering. This included hardware FSR debouncing and implementing a 10-second rolling window to smooth the motion magnitude and prevent false positives. Additionally, constructing the physical prototype required hands-on fabrication, including precision soldering and component desoldering to successfully integrate the MPU6050 and voltage-divider circuitry into a wearable form factor."
    },
    {
      title: "DevBox",
      description:
        "A browser-based toolkit that brings developer utilities, engineering calculators, and everyday tools into one place. Features JSON and Markdown conversion, PDF merging, image conversion, and secure password generation in a clean, responsive interface.",
      detailedDescription:
        "DevBox is a collection of browser-based tools for students, programmers, engineers, and anyone who needs a quick utility for class, work, or everyday life. It brings together engineering tools, math calculators, medical reference calculators, finance tools, and file utilities in one place.\n\nWhether you're working with code, checking a calculation for class, planning a budget, or combining documents, DevBox makes it easy to find the tool you need. The app includes dedicated pages for each tool, interactive code editors where useful, and browser-based PDF and image processing that keeps files on your device.",
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Monaco Editor", "pdf-lib", "Web Crypto API"],
      githubUrl: "https://github.com/Amit-B8/DevBox",
      liveUrl: "https://devbox-bem.pages.dev/",
      image: "/DevBox.png",
      containImage: true,
      challengesFaced:
        "Building tools for different subjects meant handling different inputs, calculations, and outputs while keeping the interface consistent. Each tool needed clear controls and useful feedback so users could move between tasks without having to learn a new layout every time.\n\nThe password generator required careful handling of randomness. I used the Web Crypto API to generate random values, avoided bias when selecting characters, and ensured every selected character group was included. I then shuffled the result so required characters would not appear in predictable positions.\n\nFor file utilities, I used pdf-lib to merge PDFs and the Canvas API to convert images directly in the browser. This involved managing file inputs, generating downloadable results, and handling errors while keeping the steps straightforward for users.",
    },
    {
      title: "Pong Arcade Console",
      description:
        "A standalone hardware Pong arcade console built entirely from scratch using bare-metal C on an ATmega328P microcontroller, completely bypassing Arduino libraries. Features a custom finite state machine for game logic, dual I2C LCD screens, analog joystick input, and a four-player tournament mode displayed on a 16x16 SPI LED matrix.",
      detailedDescription:
        "This Embedded Systems project pushed past standard curriculum by integrating multiple communication protocols and peripherals simultaneously. The system uses a hardware-timed finite state machine (1 ms tick via Timer0 in CTC mode) to ensure non-blocking, responsive gameplay. It reads analog joysticks via the ADC for precise paddle control, drives a 16x16 LED matrix via direct SPI register manipulation, and communicates with two separate LCDs simultaneously over a shared I2C bus (TWI). The game features accurate ball physics, score tracking, and a full four-player bracket tournament mode.",
      technologies: ["C", "ATmega328P (AVR)", "SPI", "I2C/TWI", "ADC", "Hardware Timers", "Finite State Machines"],
      githubUrl: "https://github.com/Amit-B8/Pong-Arcade-Console", 
      liveUrl: "#", 
      image: "/Pong.jpg",
      challengesFaced:
        "A major challenge was achieving real-time responsiveness without using blocking delay() functions. This was solved by designing a non-blocking Finite State Machine (FSM) triggered by a 1ms hardware timer interrupt, allowing the system to handle ADC polling, matrix rendering, and LCD updates simultaneously.\n\nHardware idiosyncrasies also required software workarounds. One joystick experienced severe mechanical drift; I mitigated this by implementing an initial calibration routine that established a dynamic center-point, paired with a custom deadzone. Additionally, controlling two LCDs on limited pins required implementing bare-metal TWI/I2C communication to drive PCF8574 backpacks, saving crucial GPIO pins for the SPI display and analog inputs.",
    },
    {
      title: "FlashQuest",
      description:
        "A gamified flashcard application where study habits directly impact a digital pet's survival. Features real-time lifespan mechanics powered by flashcard mastery, a coin economy for learning rewards, and persistent state management.",
      detailedDescription:
        "FlashQuest combines gamification with education by creating a unique digital pet system. When you master flashcards, your pet thrives. Fail to study, and your pet suffers. This creates a powerful psychological motivation for consistent learning. The application features a sophisticated state management system that persists your progress across sessions, real-time animations for the pet interactions, and a coin economy system that rewards mastery with in-game currency you can spend on pet customizations.",
      technologies: ["React", "Next.js", "TypeScript", "Web Speech API", "Tailwind CSS", "Lucide React"],
      githubUrl: "https://github.com/Amit-B8/FlashQuest",
      liveUrl: "https://flashquest-study.vercel.app/",
      image: "/FlashQuestLogo.png",
      challengesFaced:
        "The main challenge was synchronizing the Web Speech API with the flashcard state management without creating race conditions. I had to implement a queue system for speech recognition events and debounce the API calls to prevent duplicate submissions. Another significant hurdle was maintaining the pet's animation smoothness while managing frequent state updates. I solved this by separating the animation state from the data state, allowing the UI to update independently.\n\nPersistent state management across browser sessions required implementing localStorage efficiently without blocking the main thread. I used a custom hook with async operations to ensure the app remained responsive even with large datasets.",
    },
    {
      title: "MorseKey",
      description:
        "A five-layer Morse code communicator connecting an ESP32 to a live web app over USB serial. Tap Morse on the board's BOOT button to see live decoded text in the browser, or type a message online to blink it back on the ESP32 LED.",
      detailedDescription:
        "MorseKey is a full-stack embedded and web system built with a 4-person team around a shared Interface Control Document (ICD). On the hardware side, C firmware on an ESP32 (FreeRTOS / ESP-IDF) debounces physical button presses, times dots, dashes, and letter/word gaps down to the microsecond, and drives a four-state LED state machine.\n\nA TypeScript serial bridge exchanges checksummed, sequence-numbered frames with the ESP32 and auto-reconnects if the USB cable is unplugged. A Node.js (Fastify) + SQLite backend stores live text, message history, and playback commands, pushing real-time updates to the browser via Server-Sent Events (SSE). On the team, I built the ESP32 Morse input and decoding pipeline with C unit tests, plus the web app's live Morse preview, timed simulator, and saved-message recall.",
      technologies: [
        "C (ESP-IDF / FreeRTOS)",
        "ESP32",
        "TypeScript",
        "Node.js (Fastify)",
        "SQLite",
        "Server-Sent Events",
        "Vitest",
      ],
      githubUrl: "#",
      liveUrl: "#",
      image: "/MorseKeyCircuit.jpg",
      challengesFaced:
        "Keeping all five layers synchronized during disconnects or freezes required careful failure recovery. The bridge runs a HELLO/READY handshake with 2-second heartbeats so the board's LED only lights when the full stack is healthy, while an ESP32 task watchdog resets the controller if a task stalls.\n\nTo develop and test without always needing physical hardware, we built a protocol-compatible board simulator and ran 215 automated TypeScript tests alongside 11 C firmware unit test suites.",
    },
    {
      title: "Two-Probe Temperature Monitor",
      description:
        "A portable, battery-powered ESP32 thermometer with two waterproof DS18B20 probes, a local 16×2 LCD, and a Next.js live dashboard. Features a custom 3D-printed enclosure, 300-second rolling history graph, and automated email threshold alerts.",
      detailedDescription:
        "Designed and built in a 4-person team, this instrument measures two independent temperature channels and displays readings both locally on a 16×2 I2C LCD and over Wi-Fi on a Next.js 16 / React 19 web dashboard.\n\nThe ESP32 samples both DS18B20 probes every second using non-blocking conversion states, buffers 300 seconds of readings in RAM for reconnect recovery, and handles probe unplug/replug events without resetting. The web app renders a custom SVG 300-second chart, supports °C/°F switching, toggles hardware LCD rows remotely, and sends threshold alerts via Nodemailer and Gmail SMTP. My work focused on the initial web UI, simulated telemetry mode for parallel testing, email alert thresholds, and hardware soldering and integration.",
      technologies: [
        "C++ (Arduino / FreeRTOS)",
        "ESP32",
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Nodemailer",
        "CadQuery",
      ],
      githubUrl: "#",
      liveUrl: "#",
      image: "/TempMonitor.jpg",
      images: [
        "/TempMonitorDashboard.jpg",
      ],
      challengesFaced:
        "Separating sensor faults from Wi-Fi drops was key during bring-up: we used separate 1-Wire buses on GPIO25/26, debounced tactile buttons, and distinguished unplugged probes from valid off-scale readings so the chart shows real gaps instead of false zeros.\n\nOn the hardware side, fitting the ESP32, PowerBoost 1000C, 2000 mAh LiPo battery, I2C level shifter, and detachable 3-pin probe connectors into a compact CadQuery 3D-printed enclosure required multiple connector and carrier fit revisions.",
    },
    {
      title: "MemeMachine",
      description: "A dynamic web application that allows users to generate, customize, and share memes instantly. Features a library of templates and real-time text editing. Built with Next.js and Tailwind CSS to ensure a responsive, high-performance experience across all devices.",
      detailedDescription:
        "MemeMachine is a fun, fast meme generator that puts creative control in the users' hands. With an extensive library of popular meme templates, users can instantly customize text, adjust positioning, and generate their own memes. The app features a sleek real-time text editor that shows live previews as you type, social sharing capabilities, and the ability to save your favorite creations.",
      technologies: ["React", "CSS", "API Integration"],
      githubUrl: "https://github.com/Amit-B8/GAITMemeMachine",
      liveUrl: "#",
      image: "/MemeMachine.png",
      // images: [
      //   "/MemeMachine.png?height=200&width=300",
      //   // Add more images here: "/path/to/image2.png", "/path/to/image3.png"
      // ],
      // videoDemo: "",
      challengesFaced:
        "The primary challenge was handling image rendering and text positioning dynamically. Text positioning on meme templates required calculating proper offsets and scaling based on different image dimensions. I implemented a canvas-based approach for generating high-quality meme images on the client side, which improved performance significantly.",
    },
    {
      title: "Asteroids Game",
      description: "A C++ implementation of the classic arcade shooter. Features object-oriented game entity management, collision detection, and vector-based movement.",
      detailedDescription:
        "This is a faithful recreation of the classic Asteroids arcade game, built from scratch in C++. The game features smooth vector-based movement, realistic physics simulation, and challenging collision detection. It demonstrates core game development principles including entity management, event-driven architecture, and efficient rendering.",
      technologies: ["C++", "Game Loop"],
      githubUrl: "https://github.com/Amit-B8/AsteroidsGame",
      liveUrl: "#",
      image: "/Asteroids.png",
      challengesFaced:
        "Implementing accurate collision detection between irregular polygon shapes was the biggest challenge. I had to use Separating Axis Theorem (SAT) to efficiently detect collisions between asteroids and bullets. Performance optimization was also critical since the game can have dozens of asteroids on screen simultaneously.",
    },
    {
      title: "Auto-Turn Cylinder (Assistive Tech)",
      description:
        "A motorized, ergonomic key-turning device engineered during a 48-hour Make-a-Thon. Designed to help users with severe hand disabilities bypass painful door-unlocking motions, featuring a programmatically CAD-designed housing, Arduino-controlled micro-servo, and a companion interactive 3D web application.",
      detailedDescription:
        "Engineered under a strict 48-hour deadline, this project combined rapid hardware prototyping with full-stack web development. With zero prior 3D modeling experience, I learned Python-based parametric CAD (CadQuery) on the fly to programmatically design the device's housing. By translating digital caliper measurements into code, I generated exact-tolerance internal compartments for a 9V battery, custom PCB, and high-torque micro-servo. The physical hardware is driven by C++ on an Arduino, while a companion product landing page built with React, Next.js, and Three.js renders our interactive 3D designs directly in the browser for technical demonstrations.",
      technologies: ["Python (CadQuery)", "React.js", "Next.js", "Three.js", "C++ (Arduino)", "Hardware Integration", "Rapid Prototyping"],
      githubUrl: "https://github.com/Amit-B8/Make-a-Thon", 
      liveUrl: "https://v0-auto-turn-cylinder-landing-page.vercel.app/?_vercel_share=Ta9C7uh9CEP9RAEk3R3RDBPYXhPAGPf7",   
      image: "/MakeAThon.jpg", 
      images: [
        "/AutoCylinder.jpg?height=200&width=300", 
      ],
      challengesFaced:
      "We were working under a strict 48-hour deadline, which made traditional 3D printing iteration nearly impossible. We were also entering a mostly mechanical engineering competition with little to no CAD experience, so I had to teach myself CAD quickly as well as figure out how to 3D print within a very short timeframe, which took a while to get comfortable with. To work within the time constraints, I optimized the CAD models by reducing unnecessary Z-height and designed a low-profile speed sleeve with 0.8 mm walls, which brought print times down from hours to under 15 minutes. On the electronics side, fitting everything into a tight housing required hardware workarounds, so we used the microcontroller’s internal pull-up resistors to eliminate the need for external breadboard wiring. Because of the time pressure, we went through multiple failed concepts, including manual grippers and test cup designs, before landing on a working approach. I documented these iterations in an open-source GitHub “graveyard” to show the full design process and not just the final result."
    },
    {
      title: "InkRush",
      description: "A real-time multiplayer Draw & Guess game utilizing a client-server architecture. Features lag-compensated drawing synchronization, an embedded H2 database for word management, and a responsive JavaFX GUI.",
      detailedDescription:
        "InkRush is a competitive multiplayer drawing game where one player draws while others guess. The challenge was creating a real-time synchronization system that maintains drawing consistency across all clients despite network latency. The application uses an H2 embedded database to manage the word list for different difficulty levels, and a JavaFX GUI provides a polished user experience.",
      technologies: ["Java", "JavaFX", "H2 Database", "SceneBuilder"],
      githubUrl: "https://github.com/Amit-B8/InkRush",
      liveUrl: "#",
      image: "/InkRush.png",
      // images: [
      //   "/InkRush.png?height=200&width=300",
      //   // Add more images here: "/path/to/image2.png", "/path/to/image3.png"
      // ],
      challengesFaced:
        "Synchronizing real-time drawing data across the network while handling latency was extremely challenging. I implemented a differential update system that only sends changed pixels rather than the entire canvas, reducing bandwidth by 95%. The H2 database integration required careful schema design to support efficient word retrieval with category filters.",
    },
    {
      title: "BO3",
      description: "A competitive local multiplayer Best of Three game built in Python. Features a custom graphical interface with real-world imagery, event-driven score tracking, and dynamic visuals for an engaging gameplay experience.",
      detailedDescription:
        "BO3 is an engaging local multiplayer game built with Python and Tkinter. Two players compete in a best-of-three series with dynamic scoring and visual feedback. The game features custom graphics, animated transitions, and a responsive event-driven architecture that provides a smooth gaming experience.",
      technologies: ["Python", "Tkinter"],
      githubUrl: "https://github.com/Amit-B8/BO3",
      liveUrl: "#",
      image: "/BO3Logo.png",
      challengesFaced:
        "Creating smooth animations in Tkinter was challenging due to its limitations. I implemented a frame-based animation system with custom rendering to achieve fluid motion effects. Managing the event loop to handle both user input and animations without blocking the UI required careful threading and callback management.",
    },
  ]

  const experience = [
    {
      title: "Digital Infrastructure Solutions Intern",
      company: "HNTB",
      logo: "/logos/hntb.png",
      period: "May 2026 - Present",
      description: "Developed and optimized full-stack web applications using Angular, TypeScript, JavaScript, HTML, and CSS, while building and troubleshooting backend cloud infrastructure with Python and AWS. Engineered interactive GIS solutions using ArcGIS Pro and ArcGIS Experience Builder for major transportation initiatives, including a World Cup traffic management tool and live occupancy widgets. Authored custom SQL expressions to drive real-time map filters and UI triggers.",
      images: ["/HNTB1.jpg", "/HNTB2.jpg", "/HNTB3.jpg", "/HNTB4.JPG"],
    },
    {
      title: "Information Technology Specialist",
      company: "University of Iowa - Information Technology Services (ITS)",
      logo: "/logos/iowa.png",
      period: "September 2026 - Present",
      description: "Support the ITS Physical Infrastructure team on the Port Reclamation Project by verifying and documenting network infrastructure across campus. Identify active and inactive network ports, validate physical connections against existing records, investigate discrepancies, and help maintain accurate network inventory data for infrastructure planning, security, and resource management.",
    },
    {
      title: "Supply Chain Planner Intern",
      company: "Eaton",
      logo: "/logos/eaton.svg",
      period: "May 2025 - August",
      description:
        "Collaborated on a project to optimize order modifiers by developing a more efficient method to pull, review, and update planning data, improving visibility for potential changes. Analyzed excess inventory using large Excel datasets and maintained Oracle data by identifying usage patterns, correcting lead time errors, updating bills of materials, renaming parts, and contributing to non-standard job processing to support inventory reduction and data accuracy.",
      images: ["/Eaton1.jpg", "/Eaton2.JPEG", "/Eaton3.JPEG", "/Eaton4.JPEG"],
    },
    {
      title: "Soccer Referee",
      company: "U.S Soccer Federation",
      logo: "/logos/us-soccer.png",
      period: "June 2017 - 2024",
      description:
        "Officiated 4+ youth soccer games per week for ages 10-18, including both regular season and tournament matches, ensuring safety, fairness, and consistent rule enforcement. Assisted injured players and resolved conflicts to maintain a safe environment. Covered extra games during busy tournaments or referee absences to keep matches running smoothly.",
      // images: ["/BO3Logo.jpg", "/BO3Logo.jpg"],
    },
    {
      title: "Desk Clerk",
      company: "University of Iowa Housing & Dining",
      logo: "/logos/iowa.png",
      period: "August 2025 - Present",
      description:
        "Assist residents with package pickup, key management, and general inquiries. Manage resident data and package records using Excel while ensuring accuracy and confidentiality. Collaborate with staff to maintain a welcoming and efficient dorm environment.",
      // images: ["/BO3Logo.jpg", "/BO3Logo.jpg"],
    },
  ]

  const renderProjectCard = (project: typeof projects[0], index: number) => (
    <motion.div
      key={project.title}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{
        y: -4,
        boxShadow: "0 20px 40px rgba(99,102,241,0.2)",
      }}
      onClick={() => openProject(project)}
      className="cursor-pointer"
    >
      <Card className="overflow-hidden h-full bg-white/60 backdrop-blur-sm border-white/60 hover:border-slate-300/70 transition-colors relative group">
        <motion.div
          className={`aspect-video relative overflow-hidden ${project.containImage ? "bg-[#020a18]" : "bg-transparent"}`}
          whileHover={{ scale: 1.05 }}
        >
          <Image
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={project.containImage ? "object-contain scale-110" : "object-cover"}
          />
          <motion.div
            className="absolute inset-0 bg-black/0 flex flex-col items-center justify-center"
            whileHover={{ backgroundColor: "rgba(0,0,0,0.4)" }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileHover={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="text-center"
            >
              <p className="text-white font-semibold text-base">
                Click to view details
              </p>
            </motion.div>
          </motion.div>
        </motion.div>

        <CardHeader>
          <CardTitle className="flex items-start justify-between gap-2 text-lg sm:text-xl">
            <h3>{project.title}</h3>
            <div className="flex shrink-0 space-x-1">
              {project.githubUrl && project.githubUrl !== "#" && (
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <Button
                    variant="ghost"
                    size="icon"
                    asChild
                    title="View Code"
                  >
                    <Link
                      href={project.githubUrl}
                      aria-label={`View ${project.title} on GitHub`}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <Github className="h-4 w-4" />
                    </Link>
                  </Button>
                </motion.div>
              )}

              {project.liveUrl !== "#" && (
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <Button
                    variant="ghost"
                    size="icon"
                    asChild
                    title="Live Demo"
                  >
                    <Link
                      href={project.liveUrl}
                      aria-label={`Try ${project.title}`}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Link>
                  </Button>
                </motion.div>
              )}
            </div>
          </CardTitle>
          <CardDescription className="text-sm leading-relaxed line-clamp-4">
            {project.description}
          </CardDescription>
        </CardHeader>

        <CardContent className="mt-auto space-y-5">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, techIndex) => (
              <motion.div
                key={techIndex}
                whileHover={{ scale: 1.05 }}
              >
                <Badge
                  variant="outline"
                  className="text-xs bg-white/50 hover:bg-white/80"
                >
                  {tech}
                </Badge>
              </motion.div>
            ))}
          </div>
          <Button
            variant="ghost"
            className="px-0 hover:bg-transparent hover:underline underline-offset-4"
            aria-label={`View details about ${project.title}`}
            onClick={(event) => {
              event.stopPropagation()
              openProject(project)
            }}
          >
            View project <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  )

  return (
    <div
      className={`min-h-screen ${themes[theme]} transition-all duration-500 relative`}
    >
      {/* Animated Glassmorphism Background Effect */}
      <div className="fixed inset-0 -z-10 opacity-40">
        <motion.div
          animate={{
            background: [
              "radial-gradient(at 20% 50%, rgba(99, 102, 241, 0.1) 0px, transparent 50%)",
              "radial-gradient(at 80% 80%, rgba(139, 92, 246, 0.1) 0px, transparent 50%)",
              "radial-gradient(at 40% 40%, rgba(99, 102, 241, 0.1) 0px, transparent 50%)",
            ],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute inset-0"
        />
      </div>

      {/* Navigation */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md"
      >
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 items-center justify-between">
            <motion.div
              className="flex items-center"
              whileHover={{ scale: 1.05 }}
            >
              <Link href="/" className="flex items-center space-x-2">
                <Code className="h-6 w-6" />
                <span className="font-bold">Amit Boodhoo</span>
              </Link>
            </motion.div>

            <div className="flex items-center space-x-2 sm:space-x-6">
              <nav aria-label="Primary" className="hidden md:flex items-center space-x-6">
                {["About", "Skills", "Projects", "Experience", "Contact"].map(
                  (item) => (
                    <motion.div
                      key={item}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <a
                        href={`#${item.toLowerCase()}`}
                        className="text-sm font-medium hover:text-primary transition-colors"
                      >
                        {item}
                      </a>
                    </motion.div>
                  )
                )}
              </nav>

              <motion.div
                className="flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
              >
                <button
                  type="button"
                  onClick={() => setThemeOpen((prev) => !prev)}
                  aria-label="Open color theme menu"
                  className="cursor-pointer rounded p-0.5 hover:bg-slate-100 transition-colors"
                >
                  <Palette className="h-4 w-4" aria-hidden="true" />
                </button>
                <Select value={theme} onValueChange={setTheme} open={themeOpen} onOpenChange={setThemeOpen}>
                  <SelectTrigger aria-label="Color theme" className="w-30 sm:w-30">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="blue">🔵 Blue</SelectItem>
                    <SelectItem value="purple">🟣 Purple</SelectItem>
                    <SelectItem value="red">🔴 Red</SelectItem>
                    <SelectItem value="green">🟢 Green</SelectItem>
                    <SelectItem value="pink">🩷 Pink</SelectItem>
                    <SelectItem value="yellow">🟡 Yellow</SelectItem>
                    <SelectItem value="gray">⚫ Gray</SelectItem>
                    <SelectItem value="emerald">❇️ Emerald</SelectItem>
                    <SelectItem value="cyan">💠 Cyan</SelectItem>
                    <SelectItem value="orange">🟠 Orange</SelectItem>
                  </SelectContent>
                </Select>
              </motion.div>
            </div>
          </div>
        </div>
        <nav className="flex justify-center gap-4 overflow-x-auto border-t px-4 py-3 md:hidden" aria-label="Sections">
          {["About", "Skills", "Projects", "Experience", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="shrink-0 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">
              {item}
            </a>
          ))}
        </nav>
      </motion.header>

      <main>
      {/* Hero Section */}
      <section id="about" className="w-full py-16 sm:py-24 md:py-32 bg-transparent">
        <div className="container max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6 w-full"
            >
              <motion.div
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-full mx-auto"
                whileHover={{ scale: 1.1, boxShadow: "0 0 30px rgba(99,102,241,0.4)" }}
                transition={{ duration: 0.3 }}
              >
                <Image
                  src="/pfp.jpg"
                  alt="Amit Boodhoo"
                  width={128}
                  height={128}
                  preload
                  sizes="(max-width: 640px) 96px, 128px"
                  className="w-24 h-24 sm:w-32 sm:h-32 rounded-full shadow-lg mx-auto object-cover"
                />
              </motion.div>

              <motion.h1
                className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter ${textColors[theme]}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Hi, I'm{" "}
                <span className={`text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl ${textColors[theme]}`}>
                  Amit Boodhoo
                </span>
              </motion.h1>

              <motion.p
                className="mx-auto max-w-[600px] text-base sm:text-lg md:text-xl leading-relaxed text-muted-foreground px-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                Full Stack Developer building web applications and hands-on hardware
                projects with React, Python, and embedded systems.
              </motion.p>
            </motion.div>

            <motion.div
              className="flex flex-wrap justify-center gap-3 px-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" asChild className="w-full sm:w-auto">
                  <a href="#projects">
                    View Projects
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" variant="outline" asChild className="bg-white/50">
                  <a href="#contact">
                    <Mail className="mr-2 h-4 w-4" />
                    Get In Touch
                  </a>
                </Button>
              </motion.div>
            </motion.div>

            <motion.div
              className="flex space-x-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              {[
                { href: "https://github.com/Amit-B8", icon: Github, label: "GitHub profile" },
                { href: "https://www.linkedin.com/in/amitboodhoo", icon: Linkedin, label: "LinkedIn profile" },
              ].map((social, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{
                    scale: 1.2,
                    boxShadow: "0 0 20px rgba(99,102,241,0.5)",
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button variant="ghost" size="icon" asChild>
                    <Link href={social.href} aria-label={social.label} target="_blank" rel="noopener noreferrer">
                      <social.icon className="h-5 w-5" />
                    </Link>
                  </Button>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="w-full py-16 sm:py-24 bg-transparent">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="text-center space-y-4">
              <motion.h2
                className="text-2xl sm:text-3xl font-bold tracking-tighter"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                Skills & Technologies
              </motion.h2>
              <motion.p
                className="text-muted-foreground max-w-[600px] mx-auto text-sm sm:text-base px-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                Here are the technologies and tools I work with to bring ideas to
                life.
              </motion.p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{
                    scale: 1.1,
                    boxShadow: "0 10px 30px rgba(99,102,241,0.3)",
                  }}
                  className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-lg bg-white/40 backdrop-blur-sm hover:bg-white/60 transition-colors"
                >
                  <motion.img
                    src={skill.icon || "/placeholder.svg"}
                    alt={skill.name}
                    width={48}
                    height={48}
                    loading="lazy"
                    decoding="async"
                    className="w-10 h-10 sm:w-12 sm:h-12 mb-2 object-contain"
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6 }}
                  />
                  <span className="text-sm sm:text-base font-semibold text-black text-center">
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mt-12 p-6 sm:p-8 text-center rounded-xl bg-white/40 backdrop-blur-sm border border-white/20"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-black mb-4">
                Certification
              </h3>
              <div className="p-2">
                <h4 className="text-lg sm:text-xl text-black mb-2">
                  Google Cybersecurity Professional Certificate V2
                </h4>
                <p className="text-black mb-4 text-sm sm:text-base">
                  Coursera • Issued 2025
                </p>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    href="https://www.credly.com/badges/3f317c82-ba85-4393-b617-e3e3b9a57b65/linked_in_profile"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-black font-semibold underline hover:text-black/80 text-base sm:text-lg"
                  >
                    View Certificate{" "}
                    <ExternalLink className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="w-full py-16 sm:py-24 bg-transparent">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="text-center space-y-4">
              <motion.h2
                className="text-2xl sm:text-3xl font-bold tracking-tighter"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                Featured Projects
              </motion.h2>
              <motion.p
                className="text-muted-foreground max-w-[600px] mx-auto text-sm sm:text-base px-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                A showcase of my recent work and personal projects. Click any
                project card to learn more.
              </motion.p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, index) => renderProjectCard(project, index))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="w-full py-16 sm:py-24 bg-transparent">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="text-center space-y-4">
              <motion.h2
                className="text-2xl sm:text-3xl font-bold tracking-tighter"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                Work Experience
              </motion.h2>
              <motion.p
                className="text-muted-foreground max-w-[600px] mx-auto text-sm sm:text-base px-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                My professional journey and key accomplishments.
              </motion.p>
            </div>

            <div className="space-y-6">
              {experience.map((job, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ x: 5 }}
                >
                  <Card className="bg-white/50 backdrop-blur-sm border-white/20 hover:border-white/40 transition-all">
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <div className="flex h-16 w-20 shrink-0 items-center justify-center rounded-xl border border-slate-200/70 bg-white p-2 shadow-sm sm:w-24">
                          <img src={job.logo} alt={`${job.company} logo`} width={80} height={48} loading="lazy" decoding="async" className="max-h-full w-full object-contain" />
                        </div>
                        <div className="min-w-0 flex-1 space-y-2">
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                            <CardTitle className="text-lg sm:text-xl">
                              <h3>{job.title}</h3>
                            </CardTitle>
                            <motion.div className="shrink-0" whileHover={{ scale: 1.05 }}>
                              <Badge variant="secondary" className="w-fit">
                                {job.period}
                              </Badge>
                            </motion.div>
                          </div>
                          <CardDescription className="font-medium text-sm sm:text-base">
                            {job.company}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground text-sm sm:text-base">
                        {job.description}
                      </p>
                      
                      {/* Check if the job has images in the array */}
                      {job.images && job.images.length > 0 && (
                        <div className="flex flex-col space-y-3">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="w-fit bg-white/50 hover:bg-white/80 transition-colors"
                            onClick={() => toggleJobImages(index)}
                          >
                            <ImageIcon className="mr-2 h-4 w-4" />
                            {expandedJobs[index] ? "Hide Images" : "View Images"}
                          </Button>

                          {/* The Animated Image Gallery */}
                          {expandedJobs[index] && (
                            <motion.div 
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              className="flex gap-3 overflow-x-auto pb-2 pt-2"
                            >
                              {job.images.map((img, i) => (
                                <Dialog key={i}>
                                  {/* The small clickable image */}
                                  <DialogTrigger asChild>
                                    <motion.img
                                      src={img}
                                      alt={`${job.company} project ${i + 1}`}
                                      loading="lazy"
                                      decoding="async"
                                      className="h-24 w-36 object-cover rounded-md border border-white/50 shadow-sm cursor-pointer"
                                      whileHover={{ scale: 1.05 }}
                                    />
                                  </DialogTrigger>
                                  
                                  {/* The zoomed-in lightbox view */}
                                  <DialogContent className="max-w-3xl bg-black/90 border-none shadow-none p-0 overflow-hidden flex justify-center items-center">
                                    <DialogTitle className="sr-only">Image Preview</DialogTitle>
                                    <img 
                                      src={img} 
                                      alt={`Full screen ${job.company} project ${i + 1}`} 
                                      loading="lazy"
                                      decoding="async"
                                      className="w-full h-auto max-h-[85vh] object-contain rounded-md"
                                    />
                                  </DialogContent>
                                </Dialog>
                              ))}
                            </motion.div>
                          )}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="w-full py-16 sm:py-24 bg-transparent">
        <div className="container max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="text-center space-y-4">
              <motion.h2
                className="text-2xl sm:text-3xl font-bold tracking-tighter"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                Get In Touch
              </motion.h2>
              <motion.p
                className="text-muted-foreground max-w-[600px] mx-auto text-sm sm:text-base px-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                I'm always interested in new opportunities and collaborations.
                Let's connect and discuss how we can work together!
              </motion.p>
            </div>

            <motion.div
              className="flex flex-col sm:flex-row justify-center gap-4 px-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button size="lg" asChild className="w-full sm:w-auto">
                  <Link href="mailto:aboodhoo@uiowa.edu">
                    <Mail className="mr-2 h-4 w-4" />
                    Send Email
                  </Link>
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto bg-transparent"
                  onClick={copyEmail}
                  disabled={copyStatus === "copied"}
                >
                  {copyStatus === "copied" ? (
                    <Check className="mr-2 h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Copy className="mr-2 h-4 w-4" aria-hidden="true" />
                  )}
                  <span role="status" aria-live="polite">
                    {copyStatus === "copied" ? "Copied!" : copyStatus === "error" ? "Copy failed — try again" : "Copy email"}
                  </span>
                </Button>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant="outline"
                  size="lg"
                  asChild
                  className="w-full sm:w-auto bg-transparent"
                >
                  <Link
                    href="https://www.linkedin.com/in/amitboodhoo"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="mr-2 h-4 w-4" />
                    Connect on LinkedIn
                  </Link>
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
      </main>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="border-t py-6 md:py-8 bg-white/40 backdrop-blur-sm"
      >
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center gap-4 md:flex-row md:justify-between">
            <div className="flex flex-col items-center gap-4 md:flex-row md:gap-2">
              <Code className="h-6 w-6" />
              <p className="text-center text-xs sm:text-sm leading-loose text-muted-foreground">
                Built with Next.js, Tailwind CSS, and Framer Motion. © {new Date().getFullYear()}{" "}
                Amit Boodhoo.
              </p>
            </div>
          </div>
        </div>
      </motion.footer>

      {/* Project Details Page View */}
      {selectedProject && (
        <ProjectDetailsPage
          project={selectedProject}
          onBack={closeProject}
          theme={theme}
        />
      )}
    </div>
  )
}
