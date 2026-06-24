pipeline {
    agent any

    environment {
        DOCKER_IMAGE   = "rankraze-admin-panel"
        CONTAINER_NAME = "rankraze-admin-panel-container"
        APP_PORT       = "3003"

        HOST_UPLOAD_DIR      = "/home/rankraze/uploads"
        CONTAINER_UPLOAD_DIR = "/app/uploads"

        NODE_ENV     = "production"
        API_BASE_URL = "https://api.rankraze.uk"
        NEXT_PUBLIC_API_URL = "https://api.rankraze.uk"
        LOG_LEVEL    = "info"
    }

    stages {

        stage('Checkout Code') {
            steps {
                git branch: 'dev',
                    credentialsId: 'learnfella-credentials',
                    url: 'https://github.com/Rajachellan/Rankraze-Admin-Panel.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh """
                npm install --omit=dev --legacy-peer-deps
                """
            }
        }

        stage('Build Docker Image') {
            steps {
                sh """
                docker build --no-cache \
                    --build-arg NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL \
                    -t $DOCKER_IMAGE:latest .
                """
            }
        }

        stage('Stop Old Container') {
            steps {
                sh """
                docker stop $CONTAINER_NAME || true
                docker rm $CONTAINER_NAME || true
                """
            }
        }

        stage('Run New Container') {
            steps {
                sh """
                docker run -d \
                    --name $CONTAINER_NAME \
                    --restart always \
                    -p $APP_PORT:$APP_PORT \
                    -e PORT=$APP_PORT \
                    -e HOSTNAME=0.0.0.0 \
                    -v $HOST_UPLOAD_DIR:$CONTAINER_UPLOAD_DIR \
                    -e NODE_ENV=$NODE_ENV \
                    -e API_BASE_URL=$API_BASE_URL \
                    -e NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL \
                    -e LOG_LEVEL=$LOG_LEVEL \
                    $DOCKER_IMAGE:latest
                """
            }
        }

    }

    post {
        success {
            echo "✅ Admin panel deployed successfully on port ${APP_PORT}"
        }
        failure {
            echo "❌ Deployment failed"
        }
    }
}
