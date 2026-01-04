import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import router from "./routes/api";
import dotenv from "dotenv";

async function init() {
  try {
    dotenv.config();

    const app = express();

    app.use(cors());

    app.use(bodyParser.json());

    const PORT = process.env.PORT;

    app.get("/", (req, res) => {
      res.send("Welcome to BE-Acara API 🎉");
    });

    app.use("/api", router);

    // docs(app);

    // app.use(errorMiddleware.serverRoute());
    // app.use(errorMiddleware.serverError());

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
}

init();
