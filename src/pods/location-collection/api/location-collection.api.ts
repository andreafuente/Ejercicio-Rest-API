import axios from 'axios';
import { API_URL } from '#core/api/api.config';
import {
  Location,
  LocationCollectionResponse,
} from './location-collection.api-model';

const url = `${API_URL}/location`;

export const getLocationCollection = async (
  page: number = 1,
  name: string = ''
): Promise<LocationCollectionResponse> => {
  const { data } = await axios.get<LocationCollectionResponse>(
    `${API_URL}/location`,
    {
      params: {
        page,
        name,
      },
    }
  );

  return data;
};
