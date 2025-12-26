import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { COLORS } from '../../constants/colors';
import { TYPOGRAPHY } from '../../constants/typography';
import Header from '../../components/common/Header';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

const PremiumScreen = ({ navigation }) => {
  const handleSubscribe = () => {
    // Lógica para iniciar o processo de assinatura
    // Em um app real, isso abriria uma tela de pagamento
    alert('Funcionalidade de pagamento seria implementada aqui');
  };

  return (
    <View style={styles.container}>
      <Header title="Premium" subtitle="Desbloqueie recursos exclusivos" />
      
      <ScrollView style={styles.content} contentContainerStyle={styles.scrollContent}>
        <View style={styles.heroSection}>
          <Text style={styles.heroTitle}>Eleve sua experiência</Text>
          <Text style={styles.heroSubtitle}>
            Desbloqueie todos os recursos premium e aproveite o aplicativo sem limitações
          </Text>
        </View>
        
        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>Recursos Premium</Text>
          
          <Card
            title="Conteúdo Exclusivo"
            content="Acesse fantasias, posições e desafios exclusivos disponíveis apenas para assinantes premium."
            variant="elevated"
          />
          
          <Card
            title="Sem Anúncios"
            content="Desfrute de uma experiência sem interrupções, livre de anúncios e distrações."
            variant="elevated"
          />
          
          <Card
            title="Personalização Avançada"
            content="Personalize completamente sua experiência com temas, filtros avançados e preferências detalhadas."
            variant="elevated"
          />
          
          <Card
            title="Modo Casal"
            content="Conecte-se com seu parceiro para descobrir automaticamente fantasias compatíveis e criar experiências personalizadas."
            variant="elevated"
          />
        </View>
        
        <View style={styles.pricingSection}>
          <Text style={styles.sectionTitle}>Planos de Assinatura</Text>
          
          <TouchableOpacity 
            style={[styles.pricingCard, styles.recommendedCard]}
            onPress={handleSubscribe}
          >
            <View style={styles.recommendedBadge}>
              <Text style={styles.recommendedText}>Recomendado</Text>
            </View>
            <Text style={styles.pricingTitle}>Anual</Text>
            <Text style={styles.pricingPrice}>R$ 99,90</Text>
            <Text style={styles.pricingSaving}>Economize 50%</Text>
            <Text style={styles.pricingDescription}>
              Acesso a todos os recursos premium por 12 meses
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.pricingCard}
            onPress={handleSubscribe}
          >
            <Text style={styles.pricingTitle}>Mensal</Text>
            <Text style={styles.pricingPrice}>R$ 14,90</Text>
            <Text style={styles.pricingDescription}>
              Acesso a todos os recursos premium por 1 mês
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      
      <View style={styles.footer}>
        <Button
          title="Assinar Premium"
          onPress={handleSubscribe}
          variant="primary"
          fullWidth
        />
        
        <TouchableOpacity style={styles.termsButton}>
          <Text style={styles.termsText}>
            Ao assinar, você concorda com nossos Termos de Serviço e Política de Privacidade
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
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  heroTitle: {
    fontSize: TYPOGRAPHY.fontSize.xxlarge,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.primary,
    marginBottom: 8,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: TYPOGRAPHY.fontSize.medium,
    color: COLORS.text.secondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.fontSize.xlarge,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.text.primary,
    marginBottom: 16,
  },
  featuresSection: {
    marginBottom: 32,
  },
  pricingSection: {
    marginBottom: 32,
  },
  pricingCard: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  recommendedCard: {
    borderColor: COLORS.primary,
    borderWidth: 2,
  },
  recommendedBadge: {
    position: 'absolute',
    top: -12,
    right: 16,
    backgroundColor: COLORS.primary,
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 16,
  },
  recommendedText: {
    color: COLORS.card,
    fontSize: TYPOGRAPHY.fontSize.small,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
  },
  pricingTitle: {
    fontSize: TYPOGRAPHY.fontSize.large,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.text.primary,
    marginBottom: 8,
  },
  pricingPrice: {
    fontSize: TYPOGRAPHY.fontSize.xxlarge,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.primary,
    marginBottom: 4,
  },
  pricingSaving: {
    fontSize: TYPOGRAPHY.fontSize.medium,
    color: COLORS.success,
    marginBottom: 12,
  },
  pricingDescription: {
    fontSize: TYPOGRAPHY.fontSize.medium,
    color: COLORS.text.secondary,
    lineHeight: 22,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: COLORS.card,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  termsButton: {
    marginTop: 12,
    alignItems: 'center',
  },
  termsText: {
    fontSize: TYPOGRAPHY.fontSize.small,
    color: COLORS.text.secondary,
    textAlign: 'center',
  },
});

export default PremiumScreen;
