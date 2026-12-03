/**
 * Content Management API client. With --dry-run nothing is sent: an in-memory
 * stand-in records what would be created, so the scripts can be checked offline.
 */
import { buildClient } from "@datocms/cma-client-node";

export const dryRun = process.argv.includes("--dry-run");

function fakeClient() {
  let next = 0;
  const id = () => `dry-${++next}`;
  const types = [];
  const fields = new Map();
  const items = [];
  const plugins = [];

  return {
    itemTypes: {
      list: async () => types,
      create: async (body) => {
        const type = { id: id(), ...body };
        types.push(type);
        return type;
      },
      destroy: async () => {},
    },
    plugins: {
      list: async () => plugins,
      create: async (body) => {
        const plugin = { id: id(), ...body };
        plugins.push(plugin);
        return plugin;
      },
    },
    fields: {
      list: async (typeId) => fields.get(typeId) ?? [],
      create: async (typeId, body) => {
        const field = {
          id: id(),
          appearance: { addons: [] },
          ...body,
        };
        fields.set(typeId, [...(fields.get(typeId) ?? []), field]);
        return field;
      },
      update: async () => {},
    },
    uploads: { createFromUrl: async () => ({ id: id() }) },
    items: {
      list: async () => [],
      create: async (body) => {
        const item = { id: id(), ...body };
        items.push(item);
        return item;
      },
      publish: async () => {},
    },
  };
}

export function getClient() {
  if (dryRun) return fakeClient();

  const apiToken = process.env.DATOCMS_CMA_TOKEN;
  if (!apiToken) {
    console.error("DATOCMS_CMA_TOKEN is missing from .env.local");
    process.exit(1);
  }
  return buildClient({ apiToken });
}
