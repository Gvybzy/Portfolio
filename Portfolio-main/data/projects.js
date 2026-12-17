// Featured project data — manually curated, sourced from actual repository
// descriptions on github.com/Gvybzy.
// Optional fields per project: features: [], screenshots: [{ src, alt }], demo: "https://..."
export const projects = [
  {
    name: "File-Integrity-Monitor",
    category: "Security",
    status: "COMPLETED",
    technologies: [
      "Python",
      "Tkinter",
      "SHA-256",
      "HMAC-SHA256",
      "JSON",
      "Threading",
      "Logging",
      "Unit Testing"
    ],
    description:
      "A Python-based desktop application that monitors file integrity using SHA-256 hashing and HMAC-SHA256 authentication to detect unauthorized file modifications, additions, and deletions.",
    whatIBuilt:
      "I built a desktop-based File Integrity Monitoring tool with a Tkinter GUI, authenticated file baselines, background scanning, security alerts, and an activity logging system.",
    whatILearned:
      "I practiced cryptographic hashing, HMAC authentication, file system operations, baseline verification, multithreading, exception handling, logging, and software testing.",
    features: [
      "Detects unauthorized file modifications, additions, and deletions",
      "SHA-256 hashing with HMAC-SHA256 authenticated baselines",
      "Desktop GUI built with Tkinter",
      "Background scanning",
      "Security alerts and activity logging",
    ],
    github: "https://github.com/Gvybzy/File-Integrity-Monitor",
  },
  {
    name: "Log-analyzer",
    category: "Security",
    status: "COMPLETED",
    technologies: ["Python", "Log Analysis", "Detection Rules", "JSON", "Unit Testing"],
    description:
      "A Python command-line tool that analyzes web server logs and flags rule-based indicators of potentially suspicious activity.",
    whatIBuilt:
      "I built a local Python command-line log analyzer that parses Apache/Nginx-style access logs and applies six configurable detection rules.",
    whatILearned:
      "I practiced log parsing, regular expressions, IP-based event tracking, time-window analysis, URL decoding, detection rules, and unit testing.",
    features: [
      "Command-line analysis that runs locally",
      "Parses Apache/Nginx-style access logs",
      "Six configurable detection rules",
      "Flags indicators of potentially suspicious activity",
    ],
    github: "https://github.com/Gvybzy/Log-analyzer",
  },
  {
    name: "WinFix-Toolkit",
    category: "Learning",
    status: "Active",
    technologies: ["Batch", "Windows", "Document Processing"],
    description:
      "A lightweight Windows toolkit designed to automate common system maintenance and troubleshooting tasks through simple batch scripts.",
    whatIBuilt:
      "A collection of batch-based utilities that automate Windows maintenance, system checks, cleanup tasks, and other practical troubleshooting functions.",
    whatILearned:
      "Working with Windows command-line tools, writing batch scripts, automating repetitive system tasks, and understanding how basic system utilities interact with the Windows environment.",
    features: [
      "Batch-based maintenance utilities for Windows",
      "System checks",
      "Cleanup tasks",
      "Practical troubleshooting functions",
    ],
    github: "https://github.com/Gvybzy/WinFix-Toolkit",
  },
];
