import express from "express";
import dotenv from "dotenv";
import sysLogger, { httpLogger } from "./utils/logger";
import {
  NotFoundErrorHandler,
  RequestErrorHandler,
} from "./middlewares/errors.handlers";
import { StatusCodes } from "http-status-codes";
import cors from "cors";
import { successResponse } from "./utils/responses";

dotenv.config();

const port = process.env.PORT || 3000;

const app = express();

app.use(
  cors({
    origin: "*",
  }),
);

app.use(httpLogger);

app.get("/", (req, res) => {
  res
    .status(StatusCodes.OK)
    .json(successResponse({ message: "API is running" }));
});

app.get("/health", (req, res) => {
  res.status(StatusCodes.OK).json(successResponse({ message: "healthy" }));
});

app.get("/me", (req, res) => {
  const data = {
    name: "Joshua Joseph",
    email: "joshuajosephizzyjosh@gmail.com",
    github: "https://github.com/izzyjosh",
  };
  res.status(StatusCodes.OK).json(successResponse(data));
});

// Error handlers middlewares
app.use(NotFoundErrorHandler);
app.use(RequestErrorHandler);

app.listen(port, () => {
  sysLogger.info(`Server is running on port ${port}`);
});
