# CI/CD (Azure Pipelines)

Pipelines live in `.azure-pipelines` and target different branches/environments.

## Main → UAT
- File: `.azure-pipelines/azure-pipelines-ui-main.yml`
- Trigger: `main`
- Node: `18.x`
- Steps:
  - Install Angular CLI and dependencies
  - `ng build` both apps with `--configuration=uat`
  - Archive `dist/<app>/browser` into ZIPs
  - Publish artifacts `frontend-drop-uat`
  - Deploy to Azure Web Apps via `AzureRmWebAppDeployment@4`

## Release/* → Staging → Production
- File: `.azure-pipelines/azure-pipelines-ui-release.yml`
- Trigger: `release/*`
- Builds both Staging and Production artifacts and publishes `frontend-drop-release`
- Two deployment stages deploy Staging, then Production

## Variables/Secrets
- Variable groups used per environment (e.g., `ApolloMed-UAT-Variables`)
- Service connections for Azure (`ARM-UAT-Connection` or `$(AzureServiceConnection)`) required

## Outputs and Hosting
- Artifacts are the static browser build outputs
- Deployed to Azure Web Apps (Linux) and served as static frontends

