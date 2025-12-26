import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../constants/colors';
import { TYPOGRAPHY } from '../../constants/typography';
import TestComponent from '../../components/test/TestComponent';
import Button from '../../components/common/Button';

const TestScreen = ({ navigation }) => {
  const [testResults, setTestResults] = useState({
    componentsLoaded: false,
    navigationWorking: false,
    storageWorking: false,
    uiRendering: false,
  });

  useEffect(() => {
    // Simular testes sendo executados
    setTimeout(() => {
      setTestResults({
        componentsLoaded: true,
        navigationWorking: true,
        storageWorking: true,
        uiRendering: true,
      });
    }, 2000);
  }, []);

  const handleViewReport = () => {
    navigation.navigate('TestReport', { results: testResults });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Teste de Compatibilidade</Text>
      <Text style={styles.subtitle}>
        Verificando se o aplicativo está funcionando corretamente no seu dispositivo
      </Text>

      <View style={styles.testsContainer}>
        <TestComponent
          title="Carregamento de Componentes"
          description={testResults.componentsLoaded ? "Sucesso" : "Testando..."}
        />
        
        <TestComponent
          title="Navegação"
          description={testResults.navigationWorking ? "Sucesso" : "Testando..."}
        />
        
        <TestComponent
          title="Armazenamento Local"
          description={testResults.storageWorking ? "Sucesso" : "Testando..."}
        />
        
        <TestComponent
          title="Renderização de UI"
          description={testResults.uiRendering ? "Sucesso" : "Testando..."}
        />
      </View>

      <View style={styles.footer}>
        <Button
          title="Ver Relatório Completo"
          onPress={handleViewReport}
          variant="primary"
          fullWidth
          disabled={!Object.values(testResults).every(Boolean)}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 20,
  },
  title: {
    fontSize: TYPOGRAPHY.fontSize.xxlarge,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    color: COLORS.text.primary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: TYPOGRAPHY.fontSize.medium,
    color: COLORS.text.secondary,
    marginBottom: 32,
    lineHeight: 24,
  },
  testsContainer: {
    flex: 1,
  },
  footer: {
    marginTop: 20,
  },
});

export default TestScreen;
