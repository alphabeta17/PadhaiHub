import "dotenv/config";
import "./config/env.js";
import app from "./app.js";

const port = Number(process.env.PORT || 4000);
app.listen(port, () => console.log(`PadhaiHub API listening on port ${port}`));
