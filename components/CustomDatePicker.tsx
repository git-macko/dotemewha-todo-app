import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
} from 'react-native';

interface CustomDatePickerProps {
  visible: boolean;
  onClose: () => void;
  onDateSelect: (date: Date) => void;
  currentDate: Date;
  dateSelectionDisabled?: boolean;
}

const CustomDatePicker: React.FC<CustomDatePickerProps> = ({ 
  visible, 
  onClose, 
  onDateSelect, 
  currentDate,
  dateSelectionDisabled = false
}) => {
  const [selectedDate, setSelectedDate] = useState(currentDate);
  const [selectedHours, setSelectedHours] = useState(currentDate.getHours());
  const [selectedMinutes, setSelectedMinutes] = useState(currentDate.getMinutes());
  const [selectedAmPm, setSelectedAmPm] = useState(currentDate.getHours() >= 12 ? 'PM' : 'AM');

  // Reset to current date when modal opens or currentDate changes
  useEffect(() => {
    if (visible) {
      setSelectedDate(currentDate);
      setSelectedHours(currentDate.getHours());
      setSelectedMinutes(currentDate.getMinutes());
      setSelectedAmPm(currentDate.getHours() >= 12 ? 'PM' : 'AM');
    }
  }, [visible, currentDate]);

  const hours = selectedAmPm === 'PM' 
    ? (selectedHours === 12 ? 12 : selectedHours - 12)
    : (selectedHours === 0 ? 12 : selectedHours);

  const handleConfirm = () => {
    let finalHours = selectedHours;
    if (selectedAmPm === 'PM' && selectedHours < 12) {
      finalHours = selectedHours + 12;
    } else if (selectedAmPm === 'AM' && selectedHours === 12) {
      finalHours = 0;
    }

    const newDate = new Date(selectedDate);
    newDate.setHours(finalHours, selectedMinutes, 0, 0);
    onDateSelect(newDate);
    onClose();
  };

  const handleDateChange = (days: number) => {
    if (!dateSelectionDisabled) {
      const newDate = new Date(selectedDate);
      newDate.setDate(newDate.getDate() + days);
      setSelectedDate(newDate);
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const getTitle = () => {
    return dateSelectionDisabled ? 'Select Time' : 'Select Date & Time';
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const getDateStatus = () => {
    if (dateSelectionDisabled) {
      return "Today's Date (Fixed)";
    }
    
    if (isToday(selectedDate)) {
      return "Today";
    } else {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      if (selectedDate.toDateString() === tomorrow.toDateString()) {
        return "Tomorrow";
      } else {
        return "Selected Date";
      }
    }
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>{getTitle()}</Text>
          
          {/* Date Information - Always show */}
          <View style={[
            styles.dateInfo,
            dateSelectionDisabled && styles.dateInfoDisabled
          ]}>
            <Text style={styles.dateDisplay}>
              {formatDate(selectedDate)}
            </Text>
            <Text style={styles.dateStatus}>
              {getDateStatus()}
            </Text>
          </View>

          {/* Date Selection - Only show if not disabled */}
          {!dateSelectionDisabled && (
            <View style={styles.dateSection}>
              <Text style={styles.sectionLabel}>Adjust Date</Text>
              <View style={styles.dateControls}>
                <TouchableOpacity 
                  onPress={() => handleDateChange(-1)} 
                  style={styles.navButton}
                >
                  <Text style={styles.navButtonText}>←</Text>
                </TouchableOpacity>
                <View style={styles.dateNavInfo}>
                  <Text style={styles.dateNavLabel}>Previous Day</Text>
                  <Text style={styles.dateNavLabel}>Next Day</Text>
                </View>
                <TouchableOpacity 
                  onPress={() => handleDateChange(1)} 
                  style={styles.navButton}
                >
                  <Text style={styles.navButtonText}>→</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* Time Selection */}
          <View style={styles.timeSection}>
            <Text style={styles.sectionLabel}>Set Time</Text>
            <View style={styles.timeControls}>
              {/* Hours */}
              <View style={styles.timeColumn}>
                <Text style={styles.timeLabel}>Hour</Text>
                <View style={styles.timeSelector}>
                  <TouchableOpacity 
                    onPress={() => setSelectedHours(h => (h + 1) % 24)}
                    style={styles.timeNavButton}
                  >
                    <Text style={styles.timeNavButtonText}>↑</Text>
                  </TouchableOpacity>
                  <Text style={styles.timeDisplay}>{hours.toString().padStart(2, '0')}</Text>
                  <TouchableOpacity 
                    onPress={() => setSelectedHours(h => (h - 1 + 24) % 24)}
                    style={styles.timeNavButton}
                  >
                    <Text style={styles.timeNavButtonText}>↓</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Minutes */}
              <View style={styles.timeColumn}>
                <Text style={styles.timeLabel}>Minute</Text>
                <View style={styles.timeSelector}>
                  <TouchableOpacity 
                    onPress={() => setSelectedMinutes(m => (m + 1) % 60)}
                    style={styles.timeNavButton}
                  >
                    <Text style={styles.timeNavButtonText}>↑</Text>
                  </TouchableOpacity>
                  <Text style={styles.timeDisplay}>{selectedMinutes.toString().padStart(2, '0')}</Text>
                  <TouchableOpacity 
                    onPress={() => setSelectedMinutes(m => (m - 1 + 60) % 60)}
                    style={styles.timeNavButton}
                  >
                    <Text style={styles.timeNavButtonText}>↓</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* AM/PM */}
              <View style={styles.timeColumn}>
                <Text style={styles.timeLabel}>AM/PM</Text>
                <View style={styles.amPmSelector}>
                  <TouchableOpacity 
                    onPress={() => setSelectedAmPm('AM')}
                    style={[
                      styles.amPmButton,
                      selectedAmPm === 'AM' && styles.amPmButtonActive
                    ]}
                  >
                    <Text style={[
                      styles.amPmButtonText,
                      selectedAmPm === 'AM' && styles.amPmButtonTextActive
                    ]}>AM</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    onPress={() => setSelectedAmPm('PM')}
                    style={[
                      styles.amPmButton,
                      selectedAmPm === 'PM' && styles.amPmButtonActive
                    ]}
                  >
                    <Text style={[
                      styles.amPmButtonText,
                      selectedAmPm === 'PM' && styles.amPmButtonTextActive
                    ]}>PM</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>

          {/* Preview Section */}
          <View style={styles.previewSection}>
            <Text style={styles.previewLabel}>Selected Time</Text>
            <Text style={styles.previewTime}>
              {formatTime(selectedDate)}
            </Text>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionContainer}>
            <TouchableOpacity onPress={onClose} style={styles.cancelActionButton}>
              <Text style={styles.cancelActionButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleConfirm} style={styles.confirmActionButton}>
              <Text style={styles.confirmActionButtonText}>Confirm</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  container: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    maxHeight: '80%',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  dateInfo: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  dateInfoDisabled: {
    backgroundColor: '#e9ecef',
    borderColor: '#6c757d',
  },
  dateDisplay: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginBottom: 4,
  },
  dateStatus: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
    textAlign: 'center',
  },
  dateSection: {
    marginBottom: 24,
  },
  timeSection: {
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: '#333',
    textAlign: 'center',
  },
  dateControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  navButton: {
    padding: 12,
    backgroundColor: '#007AFF',
    borderRadius: 8,
    minWidth: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  dateNavInfo: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  dateNavLabel: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  timeControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-start',
  },
  timeColumn: {
    alignItems: 'center',
    flex: 1,
  },
  timeLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
    textAlign: 'center',
  },
  timeSelector: {
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 8,
    minWidth: 70,
  },
  timeNavButton: {
    padding: 8,
    backgroundColor: '#fff',
    borderRadius: 8,
    margin: 2,
    minWidth: 44,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  timeNavButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  timeDisplay: {
    fontSize: 20,
    fontWeight: '700',
    color: '#007AFF',
    marginVertical: 6,
    minWidth: 44,
    textAlign: 'center',
  },
  amPmSelector: {
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 8,
    minWidth: 70,
  },
  amPmButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    borderRadius: 8,
    minWidth: 50,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  amPmButtonActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  amPmButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  amPmButtonTextActive: {
    color: '#fff',
  },
  previewSection: {
    backgroundColor: '#e7f3ff',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  previewLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
    marginBottom: 4,
  },
  previewTime: {
    fontSize: 24,
    fontWeight: '700',
    color: '#007AFF',
  },
  actionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  cancelActionButton: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  cancelActionButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  confirmActionButton: {
    flex: 1,
    padding: 16,
    backgroundColor: '#007AFF',
    borderRadius: 12,
    alignItems: 'center',
  },
  confirmActionButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});

export default CustomDatePicker;