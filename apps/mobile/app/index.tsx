import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Convex + WorkOS Mobile</Text>
      <Text style={styles.body}>Expo app ready for Convex and WorkOS AuthKit token bridging.</Text>
      <Text style={styles.meta}>Convex URL configured: {String(Boolean(process.env.EXPO_PUBLIC_CONVEX_URL))}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#f8fafc',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 12,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
  },
  meta: {
    marginTop: 16,
    color: '#64748b',
  },
});
