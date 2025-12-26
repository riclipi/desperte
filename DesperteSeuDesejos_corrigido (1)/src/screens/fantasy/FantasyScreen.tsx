import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { COLORS } from '../../constants/colors';
import { TYPOGRAPHY } from '../../constants/typography';
import Header from '../../components/common/Header';
import FantasyCard from '../../components/fantasy/FantasyCard';
import { useUserPreferences } from '../../context/UserPreferencesContext';
import { filterFantasiesByTabuTopics } from '../../utils/filters';

// Dados de exemplo - seriam carregados de uma API em um app real
import { FANTASIES } from '../../constants/data';

const FantasyScreen = ({ navigation }) => {
  const { tabuTopics, addFeedback, addMatch } = useUserPreferences();
  const [currentFantasyIndex, setCurrentFantasyIndex] = useState(0);
  const [filteredFantasies, setFilteredFantasies] = useState([]);
  const [showMatchAnimation, setShowMatchAnimation] = useState(false);

  useEffect(() => {
    // Filtrar fantasias com base nos tópicos tabu do usuário
    const filtered = filterFantasiesByTabuTopics(FANTASIES, tabuTopics);
    setFilteredFantasies(filtered);
  }, [tabuTopics]);

  const handleLike = (id) => {
    addFeedback(id, 'like');
    
    // Simular um match com 30% de chance
    if (Math.random() < 0.3) {
      addMatch(id);
      setShowMatchAnimation(true);
      
      // Esconder a animação após 3 segundos
      setTimeout(() => {
        setShowMatchAnimation(false);
      }, 3000);
    }
    
    // Avançar para a próxima fantasia
    if (currentFantasyIndex < filteredFantasies.length - 1) {
      setCurrentFantasyIndex(currentFantasyIndex + 1);
    }
  };

  const handleDislike = (id) => {
    addFeedback(id, 'dislike');
    
    // Avançar para a próxima fantasia
    if (currentFantasyIndex < filteredFantasies.length - 1) {
      setCurrentFantasyIndex(currentFantasyIndex + 1);
    }
  };

  const renderCurrentFantasy = () => {
    if (filteredFantasies.length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            Não há mais fantasias disponíveis no momento.
            Volte mais tarde para descobrir novas fantasias!
          </Text>
        </View>
      );
    }

    if (currentFantasyIndex >= filteredFantasies.length) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            Você já viu todas as fantasias disponíveis.
            Volte mais tarde para descobrir novas fantasias!
          </Text>
        </View>
      );
    }

    const fantasy = filteredFantasies[currentFantasyIndex];
    
    return (
      <FantasyCard
        id={fantasy.id}
        title={fantasy.title}
        description={fantasy.description}
        imageUrl={fantasy.imageUrl}
        tags={fantasy.tags}
        onLike={() => handleLike(fantasy.id)}
        onDislike={() => handleDislike(fantasy.id)}
      />
    );
  };

  return (
    <View style={styles.container}>
      <Header title="Fantasias" subtitle="Descubra novas experiências" />
      
      <View style={styles.content}>
        {renderCurrentFantasy()}
      </View>
      
      {showMatchAnimation && (
        <View style={styles.matchOverlay}>
          <Text style={styles.matchText}>Match!</Text>
          <Text style={styles.matchSubtext}>
            Vocês têm uma fantasia em comum!
            Confira na tela inicial.
          </Text>
        </View>
      )}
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    padding: 20,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: TYPOGRAPHY.fontSize.large,
    color: COLORS.text.secondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  matchOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  matchText: {
    fontSize: TYPOGRAPHY.fontSize.xxlarge * 2,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.success,
    marginBottom: 20,
  },
  matchSubtext: {
    fontSize: TYPOGRAPHY.fontSize.large,
    color: COLORS.card,
    textAlign: 'center',
    lineHeight: 28,
    paddingHorizontal: 40,
  },
});

export default FantasyScreen;
