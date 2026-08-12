const express = require("express");
const cors = require('cors');
const app = express();

app.use(cors({origin: 'https://localhost:3000'}));
app.use(express.json());

app.get("/", async (req, res) => {
  res.json({message: "api is working"})
});
app.listen(4000, () => console.log("API running on http:localhost:4000"));
