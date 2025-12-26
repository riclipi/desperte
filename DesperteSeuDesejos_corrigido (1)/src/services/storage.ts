import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Salva um valor no AsyncStorage
 * @param key Chave para armazenamento
 * @param value Valor a ser armazenado (será convertido para JSON)
 * @returns Promise que resolve quando o valor for salvo
 */
export const storeData = async (key, value) => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
    return true;
  } catch (error) {
    console.error('Erro ao salvar dados:', error);
    return false;
  }
};

/**
 * Recupera um valor do AsyncStorage
 * @param key Chave do valor armazenado
 * @returns Promise que resolve com o valor recuperado (já convertido de JSON)
 */
export const getData = async (key) => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error('Erro ao recuperar dados:', error);
    return null;
  }
};

/**
 * Remove um valor do AsyncStorage
 * @param key Chave do valor a ser removido
 * @returns Promise que resolve quando o valor for removido
 */
export const removeData = async (key) => {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error('Erro ao remover dados:', error);
    return false;
  }
};

/**
 * Limpa todos os dados do AsyncStorage
 * @returns Promise que resolve quando todos os dados forem removidos
 */
export const clearAllData = async () => {
  try {
    await AsyncStorage.clear();
    return true;
  } catch (error) {
    console.error('Erro ao limpar todos os dados:', error);
    return false;
  }
};
