var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
var cors = require("cors");

var indexRouter = require("./routes/index");
// var questionRouter = require("./routes/questionRoutes");
var adminRouter = require("./routes/adminRoutes");
var usersRouter = require("./routes/userRoutes");
var journelingRouter = require("./routes/journelingRoutes");
// var profileRouter = require("./routes/profileRoutes");
var blogRouter = require("./routes/blogRoutes");
// var manageUserController = require("./routes/ManageUserRoutes");
var dashboardRouter = require("./routes/dashboardRoutes");
var userManagementRouter = require("./routes/userManagementRoutes");
var blogManagementRouter = require("./routes/blogManagementRoutes");
var commentsRouter = require("./routes/commentsRoutes");
var feedbackRouter = require("./routes/feedbackRoutes");
var reportRouter = require("./routes/reportRoutes");
var journalManagementRouter = require("./routes/journalManagementRoutes");
var exportRouter = require("./routes/exportRoutes");
var siteSettingsRouter = require("./routes/siteSettingsRoutes");
var addUserRouter = require("./routes/addUserRoutes");
var userDashboardRouter = require("./routes/userDashboardRoutes");
var myJournalRouter = require("./routes/myJournalRoutes");
var myBlogRouter = require("./routes/myBlogRoutes");
var userSettingRouter = require("./routes/userSettingRoutes");
var userwriteRouter = require("./routes/userwriteRoutes");

var app = express();
app.use(cors());
app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
app.use("/", indexRouter);
// app.use("/api/questions", questionRouter);
app.use("/users", usersRouter);
app.use("/api/admin", adminRouter);
// app.use("/api/journeling", journelingRouter);
app.use("/api/journeling", journelingRouter);
// app.use("/api/profile", profileRouter);
app.use("/api/blog", blogRouter);
// app.use("/api/manageUser", manageUserController);
app.use("/api/dashboard", dashboardRouter);
app.use("/api/userManagement", userManagementRouter);
app.use("/api/blogManagement", blogManagementRouter);
app.use("/api/comments", commentsRouter);
app.use("/api/feedback", feedbackRouter);
app.use("/api/report", reportRouter);
app.use("/api/journalManagement", journalManagementRouter);
app.use("/api/export", exportRouter);
app.use("/api/siteSettings", siteSettingsRouter);
app.use("/api/addUser", addUserRouter);
app.use("/api/userDashboard", userDashboardRouter);
app.use("/api/myJournal", myJournalRouter);
app.use("/api/myBlog", myBlogRouter);
app.use("/api/userSettings", userSettingRouter);
app.use("/api/userwrite", userwriteRouter);
// getting-started.js
const mongoose = require("mongoose");

async function main() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI environment variable is not defined");
    }

    const data = await mongoose.connect(process.env.MONGO_URI, {
      dbName: "journel_database",
    });
    console.log("Database connected successfully", data.connection.name);
  } catch (err) {
    console.error("Database connection error:", err);
  }
}

main();

module.exports = app;
