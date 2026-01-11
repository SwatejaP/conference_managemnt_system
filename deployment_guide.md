# 🏁 Final Comprehensive Deployment Guide

This guide provides the exact steps and commands for all activities performed during the Lab Evaluations, including the integrated **Monitoring Stack (Prometheus & Grafana)**.

---

## 🏗️ Activity 1: Local Docker Deployment (Monolith)
**Goal**: Run the entire application and monitoring stack in a single Docker Compose stack.
**Location**: `docker-files/`

```bash
# 1. Navigate to the folder
cd docker-files

# 2. Build and start containers
docker-compose up --build -d

docker-compose down
docker-compose up -d

# 3. Access Application
# Frontend: http://localhost:5173
# Backend API: http://localhost:5000

# 4. Access Monitoring
# Grafana: http://localhost:3000 (Login: admin/admin)
# Prometheus: http://localhost:9090
```

---

## ☸️ Activity 2: Kubernetes Deployment (Monolith)
**Goal**: Deploy Backend, Frontend, MongoDB, and Monitoring Stack on Minikube.
**Location**: `k8s-files/`

```bash
# 1. Start Minikube & Set Docker Environment
minikube start
minikube docker-env --shell powershell | Invoke-Expression  # For PowerShell

# 2. Build Images inside Minikube
docker build -t conference-backend:latest -f ./docker-files/backend.Dockerfile ./backend
docker build -t conference-frontend:latest -f ./docker-files/frontend.Dockerfile ./frontend

# 3. Apply Kubernetes Manifests
kubectl apply -f k8s-files/

# 4. Access App & Monitoring
minikube service frontend-service
minikube service grafana      # Opens Grafana
minikube service prometheus   # Opens Prometheus
```

---

## 📦 Activity 3: Microservices Deployment (Docker)
**Goal**: Run 5 decoupled microservices with an Nginx API Gateway and separate Monitoring containers.
**Location**: `microservices/micro-docker/`

```bash
# 1. Navigate to the folder
cd microservices/micro-docker

# 2. Start Microservices Stack
docker-compose up --build -d
docker stop micros-rooms
docker stop micros-auth
docker stop micros-bookings
docker stop micros-frontend
docker stop micros-gateway
docker stop micros-nginx-exporter
docker stop micros-prometheus
docker stop micros-grafana
# 3. Access (via Gateway Port 80)
# All traffic goes through http://localhost

# 4. Access Monitoring
# Grafana: http://localhost:3000
# Prometheus: http://localhost:9090
```

---

## 🌩️ Activity 3.5: Microservices on Kubernetes
**Goal**: High-availability deployment with 5 Services, LoadBalancers, and Monitoring.
**Location**: `microservices/` (Manifests)

```bash
# 1. Apply all microservice manifests
kubectl apply -f microservices/

# 2. Access the logic via Gateway or individual services
minikube service gateway-service

# 3. Access Monitoring
minikube service grafana
minikube service prometheus
```

---

## 🤖 Activity 4: Ansible Automated Deployment (VM)
**Goal**: Zero-touch deployment to a remote VM including Monitoring Stack.
**Location**: `ansible/`

```bash
# 1. Navigate to Ansible folder in WSL
cd ansible

# 2. Ensure Inventory is correct (IP: 192.168.200.136)
# nano inventory
ssh cc@192.168.200.136 "docker rm -f micros-auth micros-rooms micros-bookings micros-frontend micros-gateway micros-nginx-exporter micros-prometheus micros-grafana"
# 3. Run the Microservices Deployment Playbook
ansible-playbook -i inventory deploy_microservices.yml

# 4. Access Application on VM
# App: http://192.168.200.136
# Grafana: http://192.168.200.136:3000
# Prometheus: http://192.168.200.136:9090


```

---

## 🛠️ Troubleshooting Checklist
- **MongoDB**: Ensure `DATABASE_URL` in `.env` is set to MongoDB Atlas.
- **Port 80**: If Ansible fails at the start, port 80 might be blocked by Apache/Nginx on the VM. The playbook handles this automatically now.
- **Relative Paths**: Frontend is now IP-agnostic (uses `/api/...`). No hardcoded localhost URLs remaining!
- **Monitoring**: Ensure ports 3000 (Grafana) and 9090 (Prometheus) are allowed through the VM firewall.

netstat -ano | findstr :3000
taskkill /PID 12345 /F

Step 2: Go to Import option

On the left menu, click + (Create)

Click Import

🔹 Step 3: Enter Dashboard ID

In Import via grafana.com, enter:

11950


Click Load

🔹 Step 4: Select Data Source

Grafana will ask for a data source.

Choose:

Prometheus


Click Import
