import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { COLORS } from '../../constants/colors';
import { TYPOGRAPHY } from '../../constants/typography';
import TopicTag from '../common/TopicTag';

interface TopicSelectorProps {
  availableTopics: string[];
  selectedTopics: string[];
  onTopicToggle: (topic: string) => void;
  title?: string;
  description?: string;
}

const TopicSelector: React.FC<TopicSelectorProps> = ({
  availableTopics,
  selectedTopics,
  onTopicToggle,
  title = 'Selecione seus tópicos',
  description = 'Escolha os tópicos que mais interessam a você',
}) => {
  return (
    <View style={styles.container}>
      {title && <Text style={styles.title}>{title}</Text>}
      {description && <Text style={styles.description}>{description}</Text>}
      
      <ScrollView 
        contentContainerStyle={styles.topicsContainer}
        showsVerticalScrollIndicator={false}
      >
        {availableTopics.map((topic, index) => (
          <TopicTag
            key={index}
            label={topic}
            selected={selectedTopics.includes(topic)}
            onPress={() => onTopicToggle(topic)}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: TYPOGRAPHY.fontSize.xlarge,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.text.primary,
    marginBottom: 8,
  },
  description: {
    fontSize: TYPOGRAPHY.fontSize.medium,
    color: COLORS.text.secondary,
    marginBottom: 24,
  },
  topicsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
});

export default TopicSelector;
