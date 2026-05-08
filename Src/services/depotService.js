import axios from 'axios';

const BASE_URL =
    'http://4.224.186.213/evaluation-service';

export const getDepots = async (token) => {

    console.log('DEPOT TOKEN:', token);

    const response = await axios.get(
        `${BASE_URL}/depots`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data.depots;
};