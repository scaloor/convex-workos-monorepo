import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  profiles: defineTable({
    subject: v.string(),
    email: v.optional(v.string()),
    name: v.optional(v.string()),
    updatedAt: v.number(),
  }).index('by_subject', ['subject']),
  posts: defineTable({
    authorSubject: v.string(),
    title: v.string(),
    body: v.string(),
    createdAt: v.number(),
  }).index('by_created_at', ['createdAt']),
});
