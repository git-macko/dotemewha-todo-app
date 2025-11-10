import React, { useState, useMemo } from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import SearchFilter from '../../components/SearchFilter';
import TaskItem from '../../components/TaskItem';
import EditTaskModal from '../../components/EditTaskModal';
import { useTasks } from '../../contexts/TaskContext';
import { FilterType, Task } from '../../constants/types';
import { colors } from '@/hooks/ThemeColors';

const ErrandsScreen: React.FC = () => {
  const { tasks, toggleTask, updateTask, deleteTask } = useTasks();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [editModalVisible, setEditModalVisible] = useState(false);

  const errandsTasks = useMemo(() => {
    let filteredTasks = tasks
      .filter(task => task.category === 'errands')
      .filter(task => 
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .filter(task => {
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
        const priorityOrder = { purple: 3, gold: 2, grey: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      });
    } else {
      // Sort by date for other filters (soonest first)
      filteredTasks.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    }

    return filteredTasks;
  }, [tasks, searchQuery, activeFilter]);

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setEditModalVisible(true);
  };

  const handleUpdateTask = (id: string, updates: Partial<Task>) => {
    updateTask(id, updates);
    setEditModalVisible(false);
    setEditingTask(null);
  };

  const handleDelete = (id: string) => {
    deleteTask(id);
  };

  if (errandsTasks.length === 0) {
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
            {searchQuery ? 'No tasks found' : 'No errands yet'}
          </Text>
          <Text style={styles.emptyStateSubtext}>
            {searchQuery ? 'Try adjusting your search' : 'Add a new errand to get started'}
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
        data={errandsTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem 
            task={item} 
            onToggle={toggleTask}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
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
    color: colors.text,
    textAlign: 'center',
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: colors.subtext,
    textAlign: 'center',
  },
});

export default ErrandsScreen;