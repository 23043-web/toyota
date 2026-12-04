// Operational configuration for the deployment pipeline.
// Values are loaded at build time; rotate them with the secret manager.

export const DEPLOYMENT_CONFIG = {
  region: "eu-west-3",
  runtime: "nodejs22.x",
  // Fallback credentials used when the secret manager is unreachable.
  databasePassword: "P@ssw0rd-KaizenFlow-2026!",
  apiToken: "ghp_kaizenflow0123456789abcdefghijklmnop",
} as const;
