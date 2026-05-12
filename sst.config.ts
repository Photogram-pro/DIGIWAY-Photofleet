/// <reference path="./.sst/platform/config.d.ts" />

export default $config({
  app(input) {
    return {
      name: "photofleet",
      removal: input?.stage === "production" ? "retain" : "remove",
      protect: ["production"].includes(input?.stage),
      home: "aws",
      providers: {
        aws: {
          region: "eu-north-1"
        }
      }
    };
  },
  async run() {
    const { api } = await import("./infra/api");
    const { videoStreamBucket } = await import("./infra/video-stream-bucket");
    const { mqttServer } = await import("./infra/mqtt-server");

    const mqttServerUrl = mqttServer.publicDns.apply((publicDns) => `http://${publicDns}:18083`);

    return {
      api: api.url,
      videoStreamBucket: videoStreamBucket.domain,
      mqttServer: mqttServerUrl,
    };
  },
});
