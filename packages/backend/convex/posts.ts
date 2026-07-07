import { v } from 'convex/values';
import { mutation, query } from './_generated/server';

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query('posts').order('desc').take(20);
  },
});

export const create = mutation({
  args: {
    title: v.string(),
    body: v.string(),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error('Not authenticated');
    }

    return await ctx.db.insert('posts', {
      authorSubject: identity.subject,
      title: args.title,
      body: args.body,
      createdAt: Date.now(),
    });
  },
});
