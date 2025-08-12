import 'reflect-metadata';
import { registerContainer } from './configs/container.configs';
registerContainer()
import { createServer } from "http";
import app from "./app"
import { connectDb } from "./configs/db.configs";


const httpServer = createServer(app);

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  await connectDb();

  httpServer.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
};

startServer();