# 🚀 Instrucciones de Despliegue - UAB THE HACK 2025

## 📋 Requisitos Previos

1. **Google Cloud SDK (gcloud)** instalado
   ```bash
   # Verificar instalación
   gcloud --version
   ```

2. **Docker** instalado y funcionando
   ```bash
   # Verificar instalación
   docker --version
   ```

3. **Credenciales de Google Cloud**
   - El archivo `memenginy-442315-853005a58a76.json` debe estar disponible
   - O estar autenticado con: `gcloud auth login`

4. **Node.js 20+** instalado
   ```bash
   node --version  # Debe ser v20 o superior
   ```

## 🏗️ Estructura del Despliegue

El proyecto Vue se despliega usando:
- **Docker multi-stage build**: Construcción optimizada
- **Nginx**: Servidor web para servir archivos estáticos
- **Google Cloud Run**: Plataforma de hosting serverless
- **Dominio**: uabthehack.cat (ya configurado con CNAME)

## 📦 Archivos de Despliegue

```
uab-vue-project/
├── Dockerfile              # Configuración Docker (multi-stage)
├── nginx.conf             # Configuración Nginx optimizada
├── .dockerignore          # Archivos a excluir del build
└── deploy-to-cloud-run.sh # Script de despliegue automático
```

## 🎯 Despliegue Paso a Paso

### Opción 1: Despliegue Automático (Recomendado)

```bash
# 1. Navegar al directorio del proyecto Vue
cd /home/Usuario/uab-the-hack-website/uab-vue-project/

# 2. Ejecutar el script de despliegue
./deploy-to-cloud-run.sh
```

El script automáticamente:
- ✅ Verifica requisitos
- ✅ Construye la aplicación Vue
- ✅ Crea la imagen Docker
- ✅ Sube la imagen a Google Container Registry
- ✅ Despliega a Cloud Run
- ✅ Muestra la URL del servicio

### Opción 2: Despliegue Manual

```bash
# 1. Configurar proyecto
gcloud config set project memenginy-442315

# 2. Autenticar Docker
gcloud auth configure-docker

# 3. Construir la aplicación Vue
npm run build

# 4. Construir imagen Docker
docker build -t gcr.io/memenginy-442315/uab-hack-2025 .

# 5. Subir imagen
docker push gcr.io/memenginy-442315/uab-hack-2025

# 6. Desplegar a Cloud Run
gcloud run deploy uab-hack-2025 \
  --image gcr.io/memenginy-442315/uab-hack-2025 \
  --region europe-west1 \
  --platform managed \
  --allow-unauthenticated \
  --port 8080
```

## 🌐 Configuración del Dominio

El dominio **uabthehack.cat** ya está configurado:
- CNAME apuntando al servicio Cloud Run
- HTTPS automático con certificado SSL gestionado

No se requiere configuración adicional del dominio.

## 🔍 Verificación Post-Despliegue

1. **Verificar el servicio en Cloud Run**:
   ```bash
   gcloud run services describe uab-hack-2025 --region europe-west1
   ```

2. **Ver logs en tiempo real**:
   ```bash
   gcloud run logs tail --service uab-hack-2025 --region europe-west1
   ```

3. **Probar la web**:
   - Cloud Run URL: https://uab-hack-2025-[hash]-ew.a.run.app
   - Dominio principal: https://uabthehack.cat

## 📊 Monitorización

### Ver métricas del servicio
```bash
gcloud run services list --region europe-west1
```

### Ver revisiones desplegadas
```bash
gcloud run revisions list --service uab-hack-2025 --region europe-west1
```

## 🔄 Actualizar la Aplicación

Cuando hagas cambios en el código:

1. **Hacer los cambios necesarios**
2. **Reconstruir la aplicación**:
   ```bash
   npm run build
   ```
3. **Ejecutar el script de despliegue**:
   ```bash
   ./deploy-to-cloud-run.sh
   ```

El despliegue es automático y sin tiempo de inactividad (zero-downtime).

## ⚠️ Troubleshooting

### Error: "Permission denied"
```bash
# Autenticarse con Google Cloud
gcloud auth login
gcloud auth application-default login
```

### Error: "Docker daemon not running"
```bash
# Iniciar Docker
sudo systemctl start docker  # Linux
# o abrir Docker Desktop en macOS/Windows
```

### Error: "Node version mismatch"
```bash
# Usar Node 20
nvm use 20
# o
source ~/.nvm/nvm.sh && nvm use 20
```

### Error al construir Vue
```bash
# Limpiar caché y reinstalar
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 📈 Optimizaciones Implementadas

1. **Docker Multi-Stage Build**: Imagen final mínima (~20MB)
2. **Nginx optimizado**: Compresión gzip, caché de assets
3. **Vue Router Support**: Todas las rutas funcionan correctamente
4. **Security Headers**: X-Frame-Options, X-Content-Type-Options, etc.
5. **Auto-scaling**: 1-20 instancias según demanda

## 🎉 Resultado Final

Una vez desplegado, la web estará disponible en:
- **https://uabthehack.cat** - Dominio principal
- Todas las rutas funcionan: `/history`, `/gallery`, `/register/*`, etc.
- HTTPS automático con certificado SSL
- Auto-scaling según tráfico
- Logs y métricas en Google Cloud Console

## 📞 Soporte

Si encuentras problemas durante el despliegue:
1. Revisa los logs: `gcloud run logs read --service uab-hack-2025`
2. Verifica el estado: `gcloud run services describe uab-hack-2025`
3. Consulta la documentación de Cloud Run: https://cloud.google.com/run/docs

---

**Última actualización:** Octubre 2025
**Proyecto:** UAB THE HACK 2025 - Pirates Edition 🏴‍☠️