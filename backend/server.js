const app = require("./app")

const db = require("./config/db")
const dotenv = require("dotenv");
dotenv.config({ path: './config/config.env' });
db()

app.listen(process.env.PORT, () => {
    console.log(`server is running on portnumber ${process.env.PORT}`);

});