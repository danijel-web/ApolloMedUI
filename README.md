# ApolloMed Frontend

A healthcare management system frontend built with Angular 19, providing user interfaces for dashboard, appointment scheduling, medical record, patient management and practitioner management.

## Overview

ApolloMed frontend application consist of two modules:

- **Admin Portal**
- **Web App**:

## Prerequisites

- [Angular 19]
- [Visual Studio Code]
- [Git]

## Project Structure


apollo-med-frontend/
│── apps/
│   ├── web-app/              # Angular Web Application
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── components/    # UI Components
│   │   │   │   ├── pages/         # Page Components
│   │   │   │   ├── services/      # API & Business Logic 
│   │   │   │   ├── store/         # State Management (NgRx, 
│   │   │   │   ├── guards/        # Route Guards
│   │   │   │   ├── interceptors/  # HTTP Interceptors
│   │   │   ├── assets/        # Static Assets (Images, Fonts)
│   │   │   ├── environments/   # Environment Configurations
│   │   ├── angular.json        # Angular Project Config
│   │   ├── package.json        # Dependencies
│   │   ├── tsconfig.json       # TypeScript Configuration
│   │   ├── README.md           # Web App Documentation
│   ├── admin-portal/           # Angular Admin Portal
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── components/    # UI Components
│   │   │   │   ├── pages/         # Page Components
│   │   │   │   ├── services/      # API & Business Logic
│   │   │   │   ├── store/         # State Management (NgRx, 
│   │   │   │   ├── guards/        # Route Guards
│   │   │   │   ├── interceptors/  # HTTP Interceptors
│   │   │   ├── assets/        # Static Assets (Images, Fonts)
│   │   │   ├── environments/   # Environment Configurations
│   │   ├── angular.json        # Angular Project Config
│   │   ├── package.json        # Dependencies
│   │   ├── tsconfig.json       # TypeScript Configuration
│   │   ├── README.md           # Admin Portal Documentation
│── libs/                        # Shared Angular Modules (UI, Services)
│── package.json                 # Global Dependencies
│── angular.json                 # Angular Workspace Configuration
│── README.md                     # Frontend Documentation



## How to Run
### 1️⃣ Open the Solution in Visual Studio Code

1. **Right-click** on the project and open in **Integrated Terminal**.
2. **Run** the following command **ng serve**