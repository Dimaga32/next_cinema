import "dotenv/config";
import { defineConfig } from "prisma/config";
const connect = `postgresql://${process.env.DB_USER??""}:${process.env.DB_PASS??""}@localhost:${process.env.DB_PORT??""}/${process.env.DB_NAME??""}`
console.log(connect)
export default defineConfig({
    schema: "prisma/schema.prisma",
    migrations: {
        path: "prisma/migrations"
    },
    datasource: {
        url: connect,
    },
});
