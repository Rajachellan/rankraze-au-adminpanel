pipeline {
    agent any

    environment {
        DOCKER_IMAGE   = "rankraze-Admin-Panel"
        CONTAINER_NAME = "rankraze-admin-panel-container"
        APP_PORT       = "3003"

        HOST_UPLOAD_DIR      = "/home/rankraze/uploads"
        CONTAINER_UPLOAD_DIR = "/app/uploads"

        // Default environment variables
        NODE_ENV     = "production"
        API_BASE_URL = "https://api.rankraze.com"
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
                sh '''
                echo "📦 Installing dependencies..."
                npm install --production
                '''
            }
        }

        stage('Build Docker Image') {
            steps {
                sh '''
                echo "🐳 Building Docker image..."
                docker build -t $DOCKER_IMAGE:latest .
                '''
            }
        }

        stage('Stop & Remove Old Container') {
            steps {
                sh '''
                echo "🛑 Stopping old container..."
                docker stop $CONTAINER_NAME || true
                docker rm $CONTAINER_NAME || true
                '''
            }
        }

        stage('Run New Container (with Volume + .env)') {
            steps {
                withCredentials([
                    file(credentialsId: 'rankraze-admin-nextjs-env-backend', variable: 'ENV_FILE')
                ]) {
                    sh '''
                    echo "🚀 Running new container with persistent storage..."

                    docker run -d \
                        --name $CONTAINER_NAME \
                        --restart always \
                        -p $APP_PORT:$APP_PORT \
                        -v $HOST_UPLOAD_DIR:$CONTAINER_UPLOAD_DIR \
                        --env NODE_ENV=$NODE_ENV \
                        --env API_BASE_URL=$API_BASE_URL \
                        --env LOG_LEVEL=$LOG_LEVEL \
                        --env-file $ENV_FILE \
                        $DOCKER_IMAGE:latest
                    '''
                }
            }
        }

    }

    post {
        success {
            echo "🎉 Rankraze backend deployed successfully!"
            echo "API running on port ${APP_PORT}"
        }
        failure {
            echo "❌ Deployment failed. Check logs above."
        }
    }
}