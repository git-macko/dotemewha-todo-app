import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { CardProps } from '../../constants/types';

const ProgressCard: React.FC<CardProps> = ({
  title,
  progression,
  completed,
  total,
  color = '#007AFF',
}) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.progressContainer}>
        <View style={styles.progressBackground}>
          <View 
            style={[
              styles.progressFill, 
              { width: `${progression}%`, backgroundColor: color }
            ]} 
          />
        </View>
        <Text style={styles.progressText}>{progression}%</Text>
      </View>
      <Text style={styles.completedText}>
        Completed {completed} out of {total}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    margin: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressBackground: {
    flex: 1,
    height: 8,
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    marginRight: 12,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  completedText: {
    fontSize: 14,
    color: '#666',
  },
});

export default ProgressCard;