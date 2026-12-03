# Wireshark Network Traffic Analysis

## 1. Project Overview

This project focuses on practical network traffic analysis using Wireshark, an open-source network protocol analyser.

The objective is to understand how network communications occur, examine captured packets, investigate DNS queries, identify source IP addresses, and develop foundational network security monitoring skills.

## 2. Project Objectives

- Understand the fundamentals of packet analysis.
- Learn how to capture and examine network traffic.
- Identify source and destination IP addresses.
- Investigate DNS queries and domain names.
- Understand commonly used network protocols.
- Apply Wireshark display filters during investigations.
- Develop practical network troubleshooting and security investigation skills.

## 3. Tools and Technologies

- Wireshark
- PCAP network capture files
- DNS
- TCP/IP
- Network protocols
- Display filters

## 4. Investigation Activities

### Task 1: Examine Captured Network Traffic

Open a PCAP file in Wireshark and examine the captured network communications.

### Task 2: Identify Source IP Addresses

Use packet details to identify the devices initiating network communications.

Example display filter:

`ip.src`

### Task 3: Investigate DNS Queries

Examine DNS requests to identify domain names being queried.

Example display filter:

`dns`

### Task 4: Identify DNS Query Sources

Combine DNS and source IP filtering to investigate which devices are making DNS requests.

Example display filter:

`dns && ip.src == 192.168.1.10`

Replace the example IP address with the actual address observed in your capture.

### Task 5: Examine Network Protocols

Explore protocols such as:

- DNS
- TCP
- UDP
- HTTP
- HTTPS
- ICMP

## 5. Investigation Findings

Record your actual findings from the packet capture.

| Investigation Area | Findings |
|---|---|
| Source IP addresses | To be completed |
| Destination IP addresses | To be completed |
| Domains queried | To be completed |
| DNS request sources | To be completed |
| Protocols identified | To be completed |
| Suspicious activities | To be investigated |

## 6. Screenshots and Evidence

Insert screenshots showing:

1. Wireshark interface with the PCAP file open.
2. Captured network packets.
3. DNS display filter results.
4. Source IP address investigation.
5. Domain names identified.
6. Protocol analysis.

## 7. Skills Developed

- Network traffic analysis.
- Packet inspection.
- DNS investigation.
- IP address identification.
- Network protocol analysis.
- Wireshark display filtering.
- Basic network security monitoring.

## 8. Lessons Learned

This project demonstrates how network analysts use packet analysis tools to understand network communications, investigate DNS activity, identify communicating devices, and examine network protocols.

## 9. Project Status

Completed learning activities will be documented with supporting evidence and investigation findings.

**Status: Completed.**