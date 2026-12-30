import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import { env } from "../config/env.js";
import contractJson from "./contract.json" with { type: "json" };
import type { Contract } from "./contract.d.js";

const contract = contractFromJson<Contract>(contractJson);

export const prisma = postgres({
  contract,
  url: env.databaseUrl,
});
