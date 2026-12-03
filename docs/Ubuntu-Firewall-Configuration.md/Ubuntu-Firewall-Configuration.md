# Ubuntu Firewall Configuration Using UFW

## 1. Project Overview

This project documents my practical learning experience configuring and managing a firewall on Ubuntu using Uncomplicated Firewall (UFW).

The objective is to understand basic firewall operations, manage network access rules, and explore how firewalls help protect Linux systems against unauthorised network connections.

## 2. Project Objectives

- Understand the fundamentals of firewalls.
- Learn how to install and configure UFW.
- Enable and disable firewall protection.
- Create rules to allow and deny network traffic.
- Inspect existing firewall rules.
- Understand basic inbound and outbound traffic control.
- Develop Linux system security skills.

## 3. Tools and Technologies

- Ubuntu Linux
- Uncomplicated Firewall (UFW)
- Linux Terminal
- Command-line utilities
- Network Security

## 4. Practical Activities

### Task 1: Check UFW Installation

Check whether UFW is installed.

Command:

`sudo ufw status`

### Task 2: Enable the Firewall

Enable UFW to activate firewall protection.

Command:

`sudo ufw enable`

**Safety note:** Before enabling UFW on a remote server, ensure SSH access is allowed to avoid locking yourself out.

### Task 3: Allow Network Traffic

Create firewall rules to permit specific services.

Example:

`sudo ufw allow 22/tcp`

This permits TCP traffic on port 22, commonly used by SSH.

### Task 4: Deny Network Traffic

Create a rule to block a specific port.

Example:

`sudo ufw deny 23/tcp`

This blocks TCP traffic on port 23.

### Task 5: Check Firewall Status

Display the firewall status and configured rules.

Command:

`sudo ufw status verbose`

### Task 6: Review Firewall Rules

Display numbered firewall rules.

Command:

`sudo ufw status numbered`

## 5. Firewall Configuration Findings

Record the actual results of your practical exercises.

| Investigation Area | Findings |
|---|---|
| UFW installation | To be completed |
| Firewall status | To be completed |
| Allowed ports | To be completed |
| Denied ports | To be completed |
| Configured rules | To be completed |

## 6. Screenshots and Evidence

Insert screenshots showing:

1. Ubuntu terminal.
2. UFW installation or version check.
3. Firewall activation.
4. Allowed traffic rule.
5. Denied traffic rule.
6. Firewall status.
7. Configured firewall rules.

## 7. Skills Developed

- Ubuntu administration.
- Linux command-line operations.
- Firewall configuration.
- Network access control.
- Basic system hardening.
- Network security fundamentals.
- Technical troubleshooting.

## 8. Lessons Learned

This project demonstrates how UFW can be used to manage firewall rules and control network access on Ubuntu systems.

It also provides practical exposure to Linux security administration and the importance of restricting unnecessary network services.

## 9. Project Status

**Status: In Progress.**

Additional practical exercises, screenshots, and verified configuration findings will be added as the project develops.