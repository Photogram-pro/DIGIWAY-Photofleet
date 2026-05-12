# DIGIWAY - Photofleet - A Drone Fleet Management Software

A platform that tracks drones and stores the replay of the mission.
How it works:

1. Create a mission
2. Pilots join the mission via their controller
3. Live video and stream starts and platform stores the data
4. Live streams stop once pilots leave or mission was stopped
5. Mission replay can be viewed once the mission was stopped

## Table of Contents
- [Setup](#setup)
- [Frontend](#frontend)
- [API](#api)
- [Database](#database)
- [Environment Variables](#environment-variables)

---

## Setup
### 1. Clone the Repository
```bash
git clone https://github.com/Photogram-pro/DIGIWAY-Photofleet.git
```
### 2. Setup .env
Add a .env in /packages/frontend containing the frontend envars.

Add a .env in /packages/backend containing the backend envars. Needed for the db connection.

Add a .env in the root folder. Needed to pass envars to lambdas e.g. /infra/api.ts.

### 3. Setup DB
Install Postgres 16 with pgAdmin.
Set the default username and password to "postgres".
Open pgAdmin and create a database called photofleet.

Now push the db schema:

### 3. Run npm install and start the project
```bash
npm i
npm run frontend  (starts frontend)
npm run dev       (starts backend)
```

## Frontend

The frontend is a React application bootstrapped with Vite.

Technologies used:
- React
- Vite
- shadcn/ui
- React Query
- TailwindCSS

## API
The backend consists of serverless Lambda functions deployed in the AWS region `eu-north-1`.
These functions are created and managed using SST (Serverless Stack).

## Database 
The database schema is simple and consists of only four core tables:

### 1. Missions
Represents individual missions.  
Each mission can have one or multiple drones assigned to it.

### 2. Drones
Represents a drone.  
A drone belongs to exactly one mission and is linked to its telemetry and streams.

### 3. Telemetry
Stores time-series data such as:

- Latitude, longitude, altitude  
- Battery level  
- Speed  
- Heading  
- Sensor snapshots  

A single drone produces multiple telemetry entries over time.

### 4. Streams
Contains links to s3 buckets where the video streams of the drones were saved.

## License
This project is licensed under the [MIT License](LICENSE).