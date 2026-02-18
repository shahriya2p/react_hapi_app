import Hapi from "@hapi/hapi";
import dotenv from "dotenv";
import  contactRoutes from './routes/contact.routes.js';
import { connectDB } from "./config/db.js";

dotenv.config();

const init = async () => {
    await connectDB();

    const server = Hapi.server({
        port: process.env.PORT || 4000,
        host: "localhost",
        routes: {
            cors: {
                origin: ["*"]
            }
        }
    });

    server.route(contactRoutes);

    await server.start();
    console.log(`Server running on ${server.info.uri}`);
}

process.on("unhandledRejection", (err) => {
    console.error("Error: ", err);
    process.exit(1);
})

init();