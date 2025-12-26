import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { COLORS } from '../../constants/colors';
import { TYPOGRAPHY } from '../../constants/typography';
import Button from '../../components/common/Button';

const TestReport = ({ route, navigation }) => {
  const { results } = route.params || {
    results: {
      componentsLoaded: true,
      navigationWorking: true,
      storageWorking: true,
      uiRendering: true,
    }
  };

  const allTestsPassed = Object.values(results).every(Boolean);

  const handleGoBack = () => {
    navigation.goBack();
  };

  const handleGoHome = () => {
    navigation.navigate('MainTabs');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Relatório de Testes</Text>
      
      <View style={[
        styles.statusBanner,
        allTestsPassed ? styles.successBanner : styles.errorBanner
      ]}>
        <Text style={styles.statusText}>
          {allTestsPassed 
            ? "Todos os testes passaram com sucesso!" 
            : "Alguns testes falharam. Verifique os detalhes abaixo."}
        </Text>
      </View>
      
      <ScrollView style={styles.content}>
        <View style={styles.resultSection}>
          <Text style={styles.sectionTitle}>Carregamento de Componentes</Text>
          <Text style={styles.sectionStatus}>
            Status: {results.componentsLoaded ? "Sucesso ✓" : "Falha ✗"}
          </Text>
          <Text style={styles.sectionDescription}>
            Verifica se todos os componentes da interface do usuário estão carregando corretamente.
          </Text>
        </View>
        
        <View style={styles.resultSection}>
          <Text style={styles.sectionTitle}>Navegação</Text>
          <Text style={styles.sectionStatus}>
            Status: {results.navigationWorking ? "Sucesso ✓" : "Falha ✗"}
          </Text>
          <Text style={styles.sectionDescription}>
            Verifica se a navegação entre telas está funcionando corretamente.
          </Text>
        </View>
        
        <View style={styles.resultSection}>
          <Text style={styles.sectionTitle}>Armazenamento Local</Text>
          <Text style={styles.sectionStatus}>
            Status: {results.storageWorking ? "Sucesso ✓" : "Falha ✗"}
          </Text>
          <Text style={styles.sectionDescription}>
            Verifica se o aplicativo consegue salvar e recuperar dados localmente.
          </Text>
        </View>
        
        <View style={styles.resultSection}>
          <Text style={styles.sectionTitle}>Renderização de UI</Text>
          <Text style={styles.sectionStatus}>
            Status: {results.uiRendering ? "Sucesso ✓" : "Falha ✗"}
          </Text>
          <Text style={styles.sectionDescription}>
            Verifica se a interface do usuário está sendo renderizada corretamente.
          </Text>
        </View>
        
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>Informações do Dispositivo</Text>
          <Text style={styles.infoItem}>Plataforma: React Native</Text>
          <Text style={styles.infoItem}>Versão do App: 1.0.0</Text>
        </View>
      </ScrollView>
      
      <View style={styles.footer}>
        <Button
          title="Voltar"
          onPress={handleGoBack}
          variant="tertiary"
        />
        
        <Button
          title="Ir para Home"
          onPress={handleGoHome}
          variant="primary"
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
  title: {
    fontSize: TYPOGRAPHY.fontSize.xxlarge,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.text.primary,
    padding: 20,
  },
  statusBanner: {
    padding: 16,
    alignItems: 'center',
  },
  successBanner: {
    backgroundColor: COLORS.success,
  },
  errorBanner: {
    backgroundColor: COLORS.error,
  },
  statusText: {
    fontSize: TYPOGRAPHY.fontSize.large,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.card,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  resultSection: {
    marginBottom: 24,
    backgroundColor: COLORS.card,
    borderRadius: 8,
    padding: 16,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.fontSize.large,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.text.primary,
    marginBottom: 8,
  },
  sectionStatus: {
    fontSize: TYPOGRAPHY.fontSize.medium,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: TYPOGRAPHY.fontSize.medium,
    color: COLORS.text.secondary,
    lineHeight: 22,
  },
  infoSection: {
    marginBottom: 24,
    backgroundColor: COLORS.card,
    borderRadius: 8,
    padding: 16,
  },
  infoTitle: {
    fontSize: TYPOGRAPHY.fontSize.large,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.text.primary,
    marginBottom: 16,
  },
  infoItem: {
    fontSize: TYPOGRAPHY.fontSize.medium,
    color: COLORS.text.secondary,
    marginBottom: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.card,
  },
});

export default TestReport;
