// prisma.config.js
require('dotenv').config();

/**
 * @type {import('@prisma/config').Config}
 */
module.exports = {
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  engine: "classic",
  datasource: {
    url: process.env.DATABASE_URL,
  },
};
