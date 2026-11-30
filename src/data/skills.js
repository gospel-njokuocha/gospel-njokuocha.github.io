// level: 'Beginner' | 'Developing'  (kept honest on purpose)
export const LEVELS = {
  Beginner: 35,
  Developing: 60,
}

export const SKILL_GROUPS = [
  {
    title: 'Security Operations',
    icon: 'ShieldCheck',
    skills: [
      { name: 'SOC Fundamentals', level: 'Developing' },
      { name: 'Security Monitoring', level: 'Developing' },
      { name: 'Incident Detection', level: 'Developing' },
      { name: 'Incident Response Fundamentals', level: 'Beginner' },
      { name: 'Threat Analysis', level: 'Beginner' },
      { name: 'Log Analysis', level: 'Developing' },
    ],
  },
  {
    title: 'Security Tools',
    icon: 'Radar',
    skills: [
      { name: 'Splunk', level: 'Developing' },
      { name: 'Wireshark', level: 'Developing' },
      { name: 'OverTheWire Bandit', level: 'Developing' },
    ],
  },
  {
    title: 'Networking',
    icon: 'Network',
    skills: [
      { name: 'TCP/IP Fundamentals', level: 'Developing' },
      { name: 'DNS Analysis', level: 'Developing' },
      { name: 'Network Traffic Analysis', level: 'Developing' },
      { name: 'IP Address Investigation', level: 'Developing' },
      { name: 'Network Protocols', level: 'Beginner' },
    ],
  },
  {
    title: 'Operating Systems',
    icon: 'Terminal',
    skills: [
      { name: 'Linux', level: 'Developing' },
      { name: 'Ubuntu', level: 'Developing' },
      { name: 'Windows', level: 'Developing' },
      { name: 'Windows PowerShell', level: 'Beginner' },
    ],
  },
  {
    title: 'Other Technical Skills',
    icon: 'Code2',
    skills: [
      { name: 'HTML', level: 'Developing' },
      { name: 'CSS', level: 'Developing' },
      { name: 'Basic Web Administration', level: 'Beginner' },
      { name: 'Apache Web Server', level: 'Beginner' },
      { name: 'Linux Firewall Configuration', level: 'Beginner' },
    ],
  },
]
