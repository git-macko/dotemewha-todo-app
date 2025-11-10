import React, { useState, useMemo } from 'react';
import { View, FlatList, StyleSheet, Text, Alert } from 'react-native';
import SearchFilter from '../../components/SearchFilter';
import TaskItem from '../../components/TaskItem';
import EditTaskModal from '../../components/EditTaskModal';
import { useTasks } from '../../contexts/TaskContext';
import { FilterType, Task } from '../../constants/types';
import { colors } from '@/hooks/ThemeColors';

const DailyRoutinesScreen: React.FC = () => {
  const { tasks, toggleTask, updateTask, deleteTask } = useTasks();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [editModalVisible, setEditModalVisible] = useState(false);

  const dailyTasks = useMemo(() => {
    // Add null/undefined checks for tasks
    if (!tasks || !Array.isArray(tasks)) {
      return [];
    }

    let filteredTasks = tasks
      .filter(task => task && task.category === 'daily') // Add null check for task
      .filter(task => {
        if (!task) return false; // Skip null tasks
        return (
          task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (task.description && task.description.toLowerCase().includes(searchQuery.toLowerCase()))
        );
      })
      .filter(task => {
        if (!task) return false; // Skip null tasks
        
        switch (activeFilter) {
          case 'completed':
            return task.completed;
          case 'upcoming':
            return !task.completed;
          case 'priority':
            return task.priority === 'purple' || task.priority === 'gold';
          default:
            return true;
        }
      });

    // Sort by priority: purple -> gold -> grey
    if (activeFilter === 'priority') {
      filteredTasks.sort((a, b) => {
        if (!a || !b) return 0;
        const priorityOrder = { purple: 3, gold: 2, grey: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      });
    } else {
      // Sort by time for other filters
      filteredTasks.sort((a, b) => {
        if (!a || !b) return 0;
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      });
    }

    return filteredTasks;
  }, [tasks, searchQuery, activeFilter]);

  const handleEdit = (task: Task) => {
    if (!task) {
      console.warn('Attempted to edit null task');
      return;
    }
    setEditingTask(task);
    setEditModalVisible(true);
  };

  const handleUpdateTask = async (id: string, updates: Partial<Task>) => {
    try {
      await updateTask(id, updates);
      setEditModalVisible(false);
      setEditingTask(null);
    } catch (error) {
      Alert.alert('Error', 'Failed to update task');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTask(id);
    } catch (error) {
      Alert.alert('Error', 'Failed to delete task');
    }
  };

  if (!dailyTasks || dailyTasks.length === 0) {
    return (
      <View style={styles.container}>
        <SearchFilter
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>
            {searchQuery ? 'No tasks found' : 'No daily routines yet'}
          </Text>
          <Text style={styles.emptyStateSubtext}>
            {searchQuery ? 'Try adjusting your search' : 'Add a new routine to get started'}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <SearchFilter
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />
      
      <FlatList
        data={dailyTasks}
        keyExtractor={(item) => item?.id || Math.random().toString()} // Safe key extractor
        renderItem={({ item }) => {
          if (!item) return null; // Skip null items
          return (
            <TaskItem 
              task={item} 
              onToggle={toggleTask}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          );
        }}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      <EditTaskModal
        visible={editModalVisible}
        task={editingTask}
        onClose={() => {
          setEditModalVisible(false);
          setEditingTask(null);
        }}
        onUpdateTask={handleUpdateTask}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.BGColor,
    paddingTop: 60,
  },
  listContent: {
    paddingBottom: 16,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    textAlign: 'center',
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
});

export default DailyRoutinesScreen;