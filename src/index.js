const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const fileUpload = require("express-fileupload");
const path = require("path");

const { config } = require("./config/");
const routesApi = require("./routes/app.route");
const user = require("./routes/user");
const token = require("./routes/token");
const { swaggerDocs } = require("./swagger");


const app = express();

dotenv.config();

app.use(cors({ origin: "https://launcheleven.com", methods: "GET,HEAD,PUT,PATCH,POST,DELETE" }));
app.use(express.json());
app.use(fileUpload({ createParentPath: true }));

app.options("*", cors({
    origin: "https://launcheleven.com",
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE"
}));

// app.use('/api', (req, resp) => {
//     resp.send('PumpFun BackEnd Alive Check');
// });

app.use("/api/", routesApi);
app.use("/api/user/", user);
app.use("/api/token/", token);

app.use(express.static(path.resolve("uploads/avatars")));
app.use("/avatars", express.static("uploads/avatars"));
app.use(express.static(path.resolve("uploads/images")));
app.use("/images", express.static("uploads/images"));

// Serve the 'uploads' folder statically
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

const port = config.port.https || 2203;
app.listen(port, async () => {
    console.log(`Server is running on PORT ${port}`);
});
swaggerDocs(app, port);
