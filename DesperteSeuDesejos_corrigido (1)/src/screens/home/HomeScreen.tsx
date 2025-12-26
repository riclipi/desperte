import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { COLORS } from '../../constants/colors';
import { TYPOGRAPHY } from '../../constants/typography';
import Header from '../../components/common/Header';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { useUserPreferences } from '../../context/UserPreferencesContext';

const HomeScreen = ({ navigation }) => {
  const { matches } = useUserPreferences();

  const navigateToFantasy = () => {
    navigation.navigate('Fantasy');
  };

  const navigateToTruthDare = () => {
    navigation.navigate('TruthDare');
  };

  const navigateToKamaSutra = () => {
    navigation.navigate('KamaSutra');
  };

  const navigateToPremium = () => {
    navigation.navigate('Premium');
  };

  return (
    <View style={styles.container}>
      <Header title="Desperte Seus Desejos" subtitle="Explore sua intimidade" />
      
      <ScrollView style={styles.content} contentContainerStyle={styles.scrollContent}>
        {/* Seção de Matches */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Seus Matches</Text>
          
          {matches.length > 0 ? (
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.matchesContainer}
            >
              {matches.map((matchId, index) => (
                <TouchableOpacity key={index} style={styles.matchItem}>
                  <View style={styles.matchAvatar} />
                  <Text style={styles.matchName}>Match {index + 1}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          ) : (
            <Text style={styles.emptyText}>
              Você ainda não tem matches. Explore a seção de Fantasias para encontrar compatibilidades!
            </Text>
          )}
          
          <Button
            title="Explorar Fantasias"
            onPress={navigateToFantasy}
            variant="primary"
            fullWidth
          />
        </View>
        
        {/* Seção de Atividades */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Atividades</Text>
          
          <Card
            title="Verdade ou Desafio"
            content="Jogue com seu parceiro e descubra segredos ou aceite desafios ousados."
            onPress={navigateToTruthDare}
            variant="elevated"
          />
          
          <Card
            title="Kama Sutra"
            content="Explore posições e técnicas para apimentar sua vida íntima."
            onPress={navigateToKamaSutra}
            variant="elevated"
          />
        </View>
        
        {/* Seção Premium */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Premium</Text>
          
          <Card
            title="Desbloqueie Recursos Premium"
            content="Acesse conteúdo exclusivo, remova anúncios e desbloqueie todas as funcionalidades."
            onPress={navigateToPremium}
            variant="outlined"
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.fontSize.xlarge,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.text.primary,
    marginBottom: 16,
  },
  matchesContainer: {
    paddingBottom: 16,
  },
  matchItem: {
    alignItems: 'center',
    marginRight: 16,
    width: 80,
  },
  matchAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.primary,
    marginBottom: 8,
  },
  matchName: {
    fontSize: TYPOGRAPHY.fontSize.small,
    color: COLORS.text.primary,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: TYPOGRAPHY.fontSize.medium,
    color: COLORS.text.secondary,
    marginBottom: 16,
    lineHeight: 22,
  },
});

export default HomeScreen;
