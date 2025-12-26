import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { COLORS } from '../../constants/colors';
import { TYPOGRAPHY } from '../../constants/typography';
import Header from '../../components/common/Header';
import Card from '../../components/common/Card';
import { useUserPreferences } from '../../context/UserPreferencesContext';

// Dados de exemplo - seriam carregados de uma API em um app real
const POSITIONS = [
  {
    id: 'position1',
    title: 'Posição Clássica',
    description: 'A posição mais tradicional, com o parceiro por cima. Ideal para conexão visual e intimidade.',
    difficulty: 'Fácil',
    tags: ['romântico', 'íntimo', 'clássico'],
  },
  {
    id: 'position2',
    title: 'De Lado',
    description: 'Ambos os parceiros deitados de lado. Perfeito para momentos relaxantes e maior duração.',
    difficulty: 'Fácil',
    tags: ['relaxante', 'íntimo', 'confortável'],
  },
  {
    id: 'position3',
    title: 'Sentado',
    description: 'Um parceiro sentado com o outro no colo. Permite controle de ritmo e profundidade.',
    difficulty: 'Médio',
    tags: ['intenso', 'íntimo', 'controle'],
  },
  {
    id: 'position4',
    title: 'De Pé',
    description: 'Ambos os parceiros em pé. Ideal para momentos espontâneos e lugares diferentes.',
    difficulty: 'Difícil',
    tags: ['intenso', 'aventureiro', 'desafiador'],
  },
  {
    id: 'position5',
    title: 'Invertido',
    description: 'Posição onde os parceiros ficam em direções opostas. Oferece novas sensações.',
    difficulty: 'Difícil',
    tags: ['aventureiro', 'experimental', 'avançado'],
  },
];

const KamaSutraScreen = () => {
  const { tabuTopics } = useUserPreferences();
  const [selectedPosition, setSelectedPosition] = useState(null);
  const [filter, setFilter] = useState('all'); // 'all', 'easy', 'medium', 'hard'

  const filterPositions = () => {
    // Primeiro filtra por tópicos tabu
    let filtered = POSITIONS.filter(position => {
      return !position.tags.some(tag => tabuTopics.includes(tag));
    });
    
    // Depois filtra por dificuldade
    if (filter !== 'all') {
      const difficultyMap = {
        'easy': 'Fácil',
        'medium': 'Médio',
        'hard': 'Difícil'
      };
      
      filtered = filtered.filter(position => position.difficulty === difficultyMap[filter]);
    }
    
    return filtered;
  };

  const handleSelectPosition = (position) => {
    setSelectedPosition(position);
  };

  const handleBack = () => {
    setSelectedPosition(null);
  };

  const renderPositionsList = () => {
    const filteredPositions = filterPositions();
    
    if (filteredPositions.length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            Não há posições disponíveis com os filtros atuais.
            Tente ajustar suas preferências ou filtros.
          </Text>
        </View>
      );
    }
    
    return (
      <ScrollView contentContainerStyle={styles.positionsContainer}>
        {filteredPositions.map((position, index) => (
          <TouchableOpacity
            key={position.id}
            style={styles.positionItem}
            onPress={() => handleSelectPosition(position)}
          >
            <Card
              title={position.title}
              content={`Dificuldade: ${position.difficulty}`}
              variant="elevated"
            />
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  };

  const renderPositionDetail = () => {
    if (!selectedPosition) return null;
    
    return (
      <View style={styles.detailContainer}>
        <ScrollView contentContainerStyle={styles.detailContent}>
          <Text style={styles.detailTitle}>{selectedPosition.title}</Text>
          
          <View style={styles.imagePlaceholder}>
            {/* Placeholder para imagem - seria substituída por imagem real */}
            <Text style={styles.imagePlaceholderText}>Ilustração</Text>
          </View>
          
          <Text style={styles.detailDescription}>{selectedPosition.description}</Text>
          
          <View style={styles.detailInfoContainer}>
            <View style={styles.detailInfoItem}>
              <Text style={styles.detailInfoLabel}>Dificuldade:</Text>
              <Text style={styles.detailInfoValue}>{selectedPosition.difficulty}</Text>
            </View>
            
            <View style={styles.detailInfoItem}>
              <Text style={styles.detailInfoLabel}>Tags:</Text>
              <View style={styles.tagsContainer}>
                {selectedPosition.tags.map((tag, index) => (
                  <View key={index} style={styles.tag}>
                    <Text style={styles.tagText}>{tag}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
          
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Text style={styles.backButtonText}>Voltar para a lista</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Header title="Kama Sutra" subtitle="Explore posições e técnicas" />
      
      {!selectedPosition ? (
        <>
          <View style={styles.filtersContainer}>
            <TouchableOpacity
              style={[styles.filterButton, filter === 'all' && styles.activeFilter]}
              onPress={() => setFilter('all')}
            >
              <Text style={styles.filterText}>Todas</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.filterButton, filter === 'easy' && styles.activeFilter]}
              onPress={() => setFilter('easy')}
            >
              <Text style={styles.filterText}>Fácil</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.filterButton, filter === 'medium' && styles.activeFilter]}
              onPress={() => setFilter('medium')}
            >
              <Text style={styles.filterText}>Médio</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.filterButton, filter === 'hard' && styles.activeFilter]}
              onPress={() => setFilter('hard')}
            >
              <Text style={styles.filterText}>Difícil</Text>
            </TouchableOpacity>
          </View>
          
          {renderPositionsList()}
        </>
      ) : (
        renderPositionDetail()
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  filtersContainer: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  filterButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginRight: 8,
    backgroundColor: COLORS.card,
  },
  activeFilter: {
    backgroundColor: COLORS.primary,
  },
  filterText: {
    fontSize: TYPOGRAPHY.fontSize.small,
    color: COLORS.text.primary,
  },
  positionsContainer: {
    padding: 16,
  },
  positionItem: {
    marginBottom: 16,
  },
  emptyContainer: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  emptyText: {
    fontSize: TYPOGRAPHY.fontSize.medium,
    color: COLORS.text.secondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  detailContainer: {
    flex: 1,
  },
  detailContent: {
    padding: 16,
  },
  detailTitle: {
    fontSize: TYPOGRAPHY.fontSize.xxlarge,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.text.primary,
    marginBottom: 16,
  },
  imagePlaceholder: {
    width: '100%',
    height: 200,
    backgroundColor: COLORS.border,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  imagePlaceholderText: {
    fontSize: TYPOGRAPHY.fontSize.large,
    color: COLORS.text.secondary,
  },
  detailDescription: {
    fontSize: TYPOGRAPHY.fontSize.medium,
    color: COLORS.text.primary,
    lineHeight: 24,
    marginBottom: 24,
  },
  detailInfoContainer: {
    marginBottom: 24,
  },
  detailInfoItem: {
    marginBottom: 16,
  },
  detailInfoLabel: {
    fontSize: TYPOGRAPHY.fontSize.medium,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.text.primary,
    marginBottom: 8,
  },
  detailInfoValue: {
    fontSize: TYPOGRAPHY.fontSize.medium,
    color: COLORS.text.secondary,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    backgroundColor: COLORS.background,
    borderRadius: 16,
    paddingVertical: 4,
    paddingHorizontal: 12,
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: {
    fontSize: TYPOGRAPHY.fontSize.small,
    color: COLORS.text.secondary,
  },
  backButton: {
    alignItems: 'center',
    padding: 16,
  },
  backButtonText: {
    fontSize: TYPOGRAPHY.fontSize.medium,
    color: COLORS.primary,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
  },
});

export default KamaSutraScreen;
