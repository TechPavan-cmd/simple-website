
pipeline {
    agent any

    stages {

        stage('Checkout Code') {
            steps {
                checkout scm
                echo 'Code downloaded from GitHub'
            }
        }

        stage('Validate Website') {
            steps {
                sh '''
                    test -s index.html
                    echo "Website file verified"
                '''
            }
        }

        stage('Deploy Website') {
            steps {
                sh '''
                    scp -P 2550 \
                    -i /root/.ssh/jenkins_deploy \
                    -o BatchMode=yes \
                    -o StrictHostKeyChecking=accept-new \
                    index.html \
                    deployweb@167.104.222.165:/var/www/html/simple-demo/index.html
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                sh '''
                    ssh -p 2550 \
                    -i /root/.ssh/jenkins_deploy \
                    -o BatchMode=yes \
                    deployweb@167.104.222.165 \
                    'test -s /var/www/html/simple-demo/index.html'

                    STATUS=$(curl -sS -o /dev/null -w "%{http_code}" \
                    http://167.104.222.165/simple-demo/)

                    echo "Website HTTP Status: $STATUS"
                    test "$STATUS" = "200"
                '''
            }
        }
    }

    post {
        success {
            echo 'Website deployed successfully!'
        }
        failure {
            echo 'Deployment failed. Check Console Output.'
        }
    }
}
