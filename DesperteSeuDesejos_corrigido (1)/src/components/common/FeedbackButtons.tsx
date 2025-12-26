import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../../constants/colors';

interface FeedbackButtonsProps {
  onLike: () => void;
  onDislike: () => void;
}

const FeedbackButtons: React.FC<FeedbackButtonsProps> = ({ onLike, onDislike }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, styles.dislikeButton]}
        onPress={onDislike}
      >
        <View style={styles.dislikeIcon} />
      </TouchableOpacity>
      
      <TouchableOpacity
        style={[styles.button, styles.likeButton]}
        onPress={onLike}
      >
        <View style={styles.likeIcon} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 20,
    marginTop: 20,
  },
  button: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  likeButton: {
    backgroundColor: COLORS.success,
  },
  dislikeButton: {
    backgroundColor: COLORS.error,
  },
  likeIcon: {
    width: 24,
    height: 24,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: 'white',
    transform: [{ rotate: '-45deg' }],
  },
  dislikeIcon: {
    width: 24,
    height: 2,
    backgroundColor: 'white',
  },
});

export default FeedbackButtons;
