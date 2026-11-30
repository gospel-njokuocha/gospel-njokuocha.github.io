// Add new entries to the END of this list as you progress.
// status: 'done' | 'current'
// Dates are intentionally left out so nothing is invented; add `period: 'Month YYYY'` if you wish.

export const JOURNEY = [
  {
    title: 'Introduction to Cybersecurity',
    detail: 'Completed the Cisco Introduction to Cybersecurity course and built core security fundamentals.',
    icon: 'ShieldCheck',
    status: 'done',
  },
  {
    title: 'Linux and Ubuntu Fundamentals',
    detail: 'Learned Linux and Ubuntu administration, including firewall configuration and Apache web server setup.',
    icon: 'Terminal',
    status: 'done',
  },
  {
    title: 'Wireshark Network Traffic Analysis',
    detail: 'Practised inspecting packets, DNS queries, source IP addresses and network protocols.',
    icon: 'Activity',
    status: 'done',
  },
  {
    title: 'OverTheWire Bandit Challenges',
    detail: 'Worked through Linux command-line challenges covering permissions, SSH and file discovery.',
    icon: 'Lock',
    status: 'done',
  },
  {
    title: 'Splunk SIEM Investigations',
    detail: 'Explored security logs and investigated suspicious activity using Splunk.',
    icon: 'Search',
    status: 'done',
  },
  {
    title: 'SOC Analyst Practical Learning',
    detail: 'Ongoing hands-on practice in security monitoring, detection and incident investigation.',
    icon: 'Radar',
    status: 'current',
  },
]

// Shown in the "Currently Learning" section. Edit freely.
export const CURRENTLY_LEARNING = [
  { topic: 'SOC analyst workflows', note: 'Triage, investigation and documentation habits.', icon: 'Radar' },
  { topic: 'Splunk searching', note: 'Writing better SPL searches and reading event data.', icon: 'Search' },
  { topic: 'Incident response fundamentals', note: 'Detection, containment and reporting basics.', icon: 'ShieldAlert' },
  { topic: 'Network traffic analysis', note: 'Going deeper with Wireshark and protocols.', icon: 'Network' },
]
