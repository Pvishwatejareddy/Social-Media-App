const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

mongoose.connect("mongodb+srv://pvishwateja2005_db_user:4De4RQLvWWxxexxn@codealphacluster.6m5fgb9.mongodb.net/ecommerce")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use("/users", require("./routes/userRoutes"));
app.use("/posts", require("./routes/postRoutes"));
app.use("/comments", require("./routes/commentRoutes"));

app.listen(5000, () => {
    console.log("Server running on port 5000");
});