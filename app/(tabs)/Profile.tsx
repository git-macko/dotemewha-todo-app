import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '@/hooks/ThemeColors';

const ProfileScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>User Profile</Text>
      <View style={styles.profileInfo}>
        <Text style={styles.label}>Name: John Doe</Text>
        <Text style={styles.label}>Email: john.doe@example.com</Text>
        <Text style={styles.label}>Member since: January 2024</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.BGColor,
    padding: 16,
    paddingTop: 60,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  profileInfo: {
    backgroundColor: colors.component,
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    marginBottom: 12,
    color: colors.text,
  },
});

export default ProfileScreen;