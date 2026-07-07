import { Stack } from 'expo-router';
import { ConvexProvider, ConvexReactClient } from 'convex/react';

const convexUrl = process.env.EXPO_PUBLIC_CONVEX_URL;
const convex = convexUrl
  ? new ConvexReactClient(convexUrl, { unsavedChangesWarning: false })
  : null;

export default function RootLayout() {
  const stack = <Stack screenOptions={{ headerTitle: 'Convex WorkOS' }} />;
  return convex ? <ConvexProvider client={convex}>{stack}</ConvexProvider> : stack;
}
