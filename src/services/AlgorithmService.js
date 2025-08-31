import apiClient from "./ApiClient"

const ClothRecommendationService = {
  /**
   * Consulta ropa recomendada para un usuario con paginación.
   * @param {number} userId - ID del usuario
   * @param {number} page - Número de página (empezando en 0)
   * @param {number} size - Tamaño de página
   * @returns {Promise<Object>} La respuesta del backend (Page<ClothRecommendationDto>)
   */
  async getRecommendations(userId, page = 0, size = 10) {
    try {
      const response = await apiClient.get(`/api/algorithm/${userId}`, {
        params: { page, size }
      })
      return response.data
    } catch (error) {
      console.error('Error al consultar recomendaciones:', error)
      throw error
    }
  }
}

export default ClothRecommendationService