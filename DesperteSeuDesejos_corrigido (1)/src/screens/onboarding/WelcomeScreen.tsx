import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { COLORS } from '../../constants/colors';
import { TYPOGRAPHY } from '../../constants/typography';
import Button from '../../components/common/Button';

const WelcomeScreen = ({ navigation }) => {
  const handleGetStarted = () => {
    navigation.navigate('TopicPreferences');
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Desperte Seus Desejos</Text>
        <Text style={styles.subtitle}>
          Explore suas fantasias, descubra novas experiências e conecte-se com seu parceiro de forma mais íntima.
        </Text>
        
        <View style={styles.imageContainer}>
          {/* Placeholder para imagem - será substituída por imagem real */}
          <View style={styles.imagePlaceholder} />
        </View>
        
        <Text style={styles.description}>
          Este aplicativo foi desenvolvido para ajudar casais a explorarem sua intimidade de forma saudável e consensual.
          Descubra fantasias compatíveis, jogos divertidos e dicas para apimentar seu relacionamento.
        </Text>
      </View>
      
      <View style={styles.footer}>
        <Button
          title="Começar"
          onPress={handleGetStarted}
          variant="primary"
          fullWidth
        />
        
        <TouchableOpacity style={styles.termsButton}>
          <Text style={styles.termsText}>
            Ao continuar, você concorda com nossos Termos de Uso e Política de Privacidade
          </Text>
        </TouchableOpacity>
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
  title: {
    fontSize: TYPOGRAPHY.fontSize.xxlarge,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.primary,
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: TYPOGRAPHY.fontSize.large,
    color: COLORS.text.primary,
    marginBottom: 32,
    textAlign: 'center',
    lineHeight: 28,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  imagePlaceholder: {
    width: 200,
    height: 200,
    backgroundColor: COLORS.border,
    borderRadius: 100,
  },
  description: {
    fontSize: TYPOGRAPHY.fontSize.medium,
    color: COLORS.text.secondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  footer: {
    padding: 20,
    backgroundColor: COLORS.card,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  termsButton: {
    marginTop: 16,
    alignItems: 'center',
  },
  termsText: {
    fontSize: TYPOGRAPHY.fontSize.small,
    color: COLORS.text.secondary,
    textAlign: 'center',
  },
});

export default WelcomeScreen;
