import axios from "axios";

const API_URL = "http://localhost:5000"

export const fetchPromedioCategoria = async () => {
    const response = await axios.get(`${API_URL}/promedioCategoria`)
    return response.data
}

export const fetchCantidadMarca = async () => {
    const response = await axios.get(`${API_URL}/cantidadMarca`)
    return response.data
}