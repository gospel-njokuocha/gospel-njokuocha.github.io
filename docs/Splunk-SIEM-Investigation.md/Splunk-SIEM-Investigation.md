# Splunk SIEM Investigation

## 1. Project Overview

This project documents my hands-on learning experience using Splunk as a Security Information and Event Management (SIEM) tool.

The objective is to explore security logs, monitor authentication activities, identify suspicious behaviour, and understand how SOC analysts investigate security events.

## 2. Project Objectives

- Understand the fundamentals of SIEM.
- Explore and search security logs using Splunk.
- Identify failed login attempts.
- Identify accounts targeted by repeated login attempts.
- Investigate successful login activities.
- Examine PowerShell command activity.
- Identify URLs accessed by users.
- Build a dashboard for security monitoring.

## 3. Tools and Technologies

- Splunk
- Search Processing Language (SPL)
- Windows Event Logs
- Security Monitoring
- Log Analysis

## 4. Investigation Activities

The following activities form part of this project:

### Task 1: Identify Failed Login Attempts

Investigate authentication logs to identify failed login attempts and their associated source IP addresses.

### Task 2: Identify Targeted Accounts

Determine which user accounts receive repeated failed login attempts.

### Task 3: Identify Successful Logins

Examine successful authentication events and identify the source IP addresses involved.

### Task 4: Investigate PowerShell Activity

Search for recorded PowerShell commands to understand command-line activity.

### Task 5: Investigate Visited URLs

Examine available web activity logs to identify URLs requested by users.

## 5. Splunk Dashboard

A dashboard named **SOC Monitoring** is being developed to display important security information.

Planned dashboard panels:

- Source IP addresses with failed logins.
- Accounts targeted by failed logins.
- Source IP addresses with successful logins.
- Recorded PowerShell commands.
- URLs visited or requested.

## 6. Findings and Observations

This section will contain findings from the actual investigations.

**Findings:** To be completed after reviewing the Splunk search results.

**Observations:** To be updated with evidence from the investigation.

## 7. Screenshots and Evidence

Insert screenshots showing:

1. Splunk search interface.
2. Failed login investigation.
3. Targeted account investigation.
4. Successful login investigation.
5. PowerShell activity search.
6. URL investigation.
7. SOC Monitoring dashboard.

## 8. Skills Developed

- SIEM fundamentals.
- Security log analysis.
- SPL search fundamentals.
- Authentication monitoring.
- Security event investigation.
- Dashboard development.
- Basic SOC investigation workflow.

## 9. Lessons Learned

This project is helping me understand how security analysts use SIEM platforms to monitor systems, investigate suspicious activities, analyse security events, and support incident detection.

## 10. Project Status

Completed.

More investigation results, screenshots, and technical findings will be added as the project develops.
## 11. Practical Evidence and Screenshots

### Splunk Search Interface
![Splunk Search Interface](https://gospel-njokuocha.github.io/images/projects/splunk/splunk-search.png)

### Failed Login Investigation
![Failed Login Investigation](https://gospel-njokuocha.github.io/images/projects/splunk/failed-logins.png)

### Targeted User Accounts
![Targeted User Accounts](https://gospel-njokuocha.github.io/images/projects/splunk/targeted-accounts.png)

### Authentication Timeline
![Authentication Timeline](https://gospel-njokuocha.github.io/images/projects/splunk/authentication-timeline.png)

### SOC Monitoring Dashboard
![SOC Monitoring Dashboard](https://gospel-njokuocha.github.io/images/projects/splunk/soc-monitoring-dashboard.png)

### Event Distribution
![Event Distribution](https://gospel-njokuocha.github.io/images/projects/splunk/event-distribution.png)

### PowerShell Investigation
![PowerShell Investigation](https://gospel-njokuocha.github.io/images/projects/splunk/powershell-investigation.png)
