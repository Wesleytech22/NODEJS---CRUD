import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // Colocamos a URL diretamente aqui para eliminar o erro do .env
    url: "mongodb+srv://wesleyMD:Wesley5803%40@users.rd33f6e.mongodb.net/Users?retryWrites=true&w=majority",
  },
});
