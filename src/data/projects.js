// Links: leave empty until a real URL exists.
// The command field is decorative and appears in each project card.

export const PROJECTS = [
  {
    id: 'splunk-siem',
    title: 'Splunk SIEM Investigation',
    status: 'Completed',
    icon: 'Search',
    accent: 'neon',
    command: 'index=* | stats count by sourcetype',
    description:
      'Hands-on experience using Splunk to explore security logs, investigate suspicious activities, analyse events, and develop SOC investigation skills.',
    tools: ['Splunk', 'SIEM', 'Log Analysis', 'Security Monitoring'],
    skills: ['Log searching', 'Event correlation', 'Investigation workflow'],
    links: {
      project: '',
      docs: 'https://github.com/gospel-njokuocha/gospel-njokuocha.github.io/blob/main/docs/Splunk-SIEM-Investigation.md/Splunk-SIEM-Investigation.md',
      github: '',
    },
  },
  {
    id: 'wireshark',
    title: 'Wireshark Network Traffic Analysis',
    status: 'Completed',
    icon: 'Activity',
    accent: 'electric',
    command: 'dns && ip.src == <source>',
    description:
      'Practical network traffic analysis using Wireshark. Investigating network communications, identifying source IP addresses, examining DNS queries, and understanding network protocols.',
    tools: ['Wireshark', 'Network Analysis', 'DNS', 'TCP/IP'],
    skills: ['Packet analysis', 'DNS query inspection', 'IP investigation'],
    links: { 
      project: '',
      docs: 'https://github.com/gospel-njokuocha/gospel-njokuocha.github.io/blob/main/docs/Wireshark-Network-Traffic-Analysis.md',
      github: '',
    },
  },
  {
    id: 'bandit',
    title: 'OverTheWire Bandit Linux Challenges',
    status: 'Completed',
    icon: 'Terminal',
    accent: 'neon',
    command: 'ssh bandit0@bandit.labs.overthewire.org -p 2220',
    description:
      'Hands-on Linux security learning through OverTheWire Bandit challenges. Practising Linux commands, file permissions, SSH connections, file discovery, and basic security concepts.',
    tools: ['Linux', 'SSH', 'Bash', 'Command Line'],
    skills: ['File permissions', 'File discovery', 'Remote access basics'],
    links: {
      project: 'https://overthewire.org/wargames/bandit/',
      docs: 'https://github.com/gospel-njokuocha/gospel-njokuocha.github.io/blob/main/docs/OverTheWire-Bandit-Linux-Challenges.md',
      github: '',
    },
    linkNotes: {
      project: '',
      docs: 'https://github.com/gospel-njokuocha/gospel-njokuocha.github.io/blob/main/docs/Ubuntu-Firewall-Configuration.md',
      github: '',
    },
  },
  {
    id: 'ufw',
    title: 'Ubuntu Firewall Configuration',
    status: 'In Progress',
    icon: 'ShieldAlert',
    accent: 'electric',
    command: 'sudo ufw status verbose',
    description:
      'Configuring and understanding firewall protection on Ubuntu, exploring firewall rules, network access restrictions, and basic Linux security hardening.',
    tools: ['Ubuntu', 'UFW', 'Linux', 'Network Security'],
    skills: ['Firewall rules', 'Access restriction', 'Basic hardening'],
    links: { 
      project: '',
      docs: 'https://github.com/gospel-njokuocha/gospel-njokuocha.github.io/blob/main/docs/Ubuntu-Firewall-Configuration.md',
      github: '',
    },
  },
  {
    id: 'apache',
    title: 'Ubuntu Apache Web Server',
    status: 'In Progress',
    icon: 'Server',
    accent: 'neon',
    command: 'sudo systemctl status apache2',
    description:
      'Building and deploying a basic restaurant website using HTML and CSS on an Ubuntu machine running Apache Web Server.',
    tools: ['Ubuntu', 'Apache', 'HTML', 'CSS'],
    skills: ['Web server setup', 'Static site deployment', 'Basic web administration'],
    links: { 
      project: '',
      docs: 'https://github.com/gospel-njokuocha/gospel-njokuocha.github.io/blob/main/docs/Ubuntu-Apache-Web-Server.md',
      github: '',
    },
  },
]