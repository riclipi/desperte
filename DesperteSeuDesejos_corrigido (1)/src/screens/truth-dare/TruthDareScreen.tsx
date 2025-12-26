import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from '../../constants/colors';
import { TYPOGRAPHY } from '../../constants/typography';
import Header from '../../components/common/Header';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import { useUserPreferences } from '../../context/UserPreferencesContext';

// Dados de exemplo - seriam carregados de uma API em um app real
const TRUTH_QUESTIONS = [
  "Qual é sua fantasia mais secreta?",
  "Qual parte do corpo do seu parceiro você mais gosta?",
  "Você já fingiu um orgasmo?",
  "Qual foi a coisa mais ousada que você já fez?",
  "Qual posição você mais gosta?",
  "Você já teve um sonho erótico com alguém presente aqui?",
  "Qual é o lugar mais inusitado onde você já fez sexo?",
  "O que te excita instantaneamente?",
  "Qual é seu maior fetiche?",
  "Você já se masturbou pensando em alguém presente aqui?"
];

const DARE_CHALLENGES = [
  "Faça uma massagem sensual no seu parceiro por 2 minutos",
  "Tire uma peça de roupa",
  "Beije o pescoço do seu parceiro por 30 segundos",
  "Descreva em detalhes o que você gostaria de fazer com seu parceiro agora",
  "Imite um orgasmo de forma convincente",
  "Faça uma dança sensual por 1 minuto",
  "Deixe seu parceiro tocar qualquer parte do seu corpo por 30 segundos",
  "Fique vendado por 3 rodadas",
  "Beije seu parceiro da forma mais sensual possível",
  "Deixe seu parceiro dar um gole de bebida em seu umbigo"
];

const TruthDareScreen = () => {
  const { tabuTopics, userPreferences } = useUserPreferences();
  const [currentType, setCurrentType] = useState(null); // 'truth' ou 'dare'
  const [currentItem, setCurrentItem] = useState('');
  const [showContent, setShowContent] = useState(false);

  const filterInappropriateContent = (items) => {
    // Filtragem básica baseada nos tópicos tabu do usuário
    return items.filter(item => {
      const lowerItem = item.toLowerCase();
      return !tabuTopics.some(topic => 
        lowerItem.includes(topic.toLowerCase())
      );
    });
  };

  const getRandomTruth = () => {
    const filteredTruths = filterInappropriateContent(TRUTH_QUESTIONS);
    if (filteredTruths.length === 0) {
      return "Não há perguntas disponíveis com suas preferências atuais.";
    }
    const randomIndex = Math.floor(Math.random() * filteredTruths.length);
    return filteredTruths[randomIndex];
  };

  const getRandomDare = () => {
    const filteredDares = filterInappropriateContent(DARE_CHALLENGES);
    if (filteredDares.length === 0) {
      return "Não há desafios disponíveis com suas preferências atuais.";
    }
    const randomIndex = Math.floor(Math.random() * filteredDares.length);
    return filteredDares[randomIndex];
  };

  const handleTruth = () => {
    setCurrentType('truth');
    setCurrentItem(getRandomTruth());
    setShowContent(true);
  };

  const handleDare = () => {
    setCurrentType('dare');
    setCurrentItem(getRandomDare());
    setShowContent(true);
  };

  const handleNext = () => {
    if (currentType === 'truth') {
      setCurrentItem(getRandomTruth());
    } else {
      setCurrentItem(getRandomDare());
    }
  };

  const handleReset = () => {
    setCurrentType(null);
    setCurrentItem('');
    setShowContent(false);
  };

  return (
    <View style={styles.container}>
      <Header title="Verdade ou Desafio" subtitle="Jogue com seu parceiro" />
      
      <View style={styles.content}>
        {!showContent ? (
          <View style={styles.choiceContainer}>
            <Text style={styles.instruction}>Escolha uma opção:</Text>
            
            <View style={styles.buttonsContainer}>
              <TouchableOpacity 
                style={[styles.choiceButton, styles.truthButton]}
                onPress={handleTruth}
              >
                <Text style={styles.choiceButtonText}>Verdade</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.choiceButton, styles.dareButton]}
                onPress={handleDare}
              >
                <Text style={styles.choiceButtonText}>Desafio</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={styles.resultContainer}>
            <Card
              title={currentType === 'truth' ? 'Verdade' : 'Desafio'}
              variant="elevated"
            >
              <Text style={styles.itemText}>{currentItem}</Text>
            </Card>
            
            <View style={styles.actionsContainer}>
              <Button
                title="Próximo"
                onPress={handleNext}
                variant="primary"
              />
              
              <Button
                title="Voltar"
                onPress={handleReset}
                variant="tertiary"
              />
            </View>
          </View>
        )}
      </View>
      
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Dica: Estabeleça limites claros antes de jogar e respeite sempre o consentimento mútuo.
        </Text>
      </View>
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
    padding: 20,
    justifyContent: 'center',
  },
  choiceContainer: {
    alignItems: 'center',
  },
  instruction: {
    fontSize: TYPOGRAPHY.fontSize.xlarge,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.text.primary,
    marginBottom: 32,
    textAlign: 'center',
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  choiceButton: {
    width: 140,
    height: 140,
    borderRadius: 70,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  truthButton: {
    backgroundColor: COLORS.primary,
  },
  dareButton: {
    backgroundColor: COLORS.secondary,
  },
  choiceButtonText: {
    fontSize: TYPOGRAPHY.fontSize.xlarge,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.card,
  },
  resultContainer: {
    width: '100%',
  },
  itemText: {
    fontSize: TYPOGRAPHY.fontSize.large,
    color: COLORS.text.primary,
    lineHeight: 28,
    textAlign: 'center',
    padding: 16,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  footer: {
    padding: 16,
    backgroundColor: COLORS.card,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  footerText: {
    fontSize: TYPOGRAPHY.fontSize.small,
    color: COLORS.text.secondary,
    textAlign: 'center',
  },
});

export default TruthDareScreen;
