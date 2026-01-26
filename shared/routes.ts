import { z } from 'zod';
import { 
  insertResourceSchema, 
  resources, 
  tests, 
  housingListings, 
  agents,
  gpaRecords,
  insertGpaRecordSchema,
  users
} from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
  unauthorized: z.object({
    message: z.string(),
  }),
};

export const api = {
  auth: {
    user: {
      method: 'GET' as const,
      path: '/api/auth/user',
      responses: {
        200: z.custom<typeof users.$inferSelect>(),
        401: errorSchemas.unauthorized,
      },
    },
  },
  resources: {
    list: {
      method: 'GET' as const,
      path: '/api/resources',
      input: z.object({
        type: z.string().optional(),
        level: z.string().optional(),
        search: z.string().optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof resources.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/resources/:id',
      responses: {
        200: z.custom<typeof resources.$inferSelect>(),
        404: errorSchemas.notFound,
        403: errorSchemas.unauthorized, // If premium and user not premium
      },
    },
  },
  tests: {
    list: {
      method: 'GET' as const,
      path: '/api/tests',
      responses: {
        200: z.array(z.custom<typeof tests.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/tests/:id',
      responses: {
        200: z.object({
          test: z.custom<typeof tests.$inferSelect>(),
          questions: z.array(z.object({
            id: z.number(),
            questionText: z.string(),
            options: z.array(z.string()),
            // correctOption hidden for client
          })).optional(), // Only if unlocked
        }),
        404: errorSchemas.notFound,
        403: errorSchemas.unauthorized,
      },
    },
    submit: { // Mock submission
      method: 'POST' as const,
      path: '/api/tests/:id/submit',
      input: z.object({
        answers: z.record(z.number()), // questionId -> optionIndex
      }),
      responses: {
        200: z.object({
          score: z.number(),
          total: z.number(),
        }),
      },
    },
  },
  housing: {
    list: {
      method: 'GET' as const,
      path: '/api/housing',
      responses: {
        200: z.array(z.custom<typeof housingListings.$inferSelect>()),
      },
    },
  },
  agents: {
    list: {
      method: 'GET' as const,
      path: '/api/agents',
      responses: {
        200: z.array(z.custom<typeof agents.$inferSelect>()),
      },
    },
  },
  gpa: {
    list: {
      method: 'GET' as const,
      path: '/api/gpa',
      responses: {
        200: z.array(z.custom<typeof gpaRecords.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/gpa',
      input: insertGpaRecordSchema,
      responses: {
        201: z.custom<typeof gpaRecords.$inferSelect>(),
      },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/gpa/:id',
      responses: {
        204: z.void(),
      },
    },
  },
  subscription: {
    upgrade: {
      method: 'POST' as const,
      path: '/api/subscription/upgrade',
      input: z.object({
        plan: z.enum(['basic', 'premium']),
      }),
      responses: {
        200: z.custom<typeof users.$inferSelect>(),
      },
    },
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
