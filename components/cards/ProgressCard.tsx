import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { CardProps } from '../../constants/types';
import { colors } from '@/hooks/ThemeColors';

const ProgressCard: React.FC<CardProps> = ({
  title,
  progression,
  completed,
  total,
  color = colors.DailyRoutineProgression,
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
    backgroundColor: colors.component,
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
    color: colors.text,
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
    backgroundColor: colors.bar,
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
    color: colors.subtext,
  },
  completedText: {
    fontSize: 14,
    color: colors.subtext,
  },
});

export default ProgressCard;