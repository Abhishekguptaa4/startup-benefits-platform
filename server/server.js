console.log("Starting server...");
require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/config/db");

const PORT = process.env.PORT || 5000;

connectDB();

console.log("App type:", typeof app);
console.log("App:", app);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
