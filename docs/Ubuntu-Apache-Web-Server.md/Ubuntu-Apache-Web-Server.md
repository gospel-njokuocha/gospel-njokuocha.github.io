# Ubuntu Apache Web Server Deployment

## 1. Project Overview

This project documents my practical experience setting up and managing an Apache web server on Ubuntu Linux.

The project involves building a basic restaurant website using HTML and CSS and deploying it through Apache.

It demonstrates foundational knowledge of Linux administration, web server configuration, and website deployment.

## 2. Project Objectives

- Understand the fundamentals of web servers.
- Install Apache on Ubuntu.
- Start and manage the Apache service.
- Create a basic website using HTML and CSS.
- Deploy website files through the Apache web root.
- Test website accessibility using a browser.
- Understand basic web server administration.

## 3. Tools and Technologies

- Ubuntu Linux
- Apache HTTP Server
- HTML5
- CSS3
- Linux Terminal
- Web Browser

## 4. Practical Activities

### Task 1: Update Ubuntu Packages

Update the package lists before installing Apache.

Command:

`sudo apt update`

### Task 2: Install Apache

Install the Apache web server.

Command:

`sudo apt install apache2`

### Task 3: Check Apache Service Status

Verify that Apache is running.

Command:

`sudo systemctl status apache2`

### Task 4: Start Apache

Start the Apache service if it is not already running.

Command:

`sudo systemctl start apache2`

### Task 5: Create Website Files

Create the restaurant website using HTML and CSS.

The website includes:

- Homepage.
- Restaurant introduction.
- Menu section.
- Contact information.
- Basic styling and layout.

### Task 6: Deploy Website Files

The default Apache document root on Ubuntu is:

`/var/www/html/`

Place the website files in this directory.

Example:

`sudo cp index.html /var/www/html/`

Copy the CSS file and other required website assets into their appropriate locations as well.

### Task 7: Test the Website

Open a browser and visit:

`http://localhost`

Verify that the website loads correctly.

## 5. Deployment Findings

Record the actual results of your practical work.

| Investigation Area | Findings |
|---|---|
| Apache installation | To be completed |
| Apache service status | To be completed |
| Website deployment | To be completed |
| Browser accessibility | To be completed |
| Website functionality | To be completed |

## 6. Screenshots and Evidence

Insert screenshots showing:

1. Ubuntu terminal.
2. Apache installation.
3. Apache service status.
4. HTML website source code.
5. CSS styling.
6. Website files in the Apache document root.
7. Restaurant website displayed in a browser.

## 7. Skills Developed

- Ubuntu administration.
- Apache web server installation.
- Linux service management.
- HTML and CSS fundamentals.
- Website deployment.
- Basic web server troubleshooting.
- Linux filesystem management.

## 8. Lessons Learned

This project provides practical experience deploying a website on a Linux-based web server.

It demonstrates how Apache serves website content and how Linux commands can be used to manage services, organise website files, and troubleshoot deployment issues.

## 9. Project Status

**Status: In Progress.**

Additional screenshots, deployment evidence, and verified findings will be added as the project develops.