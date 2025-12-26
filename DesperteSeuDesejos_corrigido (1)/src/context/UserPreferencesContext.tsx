import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { APP_CONSTANTS } from '../constants/app-constants';

// Definição do tipo para o contexto
interface UserPreferencesContextType {
  tabuTopics: string[];
  setTabuTopics: (topics: string[]) => void;
  hasCompletedOnboarding: boolean;
  setHasCompletedOnboarding: (completed: boolean) => void;
  matches: string[];
  addMatch: (fantasyId: string) => void;
  feedback: Record<string, 'like' | 'dislike'>;
  addFeedback: (fantasyId: string, type: 'like' | 'dislike') => void;
  userPreferences: Record<string, any>;
  updatePreference: (key: string, value: any) => void;
}

// Valores padrão para o contexto
const defaultContextValue: UserPreferencesContextType = {
  tabuTopics: [],
  setTabuTopics: () => {},
  hasCompletedOnboarding: false,
  setHasCompletedOnboarding: () => {},
  matches: [],
  addMatch: () => {},
  feedback: {},
  addFeedback: () => {},
  userPreferences: {},
  updatePreference: () => {},
};

// Criação do contexto
const UserPreferencesContext = createContext<UserPreferencesContextType>(defaultContextValue);

// Hook personalizado para usar o contexto
export const useUserPreferences = () => useContext(UserPreferencesContext);

// Provedor do contexto
export const UserPreferencesProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  // Estados
  const [tabuTopics, setTabuTopics] = useState<string[]>([]);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState<boolean>(false);
  const [matches, setMatches] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<Record<string, 'like' | 'dislike'>>({});
  const [userPreferences, setUserPreferences] = useState<Record<string, any>>({});

  // Carregar dados do AsyncStorage ao iniciar
  useEffect(() => {
    const loadData = async () => {
      try {
        // Carregar tópicos tabu
        const storedTabuTopics = await AsyncStorage.getItem(APP_CONSTANTS.STORAGE_KEYS.TABU_TOPICS);
        if (storedTabuTopics) {
          setTabuTopics(JSON.parse(storedTabuTopics));
        }

        // Carregar status de onboarding
        const storedOnboardingStatus = await AsyncStorage.getItem(APP_CONSTANTS.STORAGE_KEYS.ONBOARDING_COMPLETED);
        if (storedOnboardingStatus) {
          setHasCompletedOnboarding(JSON.parse(storedOnboardingStatus));
        }

        // Carregar matches
        const storedMatches = await AsyncStorage.getItem(APP_CONSTANTS.STORAGE_KEYS.MATCHES);
        if (storedMatches) {
          setMatches(JSON.parse(storedMatches));
        }

        // Carregar feedback
        const storedFeedback = await AsyncStorage.getItem(APP_CONSTANTS.STORAGE_KEYS.FEEDBACK);
        if (storedFeedback) {
          setFeedback(JSON.parse(storedFeedback));
        }

        // Carregar preferências do usuário
        const storedPreferences = await AsyncStorage.getItem(APP_CONSTANTS.STORAGE_KEYS.USER_PREFERENCES);
        if (storedPreferences) {
          setUserPreferences(JSON.parse(storedPreferences));
        }
      } catch (error) {
        console.error('Erro ao carregar dados do AsyncStorage:', error);
      }
    };

    loadData();
  }, []);

  // Salvar tópicos tabu no AsyncStorage quando mudar
  useEffect(() => {
    const saveTabuTopics = async () => {
      try {
        await AsyncStorage.setItem(APP_CONSTANTS.STORAGE_KEYS.TABU_TOPICS, JSON.stringify(tabuTopics));
      } catch (error) {
        console.error('Erro ao salvar tópicos tabu:', error);
      }
    };

    saveTabuTopics();
  }, [tabuTopics]);

  // Salvar status de onboarding no AsyncStorage quando mudar
  useEffect(() => {
    const saveOnboardingStatus = async () => {
      try {
        await AsyncStorage.setItem(APP_CONSTANTS.STORAGE_KEYS.ONBOARDING_COMPLETED, JSON.stringify(hasCompletedOnboarding));
      } catch (error) {
        console.error('Erro ao salvar status de onboarding:', error);
      }
    };

    saveOnboardingStatus();
  }, [hasCompletedOnboarding]);

  // Salvar matches no AsyncStorage quando mudar
  useEffect(() => {
    const saveMatches = async () => {
      try {
        await AsyncStorage.setItem(APP_CONSTANTS.STORAGE_KEYS.MATCHES, JSON.stringify(matches));
      } catch (error) {
        console.error('Erro ao salvar matches:', error);
      }
    };

    saveMatches();
  }, [matches]);

  // Salvar feedback no AsyncStorage quando mudar
  useEffect(() => {
    const saveFeedback = async () => {
      try {
        await AsyncStorage.setItem(APP_CONSTANTS.STORAGE_KEYS.FEEDBACK, JSON.stringify(feedback));
      } catch (error) {
        console.error('Erro ao salvar feedback:', error);
      }
    };

    saveFeedback();
  }, [feedback]);

  // Salvar preferências do usuário no AsyncStorage quando mudar
  useEffect(() => {
    const saveUserPreferences = async () => {
      try {
        await AsyncStorage.setItem(APP_CONSTANTS.STORAGE_KEYS.USER_PREFERENCES, JSON.stringify(userPreferences));
      } catch (error) {
        console.error('Erro ao salvar preferências do usuário:', error);
      }
    };

    saveUserPreferences();
  }, [userPreferences]);

  // Função para adicionar um match
  const addMatch = (fantasyId: string) => {
    if (!matches.includes(fantasyId)) {
      setMatches([...matches, fantasyId]);
    }
  };

  // Função para adicionar feedback
  const addFeedback = (fantasyId: string, type: 'like' | 'dislike') => {
    setFeedback({
      ...feedback,
      [fantasyId]: type,
    });
  };

  // Função para atualizar uma preferência específica
  const updatePreference = (key: string, value: any) => {
    setUserPreferences({
      ...userPreferences,
      [key]: value,
    });
  };

  // Valor do contexto
  const contextValue: UserPreferencesContextType = {
    tabuTopics,
    setTabuTopics,
    hasCompletedOnboarding,
    setHasCompletedOnboarding,
    matches,
    addMatch,
    feedback,
    addFeedback,
    userPreferences,
    updatePreference,
  };

  return (
    <UserPreferencesContext.Provider value={contextValue}>
      {children}
    </UserPreferencesContext.Provider>
  );
};

export default UserPreferencesContext;
