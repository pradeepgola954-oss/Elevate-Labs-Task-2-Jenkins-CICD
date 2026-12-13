<img width="1917" height="1007" alt="Screenshot 2026-12-13 120729" src="https://github.com/user-attachments/assets/8d98a3b2-2bff-4cb8-b6d2-517a35b61081" />


# Jenkins CI/CD Pipeline Using Docker and GitHub

## Task 2 : Overview

This Task 2 demonstrates an automated CI/CD pipeline using Jenkins, GitHub, Docker, and Docker Hub.

A Node.js web application is integrated with Jenkins to automate the Docker image build and push process whenever code changes are pushed to GitHub.

## Technologies Used

- Git & GitHub
- Jenkins
- Docker
- Docker Hub
- Node.js
- JavaScript
- Windows PowerShell

## Task Architecture

Developer → GitHub → Jenkins → Docker Build → Docker Hub → Docker Container → Web Application

## Task Workflow

1. Developed a Node.js web application.
2. Created a GitHub repository to store the source code.
3. Configured Jenkins to execute the CI/CD pipeline.
4. Used a Jenkinsfile to define pipeline stages.
5. Jenkins builds a Docker image using the Dockerfile.
6. Jenkins authenticates with Docker Hub using stored credentials.
7. The Docker image is pushed to Docker Hub.
8. The updated image can be pulled and deployed as a Docker container.
9. The application is accessible through the browser.

## Task  Structure

```text
Elevate-Labs-Task-2-Jenkins-CICD/
│
├── app.js
├── package.json
├── Dockerfile
├── Jenkinsfile
└── README.md
```

## Docker Configuration

The application uses Node.js 20 as its base image and runs on port 3001.

## Docker Hub Repository

**Image Name:**

`pradeepkumar954/elevate-jenkins-cicd-app:latest`

## Run the Application

Pull the Docker image:

```bash
docker pull pradeepkumar954/elevate-jenkins-cicd-app:latest
```

Run the container:

```bash
docker run -d --name elevate-app -p 3001:3001 pradeepkumar954/elevate-jenkins-cicd-app:latest
```

Open the application:

`http://localhost:3001`

## Application Features

- Node.js web application
- Docker containerization
- Jenkins CI/CD automation
- Automated Docker image build
- Docker Hub image publishing
- Application updates through the CI/CD workflow

## Learning Outcomes

- Understanding Jenkins CI/CD pipelines
- Integrating GitHub with Jenkins
- Creating Docker images using Dockerfile
- Managing Docker containers
- Pushing images to Docker Hub
- Understanding automated software delivery

## Author

**Pradeep Kumar**

GitHub: [https://github.com/pradeepgola954-oss](https://github.com/pradeepgola954-oss)

Project: Elevate Labs DevOps Internship – Task 2

