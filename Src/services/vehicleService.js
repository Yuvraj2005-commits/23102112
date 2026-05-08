import axios from 'axios';

const BASE_URL =
    'http://4.224.186.213/evaluation-service';

export const getVehicles = async (token) => {

    console.log('VEHICLE TOKEN:', token);

    const response = await axios.get(
        `${BASE_URL}/vehicles`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data.vehicles;
};