import React, { useState } from 'react';
import { Tabs } from 'expo-router';
import { Ionicons, MaterialIcons, FontAwesome6, FontAwesome } from '@expo/vector-icons';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import AddTaskModal from '../../components/AddTaskModal';
import { useTasks } from '../../contexts/TaskContext';

export default function TabLayout() {
  const { addTask } = useTasks();
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <>
      <Tabs
        screenOptions={{
          tabBarStyle: {
            backgroundColor: '#fff',
            borderTopColor: '#e0e0e0',
            height: 60,
            paddingBottom: 8,
            paddingTop: 8,
          },
          tabBarActiveTintColor: '#007AFF',
          tabBarInactiveTintColor: '#999',
          headerShown: false,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Dashboard',
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="space-dashboard" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="DailyRoutines"
          options={{
            title: 'Routines',
            tabBarIcon: ({ color, size }) => (
              <FontAwesome name="repeat" size={size} color={color} />
            ),
          }}
        />
        {/* Empty screen for the add button */}
        <Tabs.Screen
          name="add"
          options={{
            title: 'Add',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="add-circle" size={size} color={color} />
            ),
          }}
          listeners={{
            tabPress: (e) => {
              e.preventDefault();
              setModalVisible(true);
            },
          }}
        />
        <Tabs.Screen
          name="Errands"
          options={{
            title: 'Errands',
            tabBarIcon: ({ color, size }) => (
              <FontAwesome6 name="clipboard-list" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="Profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ color, size }) => (
              <FontAwesome name="user" size={size} color={color} />
            ),
          }}
        />
      </Tabs>

      {/* Custom floating add button */}
      <View style={styles.floatingAddButtonContainer}>
        <TouchableOpacity
          style={styles.floatingAddButton}
          onPress={() => setModalVisible(true)}
        >
          <Ionicons name="add" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <AddTaskModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onAddTask={addTask}
      />
    </>
  );
}

const styles = StyleSheet.create({
  floatingAddButtonContainer: {
    position: 'absolute',
    bottom: 30, // Position above the tab bar
    left: '50%',
    marginLeft: -28, // Half of button width to center it
    zIndex: 1000,
  },
  floatingAddButton: {
    backgroundColor: '#007AFF',
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
});