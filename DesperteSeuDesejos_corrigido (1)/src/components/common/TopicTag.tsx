import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../constants/colors';
import { TYPOGRAPHY } from '../../constants/typography';

interface TopicTagProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}

const TopicTag: React.FC<TopicTagProps> = ({ label, selected = false, onPress }) => {
  return (
    <View
      style={[
        styles.container,
        selected && styles.selected,
      ]}
      onTouchEnd={onPress}
    >
      <Text style={[styles.label, selected && styles.selectedLabel]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.background,
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  selected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  label: {
    fontSize: TYPOGRAPHY.fontSize.small,
    color: COLORS.text.primary,
  },
  selectedLabel: {
    color: COLORS.card,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
  },
});

export default TopicTag;
