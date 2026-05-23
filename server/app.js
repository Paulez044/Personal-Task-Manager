require("dotenv").config(); // Step 22: After installing dotenv, you import and configure it then create a .env file.

const express = require("express");
// (step 1)  Import express framework
const dns = require("dns");
const mongoose = require("mongoose");
// (step 9)import mongoose after installation

const cors = require("cors"); // Step 20: install and import cors

const app = express();
dns.setServers(["8.8.8.8", "8.8.4.4"]);
// (step 2)  spining up/ running express server
const port = 3015;

app.use(cors()); // Step 21: Activate cors

const taskRouter = require("./routes/taskRouter"); //STEP 16: import taskRouter from routes folder

app.use(express.json()); //STEP 17: Middleware acts as a middleman that converts all our requests to json
// (step 3) Define the port number for the server
// (Step 4) go to your package.json and create an object under script

app.use("/api/task", taskRouter); // (STEP 18):   Middleware to mount taskRouter at api/task, all task-related routes starts that converts all our request to jsom

//http/:/3015/api/task/create

// (step 6)connect to MongoDB

// MongoDB enweluzorpaul123_db_user, 8jaUVpWAkSj1i2uB
// Connection string: mongodb+srv://enweluzorpaul123_db_user:8jaUVpWAkSj1i2uB@cluster0.akc9ql2.mongodb.net/?appName=Cluster0
// (step 7)install mongoose to connect our mongoDB to our server
// (Step 8) listen to both the server and the database in a function called "start"
const start = async () => {
  // (step 10)listen to mongoDB connection
  await mongoose.connect(process.env.MONGO_URL);
  console.log("Database Connected Successfully");
  // (step 5)   Listen to the server after writing npm run dev in the terminal

  app.listen(port, () => {
    console.log(`Server is running on PORT:${port}`);
  });
};

start();

// (step 11):create the model folder inside the server folder
// MODELS ARE USED TO DEFINE THE SHAPE OF YOUR OBJECT OR DATA OBJECT THAT WILL ENTER THE DATABASE
// CORS: CROSS-ORIGIN RESOURCES SHARES: The security guard at the house
// Your client is in one house and their server is in another house
// CORS Checks
// is this client allowed to ask for data from this server?
// if yes, it opens the gate
// if no, it says "No entry"

// Axios: is a delivery kid/messager
// it helps your javascript code send a request to a server and brings back data.
