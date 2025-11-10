import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { Task, Priority, Category, TaskFormData, Recurrence } from '../constants/types';
import CustomDatePicker from './CustomDatePicker';
import { Ionicons } from '@expo/vector-icons';

interface EditTaskModalProps {
  visible: boolean;
  task: Task | null;
  onClose: () => void;
  onUpdateTask: (id: string, updates: Partial<Task>) => void;
}

// Priority configuration
const PRIORITY_CONFIG = {
  grey: { color: '#999', label: 'Low' },
  gold: { color: '#FFD700', label: 'Medium' },
  purple: { color: '#8A2BE2', label: 'High' },
} as const;

// Category configuration
const CATEGORY_CONFIG = {
  daily: { label: 'Daily Routine', color: '#007AFF' },
  errands: { label: 'Errands', color: '#34C759' },
} as const;

// Recurrence configuration
const RECURRENCE_CONFIG = {
  once: { label: 'Once', icon: 'calendar-outline' },
  weekly: { label: 'Weekly', icon: 'repeat' },
  monthly: { label: 'Monthly', icon: 'calendar' },
  yearly: { label: 'Yearly', icon: 'gift-outline' },
} as const;

const getPriorityColor = (priority: Priority): string => {
  return PRIORITY_CONFIG[priority].color;
};

const getPriorityLabel = (priority: Priority): string => {
  return PRIORITY_CONFIG[priority].label;
};

const getCategoryLabel = (category: Category): string => {
  return CATEGORY_CONFIG[category].label;
};

const getRecurrenceLabel = (recurrence: Recurrence): string => {
  return RECURRENCE_CONFIG[recurrence].label;
};

