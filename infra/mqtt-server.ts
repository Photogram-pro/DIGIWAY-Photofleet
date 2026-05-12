const sg = new aws.ec2.SecurityGroup("mqtt-sg", {
  description: "Allow SSH and MQTT",
  ingress: [
    { protocol: "tcp", fromPort: 1883, toPort: 1883, cidrBlocks: ["0.0.0.0/0"] }, // MQTT
    { protocol: "tcp", fromPort: 18083, toPort: 18083, cidrBlocks: ["0.0.0.0/0"] }, // EMQX Dashboard
  ],
  egress: [{ protocol: "-1", fromPort: 0, toPort: 0, cidrBlocks: ["0.0.0.0/0"] }],
});

const userData = `#!/bin/bash
sudo yum update -y
sudo yum install -y docker
sudo systemctl enable docker
sudo systemctl start docker
sudo usermod -aG docker ec2-user
sudo docker run -d --restart unless-stopped -p 1883:1883 -p 18083:18083 emqx/emqx:5.8.7
`;

const ami = aws.ec2.getAmiOutput({
  filters: [
    { name: "name", values: ["amzn2-ami-*"] },
    { name: "virtualization-type", values: ["hvm"] },
    { name: "architecture", values: ["arm64"] },
  ],
  owners: ["amazon"],
  mostRecent: true,
});

export const mqttServer = new aws.ec2.Instance("mqtt-instance", {
  instanceType: "t4g.micro",
  ami: ami.id,
  vpcSecurityGroupIds: [sg.id],
  userData: userData,
  tags: { Name: "Photofleet MQTT Server" },
});
