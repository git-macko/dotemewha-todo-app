import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, PanResponder } from 'react-native';
import { Task, Category, Recurrence } from '../constants/types';
import { colors } from '@/hooks/ThemeColors';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onEdit, onDelete }) => {
  // Add null check at the start
  if (!task) {
    return null;
  }
  const swipeThreshold = -120;
  const pan = React.useRef(new Animated.ValueXY()).current;

  const panResponder = React.useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return Math.abs(gestureState.dx) > Math.abs(gestureState.dy) && Math.abs(gestureState.dx) > 10;
      },
      onPanResponderMove: Animated.event([null, { dx: pan.x }], { useNativeDriver: false }),
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx < -50) {
          // Swipe left - show actions
          Animated.spring(pan, {
            toValue: { x: -140, y: 0 },
            useNativeDriver: false,
          }).start();
        } else {
          // Swipe right or not enough - reset
          Animated.spring(pan, {
            toValue: { x: 0, y: 0 },
            useNativeDriver: false,
          }).start();
        }
      },
    })
  ).current;

  const closeSwipeActions = () => {
    Animated.spring(pan, {
      toValue: { x: 0, y: 0 },
      useNativeDriver: false,
    }).start();
  };

  const handleEdit = () => {
    closeSwipeActions();
    onEdit(task);
  };

  const handleDelete = () => {
    closeSwipeActions();
    onDelete(task.id);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'grey': return colors.low_priority;
      case 'gold': return colors.med_priority;
      case 'purple': return colors.high_priority;
      default: return colors.low_priority;
    }
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const formatDateDisplay = (date: Date, category: Category) => {
    if (category === 'daily') {
      return 'Today'; // Daily routines always show as "Today"
    } else {
      const today = new Date();
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);
      
      const taskDate = new Date(date);
      
      if (taskDate.toDateString() === today.toDateString()) {
        return 'Today';
      } else if (taskDate.toDateString() === tomorrow.toDateString()) {
        return 'Tomorrow';
      } else {
        return taskDate.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: taskDate.getFullYear() !== today.getFullYear() ? 'numeric' : undefined
        });
      }
    }
  };

  const isToday = (date: Date) => {
    const today = new Date();
    const taskDate = new Date(date);
    return taskDate.toDateString() === today.toDateString();
  };

  const isPastDue = (date: Date) => {
    const now = new Date();
    const taskDate = new Date(date);
    // Remove time component for date comparison
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const dueDate = new Date(taskDate.getFullYear(), taskDate.getMonth(), taskDate.getDate());
    
    return dueDate < today && !task.completed;
  };

  const getRecurrenceIcon = (recurrence: Recurrence) => {
    switch (recurrence) {
      case 'weekly': return '🔄';
      case 'monthly': return '📅';
      case 'yearly': return '🎁';
      default: return '';
    }
  };

  return (
    <View style={styles.container}>
      {/* Swipe Actions */}
      <View style={styles.swipeActions}>
        <TouchableOpacity 
          style={[styles.actionButton, styles.editButton]} 
          onPress={handleEdit}
        >
          <Text style={styles.actionText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.actionButton, styles.deleteButton]} 
          onPress={handleDelete}
        >
          <Text style={styles.actionText}>Delete</Text>
        </TouchableOpacity>
      </View>

      {/* Task Item */}
      <Animated.View 
        style={[
          styles.taskItem,
          { transform: [{ translateX: pan.x }] }
        ]}
        {...panResponder.panHandlers}
      >
        <TouchableOpacity 
          style={styles.taskContent}
          onPress={() => onToggle(task.id)}
          activeOpacity={0.7}
        >
          <View style={styles.taskLeft}>
            <View 
              style={[
                styles.checkCircle,
                { borderColor: getPriorityColor(task.priority) }
              ]}
            >
              {task.completed && (
                <View 
                  style={[
                    styles.checkFill,
                    { backgroundColor: getPriorityColor(task.priority) }
                  ]} 
                />
              )}
            </View>
            <View style={styles.taskInfo}>
              <Text 
                style={[
                  styles.taskTitle,
                  task.completed && styles.completedTask
                ]}
                numberOfLines={1}
              >
                {task.title}
              </Text>
              <View style={styles.timeDateContainer}>
                <Text style={styles.taskTime}>
                  {formatTime(task.date)}
                </Text>
                <Text style={[
                  styles.taskDate,
                  isToday(task.date) && styles.todayDate,
                  isPastDue(task.date) && styles.pastDueDate
                ]}>
                  • {formatDateDisplay(task.date, task.category)}
                </Text>
                {/* ADD RECURRENCE INDICATOR */}
                {task.recurrence && task.recurrence !== 'once' && (
                  <Text style={styles.recurrenceIndicator}>
                    {getRecurrenceIcon(task.recurrence)}
                  </Text>
                )}
                {isPastDue(task.date) && (
                  <View style={styles.pastDueBadge}>
                    <Text style={styles.pastDueText}>Past Due</Text>
                  </View>
                )}
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    marginVertical: 4,
    marginHorizontal: 16,
    borderRadius: 8,
    overflow: 'hidden',
  },
  taskItem: {
    borderRadius: 8,
    backgroundColor: colors.component,
    shadowColor: '#000000ff',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.5,
    shadowRadius: 2,
    elevation: 2,
  },
  swipeActions: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    width: 140,
  },
  actionButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  editButton: {
    backgroundColor: colors.edit,
  },
  deleteButton: {
    backgroundColor: colors.delete,
  },
  actionText: {
    color: colors.opText,
    fontWeight: '600',
    fontSize: 14,
  },
  taskContent: {
    padding: 16,
  },
  taskLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkFill: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  taskInfo: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
    color: colors.text,
  },
  completedTask: {
    textDecorationLine: 'line-through',
    color: colors.taskDone,
  },
  timeDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  taskTime: {
    fontSize: 12,
    color: colors.subtext,
  },
  taskDate: {
    fontSize: 12,
    color: colors.subtext,
    marginLeft: 4,
  },
  todayDate: {
    color: colors.DailyRoutineProgression,
    fontWeight: '600',
  },
  pastDueDate: {
    color: colors.pastDueText,
    fontWeight: '600',
  },
  pastDueBadge: {
    backgroundColor: colors.pastDueText,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 5,
    marginLeft: 6,
  },
  pastDueText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
  },
  recurrenceIndicator: {
  fontSize: 12,
  marginLeft: 4,
},
});

export default TaskItem;