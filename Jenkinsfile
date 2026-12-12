pipeline {
    agent any

    environment {
        IMAGE_NAME = 'pradeepkumar954/elevate-jenkins-cicd-app:latest'
        PROJECT_DIR = 'C:/Users/Admin/Downloads/Task 2 -Elevate-Jenkins-CICD'
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Starting Jenkins CI/CD Pipeline'
            }
        }

        stage('Build Docker Image') {
            steps {
                dir("${env.PROJECT_DIR}") {
                    bat "docker build -t ${env.IMAGE_NAME} ."
                }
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
    }

    post {
        always {
            bat 'docker logout'
        }
        success {
            echo 'Pipeline completed successfully!'
        }
        failure {
            echo 'Pipeline failed. Check the console output.'
        }
    }
}
