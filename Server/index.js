import "dotenv/config";
import app from "./src/server.js";
import connectDB from "./src/dbConfig/dbconfig.js";

connectDB();

// App listening
app.listen(port, () => {
  console.log("Server is running sir...", port);
});