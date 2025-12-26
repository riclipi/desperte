import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { COLORS } from '../../constants/colors';
import { TYPOGRAPHY } from '../../constants/typography';
import Button from '../../components/common/Button';
import { useUserPreferences } from '../../context/UserPreferencesContext';

const RegisterLoginScreen = ({ navigation }) => {
  const { setHasCompletedOnboarding } = useUserPreferences();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = () => {
    // Simulação de login/registro bem-sucedido
    setHasCompletedOnboarding(true);
    // Navegar para a tela principal
  };

  const handleSkip = () => {
    // Permitir que o usuário pule o registro/login
    setHasCompletedOnboarding(true);
    // Navegar para a tela principal
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{isLogin ? 'Entrar' : 'Criar conta'}</Text>
        <Text style={styles.subtitle}>
          {isLogin
            ? 'Entre para sincronizar suas preferências entre dispositivos'
            : 'Crie uma conta para salvar suas preferências'}
        </Text>

        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="seu@email.com"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Senha</Text>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              placeholder="Sua senha"
              secureTextEntry
            />
          </View>

          <Button
            title={isLogin ? 'Entrar' : 'Criar conta'}
            onPress={handleSubmit}
            variant="primary"
            fullWidth
          />

          <TouchableOpacity style={styles.toggleButton} onPress={toggleMode}>
            <Text style={styles.toggleText}>
              {isLogin ? 'Não tem uma conta? Crie agora' : 'Já tem uma conta? Entre'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.footer}>
        <Button
          title="Pular por enquanto"
          onPress={handleSkip}
          variant="tertiary"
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
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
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
  form: {
    width: '100%',
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: TYPOGRAPHY.fontSize.medium,
    color: COLORS.text.primary,
    marginBottom: 8,
  },
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    padding: 12,
    fontSize: TYPOGRAPHY.fontSize.medium,
    color: COLORS.text.primary,
  },
  toggleButton: {
    marginTop: 16,
    alignItems: 'center',
  },
  toggleText: {
    fontSize: TYPOGRAPHY.fontSize.medium,
    color: COLORS.primary,
  },
  footer: {
    padding: 20,
    backgroundColor: COLORS.card,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
});

export default RegisterLoginScreen;