const EditTaskModal: React.FC<EditTaskModalProps> = ({
  visible,
  task,
  onClose,
  onUpdateTask,
}) => {
  const [formData, setFormData] = useState<TaskFormData>({
    title: '',
    category: 'daily',
    description: '',
    date: new Date(),
    priority: 'grey',
    recurrence: 'once',
  });
  const [showDatePicker, setShowDatePicker] = useState(false);

  // Reset form when task changes or modal opens
  useEffect(() => {
    if (task && visible) {
      setFormData({
        title: task.title || '',
        category: task.category || 'daily',
        description: task.description || '',
        date: task.date ? new Date(task.date) : new Date(),
        priority: task.priority || 'grey',
        recurrence: task.recurrence || 'once',
      });
    }
  }, [task, visible]);

  const handleInputChange = <K extends keyof TaskFormData>(
    field: K,
    value: TaskFormData[K]
  ) => {
    setFormData(prev => {
      // If category changes to daily, reset date to today (only time will be editable)
      if (field === 'category' && value === 'daily') {
        const newDate = new Date();
        newDate.setHours(prev.date.getHours(), prev.date.getMinutes());
        return {
          ...prev,
          [field]: value,
          date: newDate,
          recurrence: 'once', // Reset recurrence for daily routines
        };
      }
      
      // For all other changes
      return {
        ...prev,
        [field]: value,
      };
    });
  };

  const handleUpdateTask = () => {
    if (!formData.title.trim()) {
      Alert.alert('Validation Error', 'Please enter a task title');
      return;
    }

    if (task) {
      onUpdateTask(task.id, {
        title: formData.title.trim(),
        category: formData.category,
        description: formData.description.trim(),
        date: formData.date,
        priority: formData.priority,
        recurrence: formData.recurrence,
      });
      onClose();
    }
  };

  const handleDateSelect = (date: Date) => {
    handleInputChange('date', date);
  };

  const handleClose = () => {
    onClose();
  };

  const formatDateTime = (date: Date): string => {
    if (!date || isNaN(date.getTime())) {
      return 'Select time';
    }
    
    if (formData.category === 'daily') {
      return date.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      });
    } else {
      return date.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      });
    }
  };

  const isFormValid = formData.title.trim().length > 0;

  // Don't render if no task or modal is not visible
  if (!visible || !task) {
    return null;
  }

  return (
    <>
      <Modal
        visible={visible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={handleClose}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Edit Task</Text>
            <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>

          <ScrollView 
            style={styles.form}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.formContent}
          >
            <View style={styles.formSection}>
              <Text style={styles.label}>Task Title *</Text>
              <TextInput
                style={styles.input}
                value={formData.title}
                onChangeText={(value) => handleInputChange('title', value)}
                placeholder="Enter task title"
                placeholderTextColor="#999"
                maxLength={100}
              />
              <Text style={styles.charCount}>
                {formData.title.length}/100
              </Text>
            </View>

            <View style={styles.formSection}>
              <Text style={styles.label}>Category</Text>
              <View style={styles.categoryContainer}>
                {(Object.keys(CATEGORY_CONFIG) as Category[]).map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    style={[
                      styles.categoryButton,
                      formData.category === cat && [
                        styles.categoryButtonActive,
                        { backgroundColor: CATEGORY_CONFIG[cat].color }
                      ],
                    ]}
                    onPress={() => handleInputChange('category', cat)}
                  >
                    <Text
                      style={[
                        styles.categoryText,
                        formData.category === cat && styles.categoryTextActive,
                      ]}
                    >
                      {getCategoryLabel(cat)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              <Text style={styles.categoryHint}>
                {formData.category === 'daily' 
                  ? 'Daily routines use today\'s date with your chosen time'
                  : 'Errands can be scheduled for any future date'
                }
              </Text>
            </View>

            <View style={styles.formSection}>
              <Text style={styles.label}>Description</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={formData.description}
                onChangeText={(value) => handleInputChange('description', value)}
                placeholder="Enter task description (optional)"
                placeholderTextColor="#999"
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                maxLength={500}
              />
              <Text style={styles.charCount}>
                {formData.description.length}/500
              </Text>
            </View>

            <View style={styles.formSection}>
              <Text style={styles.label}>
                {formData.category === 'daily' ? 'Set Time' : 'Set Time and Date'}
              </Text>
              <TouchableOpacity
                style={styles.dateButton}
                onPress={() => setShowDatePicker(true)}
              >
                <Text style={styles.dateButtonText}>
                  {formatDateTime(formData.date)}
                </Text>
                {formData.category === 'daily' && (
                  <Text style={styles.dateHint}>
                    {formData.date.toLocaleDateString('en-US', { 
                      weekday: 'short', 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </Text>
                )}
              </TouchableOpacity>
            </View>

            {/* Recurrence Section - Only show for errands */}
            {formData.category === 'errands' && (
              <View style={styles.formSection}>
                <Text style={styles.label}>Repeat</Text>
                <View style={styles.recurrenceContainer}>
                  {(Object.keys(RECURRENCE_CONFIG) as Recurrence[]).map((recurrence) => (
                    <TouchableOpacity
                      key={recurrence}
                      style={[
                        styles.recurrenceButton,
                        formData.recurrence === recurrence && styles.recurrenceButtonActive,
                      ]}
                      onPress={() => handleInputChange('recurrence', recurrence)}
                    >
                      <Ionicons 
                        name={RECURRENCE_CONFIG[recurrence].icon as any} 
                        size={16} 
                        color={formData.recurrence === recurrence ? '#007AFF' : '#666'} 
                      />
                      <Text style={[
                        styles.recurrenceText,
                        formData.recurrence === recurrence && styles.recurrenceTextActive,
                      ]}>
                        {getRecurrenceLabel(recurrence)}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
                <Text style={styles.recurrenceHint}>
                  {formData.recurrence === 'once' 
                    ? 'This task will only occur once'
                    : `This task will repeat ${(formData.recurrence ?? 'once').toLowerCase()}`
                  }
                </Text>
              </View>
            )}

            <View style={styles.formSection}>
              <Text style={styles.label}>Priority</Text>
              <View style={styles.priorityContainer}>
                {(Object.keys(PRIORITY_CONFIG) as Priority[]).map((p) => (
                  <TouchableOpacity
                    key={p}
                    style={[
                      styles.priorityButton,
                      { backgroundColor: getPriorityColor(p) },
                      formData.priority === p && styles.priorityButtonActive,
                    ]}
                    onPress={() => handleInputChange('priority', p)}
                  >
                    <Text
                      style={[
                        styles.priorityText,
                        formData.priority === p && styles.priorityTextActive,
                      ]}
                    >
                      {getPriorityLabel(p)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.buttonContainer}>
              <TouchableOpacity 
                style={[
                  styles.updateButton, 
                  !isFormValid && styles.updateButtonDisabled
                ]} 
                onPress={handleUpdateTask}
                disabled={!isFormValid}
              >
                <Text style={styles.updateButtonText}>Update Task</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={handleClose}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </Modal>

      <CustomDatePicker
        visible={showDatePicker}
        onClose={() => setShowDatePicker(false)}
        onDateSelect={handleDateSelect}
        currentDate={formData.date}
        dateSelectionDisabled={formData.category === 'daily'}
      />
    </>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    backgroundColor: '#fafafa',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  closeButton: {
    padding: 4,
  },
  closeButtonText: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
  form: {
    flex: 1,
  },
  formContent: {
    padding: 16,
    paddingBottom: 20,
  },
  formSection: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    color: '#333',
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  charCount: {
    fontSize: 12,
    color: '#999',
    textAlign: 'right',
    marginTop: 4,
  },
  categoryContainer: {
    flexDirection: 'row',
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  categoryButton: {
    flex: 1,
    padding: 12,
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
  },
  categoryButtonActive: {
    backgroundColor: '#007AFF',
  },
  categoryText: {
    color: '#666',
    fontWeight: '500',
    fontSize: 14,
  },
  categoryTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  categoryHint: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
    fontStyle: 'italic',
  },
  dateButton: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#f8f8f8',
  },
  dateButtonText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '500',
  },
  dateHint: {
    fontSize: 12,
    color: '#007AFF',
    marginTop: 4,
    fontWeight: '500',
  },
  // Recurrence Styles
  recurrenceContainer: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  recurrenceButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#f8f8f8',
    gap: 6,
    minWidth: 80,
  },
  recurrenceButtonActive: {
    backgroundColor: '#e7f3ff',
    borderColor: '#007AFF',
  },
  recurrenceText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#666',
  },
  recurrenceTextActive: {
    color: '#007AFF',
    fontWeight: '600',
  },
  recurrenceHint: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
    fontStyle: 'italic',
  },
  priorityContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  priorityButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    opacity: 0.7,
  },
  priorityButtonActive: {
    opacity: 1,
    transform: [{ scale: 1.02 }],
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  priorityText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },
  priorityTextActive: {
    color: '#fff',
  },
  buttonContainer: {
    gap: 12,
    marginTop: 20,
  },
  updateButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  updateButtonDisabled: {
    backgroundColor: '#ccc',
    opacity: 0.6,
  },
  updateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  cancelButton: {
    backgroundColor: 'transparent',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '500',
  },
});

export default EditTaskModal;