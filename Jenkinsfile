
pipeline {
    agent any

    triggers {
        pollSCM('H/2 * * * *')
    }

    environment {
        IMAGE_NAME = 'pradeepkumar954/elevate-jenkins-cicd-app:latest'
        CONTAINER_NAME = 'elevate-app'
    }

    stages {

        stage('Checkout from GitHub') {
            steps {
                echo 'Checking out latest GitHub code'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm install'
            }
        }

        stage('Test Application') {
            steps {
                bat 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                bat 'docker build -t %IMAGE_NAME% .'
            }
        }

        stage('Docker Hub Login and Push') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub-new',
                        usernameVariable: 'DOCKER_USER',
                        passwordVariable: 'DOCKER_PASS'
                    )
                ]) {
                    bat '''
                        @echo off
                        docker logout
                        echo %DOCKER_PASS%| docker login -u "%DOCKER_USER%" --password-stdin
                        if errorlevel 1 exit /b 1

                        docker push %IMAGE_NAME%
                        if errorlevel 1 exit /b 1
                    '''
                }
            }
        }

        stage('Deploy Application') {
            steps {
                bat '''
                    @echo off
                    docker rm -f %CONTAINER_NAME% 2>NUL
                    docker run -d --name %CONTAINER_NAME% -p 3001:3001 %IMAGE_NAME%
                    if errorlevel 1 exit /b 1
                    docker ps
                '''
            }
        }
    }

    post {
        always {
            bat 'docker logout'
        }

        success {
            echo 'CI/CD Pipeline completed successfully!'
        }

        failure {
            echo 'Pipeline failed. Check Console Output.'
        }
    }
}
