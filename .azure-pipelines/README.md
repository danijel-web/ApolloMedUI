# ApolloMed UI Frontend CI/CD Pipelines

This folder contains the Azure DevOps YAML pipelines for building and deploying the ApolloMed UI frontend applications (`web-app` and `admin-portal`).

## Branching Strategy & Pipelines

Two pipelines manage the deployment flow based on the source branch:

1.  **`azure-pipelines-ui-main.yml`**
    *   **Trigger:** Commits/merges to the `main` branch.
    *   **Purpose:** Builds both `web-app` and `admin-portal` using their **UAT** configurations and deploys them to the **UAT** environment.
    *   **Stages:**
        *   `Build`: Installs Node.js/dependencies, runs tests (if configured), builds both apps with `--configuration uat`, archives artifacts.
        *   `Deploy_UAT`: Deploys the UAT build artifacts to the UAT App Services. No approvals required by default.

2.  **`azure-pipelines-ui-release.yml`**
    *   **Trigger:** Commits/merges to branches matching `release/*` (e.g., `release/v1.0.0`).
    *   **Purpose:** Builds both `web-app` and `admin-portal` using their **Staging** and **Production** configurations, deploys the Staging builds to **Staging**, and then (after Staging succeeds and with approvals) deploys the Production builds to **Production**.
    *   **Stages:**
        *   `Build`: Installs Node.js/dependencies, runs tests (if configured), builds both apps with `--configuration staging` AND `--configuration production`, archives artifacts separately for each environment.
        *   `Deploy_Staging`: Deploys the Staging build artifacts to Staging App Services. May require approvals configured on the corresponding Azure DevOps Environment.
        *   `Deploy_Production`: Deploys the Production build artifacts to Production App Services. Requires approvals configured on the corresponding Azure DevOps Environment. Depends on successful Staging deployment.

## Configuration & Secrets Management

*   **Environment Files:** The build process relies on the correct environment files (`environment.uat.ts`, `environment.staging.ts`, `environment.production.ts`) being present and configured within each application (`apps/web-app/src/environments/` and `apps/admin-portal/src/environments/`). The `angular.json` file maps the build configurations (`uat`, `staging`, `production`) to these files.
*   **Variable Groups:** Each deployment stage (UAT, Staging, Production) relies on an Azure DevOps Variable Group (e.g., `ApolloMed-UAT-Variables`, `ApolloMed-Staging-Variables`, `ApolloMed-Production-Variables`). These groups should contain environment-specific variables like:
    *   `AzureServiceConnection`: Name of the Azure Resource Manager service connection.
    *   `WebAppServiceName`: Name of the Web App App Service for that environment.
    *   `AdminPortalServiceName`: Name of the Admin Portal App Service for that environment.
    *   *(Add other environment-specific variables as needed)*
*   **Secrets:** Frontend applications typically do not require direct access to Key Vault during the pipeline. Configuration like API URLs and authentication settings are baked into the application during the build using the environment files.

## Approvals

*   Deployments to **Staging** and **Production** typically require approvals. These are configured within the corresponding **Environments** in Azure DevOps Project Settings. Ensure the correct users/groups are set up as approvers.