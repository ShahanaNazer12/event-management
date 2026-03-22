const express = require("express")
const app = express();
const cookieParser = require("cookie-parser");
const cors = require("cors");


app.use(cors({credentials:true,origin:true}));

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

const adminRoute = require("./routes/adminRoutes")
const eventRoute = require("./routes/eventRoutes")
const authRoute = require("./routes/authRoutes")

app.use("/api/admin",adminRoute)
app.use("/api/event",eventRoute)
app.use("/api/auth",authRoute)

module.exports = app