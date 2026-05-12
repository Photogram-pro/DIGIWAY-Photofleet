export const videoStreamBucket = new sst.aws.Bucket("videoStreamBucket", {
  access: "public",
});
