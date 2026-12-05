import axios from 'axios';
import { API_URL } from '#core/api/api.config';
import {
  Character,
  CharacterCollectionResponse,
} from './character-collection.api-model';

const url = `${API_URL}/character`;

export const getCharacterCollection = async (
  page: number = 1,
  name: string = ''
): Promise<CharacterCollectionResponse> => {
  const { data } = await axios.get<CharacterCollectionResponse>(
    `${API_URL}/character`,
    {
      params: {
        page,
        name,
      },
    }
  );

  return data;
};

