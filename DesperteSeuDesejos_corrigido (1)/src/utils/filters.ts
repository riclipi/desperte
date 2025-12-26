import { FANTASIES } from '../constants/data';

/**
 * Filtra fantasias com base nos tópicos tabu do usuário
 * @param fantasies Array de fantasias para filtrar
 * @param tabuTopics Array de tópicos tabu do usuário
 * @returns Array de fantasias filtradas
 */
export const filterFantasiesByTabuTopics = (fantasies, tabuTopics) => {
  if (!tabuTopics || tabuTopics.length === 0) {
    return fantasies;
  }

  return fantasies.filter(fantasy => {
    // Verifica se alguma tag da fantasia está nos tópicos tabu
    return !fantasy.tags.some(tag => 
      tabuTopics.includes(tag)
    );
  });
};

/**
 * Filtra fantasias com base no feedback do usuário
 * @param fantasies Array de fantasias para filtrar
 * @param feedback Objeto com feedback do usuário (id da fantasia -> 'like' ou 'dislike')
 * @returns Array de fantasias filtradas
 */
export const filterFantasiesByFeedback = (fantasies, feedback) => {
  if (!feedback || Object.keys(feedback).length === 0) {
    return fantasies;
  }

  return fantasies.filter(fantasy => {
    // Retorna apenas fantasias que o usuário não deu feedback ainda
    return !Object.keys(feedback).includes(fantasy.id);
  });
};

/**
 * Encontra fantasias que correspondem a um match
 * @param fantasyId ID da fantasia para encontrar matches
 * @returns Array de fantasias que são matches
 */
export const findMatchingFantasies = (fantasyId) => {
  const fantasy = FANTASIES.find(f => f.id === fantasyId);
  if (!fantasy) return [];

  // Lógica simplificada: encontra fantasias com pelo menos 2 tags em comum
  return FANTASIES.filter(f => {
    if (f.id === fantasyId) return false; // Exclui a própria fantasia
    
    const commonTags = f.tags.filter(tag => fantasy.tags.includes(tag));
    return commonTags.length >= 2;
  });
};
