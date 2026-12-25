import { PrismaClient } from '@prisma/client';

function createMockPrisma(): PrismaClient {
  const noOp = {
    findMany: async () => [],
    findFirst: async () => null,
    findFirstOrThrow: async () => {
      throw new Error('Database not connected (mock mode)');
    },
    findUnique: async () => null,
    findUniqueOrThrow: async () => {
      throw new Error('Database not connected (mock mode)');
    },
    create: async (args?: any) => ({ id: `mock-${Date.now()}`, ...(args?.data ?? {}) }),
    createMany: async () => ({ count: 0 }),
    update: async (args?: any) => ({ ...(args?.where ?? {}), ...(args?.data ?? {}) }),
    updateMany: async () => ({ count: 0 }),
    upsert: async (args?: any) => ({ id: `mock-${Date.now()}`, ...(args?.create ?? args?.update ?? {}) }),
    delete: async () => ({}),
    deleteMany: async () => ({ count: 0 }),
    count: async () => 0,
    aggregate: async () => ({ _sum: {}, _avg: {}, _min: {}, _max: {}, _count: 0 }),
    groupBy: async () => [],
  };

  return new Proxy({} as PrismaClient, {
    get(_target, prop: string | symbol) {
      if (prop === '$connect' || prop === '$disconnect') return async () => {};
      if (prop === '$transaction') {
        return async (arg: any) => {
          if (typeof arg === 'function') return arg(prisma);
          if (Array.isArray(arg)) return Promise.all(arg);
          return arg;
        };
      }
      if (prop === '$queryRaw' || prop === '$queryRawUnsafe') return async () => [];
      if (prop === '$executeRaw' || prop === '$executeRawUnsafe') return async () => 0;
      if (prop === 'then') return undefined;
      return noOp;
    },
  });
}

let prisma: PrismaClient;
export const isDatabaseConfigured = Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim() !== '');

if (isDatabaseConfigured) {
  try {
    prisma = new PrismaClient();
  } catch {
    console.warn('[AI Studio] Database not connected — using mock');
    prisma = createMockPrisma();
  }
} else {
  console.warn('[AI Studio] DATABASE_URL not configured — running Prisma with in-memory no-op mock');
  prisma = createMockPrisma();
}

export default prisma;
export { prisma };
