#!/bin/bash

# =================================
# Deploy UAB THE HACK 2025 Vue Project
# to Google Cloud Run
# =================================

# Configuración
PROJECT_ID="memenginy-442315"
REGION="europe-west1"
SERVICE="uab-hack-2025"
IMAGE="gcr.io/$PROJECT_ID/$SERVICE"

# Colores para mensajes
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${GREEN}🏴‍☠️ Desplegando UAB THE HACK 2025 - Pirates Edition...${NC}"
echo "============================================="
echo "Proyecto: $PROJECT_ID"
echo "Región: $REGION"
echo "Servicio: $SERVICE"
echo "Dominio: uabthehack.cat"
echo "============================================="

# Verificar que gcloud está instalado
if ! command -v gcloud &> /dev/null; then
    echo -e "${RED}❌ Error: gcloud no está instalado${NC}"
    echo "Instala desde: https://cloud.google.com/sdk/docs/install"
    exit 1
fi

# Verificar que docker está instalado
if ! command -v docker &> /dev/null; then
    echo -e "${RED}❌ Error: Docker no está instalado${NC}"
    echo "Instala desde: https://docs.docker.com/get-docker/"
    exit 1
fi

# Verificar que estamos en el directorio correcto
if [ ! -f "package.json" ] || [ ! -d "src" ]; then
    echo -e "${RED}❌ Error: No estás en el directorio del proyecto Vue${NC}"
    echo "Ejecuta este script desde: /home/Usuario/uab-the-hack-website/uab-vue-project/"
    exit 1
fi

# Paso 1: Configurar proyecto
echo -e "${GREEN}1. Configurando proyecto Google Cloud...${NC}"
gcloud config set project $PROJECT_ID

# Paso 2: Autenticar Docker
echo -e "${GREEN}2. Autenticando Docker con Google Container Registry...${NC}"
gcloud auth configure-docker

# Paso 3: Verificar Node.js version
echo -e "${GREEN}3. Verificando versión de Node.js...${NC}"
NODE_VERSION=$(node --version)
echo "Versión actual: $NODE_VERSION"

# Paso 4: Construir imagen Docker con buildkit para mejor performance
echo -e "${GREEN}4. Construyendo imagen Docker con BuildKit...${NC}"
DOCKER_BUILDKIT=1 docker build \
  --platform linux/amd64 \
  --tag $IMAGE \
  --tag $IMAGE:latest \
  --tag $IMAGE:$(date +%Y%m%d-%H%M%S) \
  --progress plain \
  .

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Error al construir la imagen Docker${NC}"
    exit 1
fi

# Paso 5: Subir imagen a Container Registry
echo -e "${GREEN}5. Subiendo imagen a Google Container Registry...${NC}"
docker push $IMAGE

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Error al subir la imagen${NC}"
    exit 1
fi

# Paso 6: Desplegar a Cloud Run con configuraciones optimizadas 2025
echo -e "${GREEN}6. Desplegando a Cloud Run con mejores prácticas...${NC}"
gcloud run deploy $SERVICE \
  --image $IMAGE:latest \
  --region $REGION \
  --platform managed \
  --allow-unauthenticated \
  --port 8080 \
  --memory 512Mi \
  --cpu 1 \
  --max-instances 100 \
  --min-instances 0 \
  --concurrency 1000 \
  --cpu-throttling \
  --session-affinity \
  --execution-environment gen2 \
  --service-account claude-agents-test@memenginy-442315.iam.gserviceaccount.com

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Error al desplegar a Cloud Run${NC}"
    exit 1
fi

# Obtener URL del servicio
SERVICE_URL=$(gcloud run services describe $SERVICE --region $REGION --format 'value(status.url)')

echo ""
echo -e "${GREEN}✅ ¡Despliegue completado con éxito!${NC}"
echo "============================================="
echo -e "URL del servicio Cloud Run: ${GREEN}$SERVICE_URL${NC}"
echo -e "Dominio personalizado: ${GREEN}https://uabthehack.cat${NC}"
echo ""
echo -e "${YELLOW}📝 Notas importantes:${NC}"
echo "- El dominio uabthehack.cat ya está configurado con CNAME"
echo "- Los cambios pueden tardar 5-10 minutos en propagarse"
echo "- La web anterior (coming soon) ha sido reemplazada"
echo ""
echo -e "${YELLOW}🔍 Comandos útiles:${NC}"
echo "Ver logs en tiempo real:"
echo "  gcloud run logs tail --service $SERVICE --region $REGION"
echo ""
echo "Ver información del servicio:"
echo "  gcloud run services describe $SERVICE --region $REGION"
echo ""
echo "Actualizar el servicio (después de cambios):"
echo "  ./deploy-to-cloud-run.sh"
echo "============================================="