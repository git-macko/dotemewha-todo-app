import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import ProgressCard from '../../components/cards/ProgressCard';
import { useTasks } from '../../contexts/TaskContext';

const DashboardScreen: React.FC = () => {
  const { tasks } = useTasks();
  const [dailyStats, setDailyStats] = useState({ completed: 0, total: 0 });
  const [errandsStats, setErrandsStats] = useState({ completed: 0, total: 0 });

  useEffect(() => {
    const dailyTasks = tasks.filter(task => task.category === 'daily');
    const errandsTasks = tasks.filter(task => task.category === 'errands');

    setDailyStats({
      completed: dailyTasks.filter(task => task.completed).length,
      total: dailyTasks.length,
    });

    setErrandsStats({
      completed: errandsTasks.filter(task => task.completed).length,
      total: errandsTasks.length,
    });
  }, [tasks]);

  const getProgression = (completed: number, total: number) => {
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      
      <View style={styles.cardsContainer}>
        <ProgressCard
          title="Daily Routines"
          progression={getProgression(dailyStats.completed, dailyStats.total)}
          completed={dailyStats.completed}
          total={dailyStats.total}
          color="#007AFF"
        />
        
        <ProgressCard
          title="Errands"
          progression={getProgression(errandsStats.completed, errandsStats.total)}
          completed={errandsStats.completed}
          total={errandsStats.total}
          color="#34C759"
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    padding: 16,
    paddingTop: 60,
  },
  cardsContainer: {
    padding: 8,
  },
});

export default DashboardScreen;