export const api = new sst.aws.ApiGatewayV2("Api", {
  domain:
    $app.stage === "production"
      ? {
          name: `${$app.name}-api.domain.com`,
          dns: sst.aws.dns({ zone: "", override: true }),
        }
      : {
          name: `${$app.stage.toLowerCase()}.${$app.name}-api.dev.domain.com`,
          dns: sst.aws.dns({ zone: "", override: true }),
        },
});

api.route("ANY /{proxy+}", {
  handler: "packages/backend/src/express/app.handler",
  runtime: "nodejs20.x",
  architecture: "arm64",
  environment: {
    POSTGRES_DB_URL: process.env.POSTGRES_DB_URL ?? "",
  },
});
