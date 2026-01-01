const express = require("express");
const app = express();
const cors = require("cors");
const session = require("express-session");
const path = require("path");

const dbConnect = require("./db/dbConnect");
const UserRouter = require("./routes/UserRouter");
const PhotoRouter = require("./routes/PhotoRouter");
const AuthRouter = require("./routes/AuthRouter");
const RegisterRouter = require("./routes/RegisterRouter");
const CommentRouter = require("./routes/CommentRouter");
const requireLogin = require("./middleware/requireLogin");

dbConnect();

app.set("trust proxy", 1);

app.use(
  cors({
    origin: "https://gt8486-3000.csb.app",
    credentials: true,
  })
);

app.use(
  session({
    secret: "tintindam79_db_user",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 24 * 60 * 60 * 1000,
      secure: true,
      httpOnly: true,
      sameSite: "none",
    },
  })
);

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

app.use(
  "/images",
  express.static(path.join(process.cwd(), "public", "images"))
);

app.use("/admin", AuthRouter);
app.use("/api", RegisterRouter);
app.use("/api/commentsOfPhoto", requireLogin, CommentRouter);
app.use("/api/user", requireLogin, UserRouter);
app.use("/api/photo", requireLogin, PhotoRouter);

app.get("/", (request, response) => {
  response.send({ message: "Hello from photo-sharing app API!" });
});

app.listen(8082, () => {
  console.log("server listening on port 8082");
});
