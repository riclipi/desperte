import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { COLORS } from '../../constants/colors';
import { TYPOGRAPHY } from '../../constants/typography';
import Button from '../../components/common/Button';
import TopicSelector from '../../components/onboarding/TopicSelector';
import { useUserPreferences } from '../../context/UserPreferencesContext';
import { APP_CONSTANTS } from '../../constants/app-constants';

const TopicPreferencesScreen = ({ navigation }) => {
  const { tabuTopics, setTabuTopics } = useUserPreferences();
  const [selectedTopics, setSelectedTopics] = React.useState<string[]>(tabuTopics);

  const handleTopicToggle = (topic: string) => {
    setSelectedTopics(prev => 
      prev.includes(topic)
        ? prev.filter(t => t !== topic)
        : [...prev, topic]
    );
  };

  const handleContinue = () => {
    setTabuTopics(selectedTopics);
    navigation.navigate('RegisterLogin');
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Personalize sua experiência</Text>
        <Text style={styles.subtitle}>
          Selecione os tópicos que você considera tabu ou que não deseja ver no aplicativo.
          Isso nos ajudará a personalizar sua experiência.
        </Text>
        
        <TopicSelector
          availableTopics={APP_CONSTANTS.AVAILABLE_TOPICS}
          selectedTopics={selectedTopics}
          onTopicToggle={handleTopicToggle}
          title="Tópicos tabu"
          description="Selecione os tópicos que você não deseja ver"
        />
      </ScrollView>
      
      <View style={styles.footer}>
        <Button
          title="Continuar"
          onPress={handleContinue}
          variant="primary"
          fullWidth
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  title: {
    fontSize: TYPOGRAPHY.fontSize.xxlarge,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.text.primary,
    marginBottom: 16,
  },
  subtitle: {
    fontSize: TYPOGRAPHY.fontSize.medium,
    color: COLORS.text.secondary,
    marginBottom: 32,
    lineHeight: 24,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: COLORS.card,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
});

export default TopicPreferencesScreen;
