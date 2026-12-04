import axios from 'axios';
import { API_URL } from '#core/api/api.config';
import {
  Character,
  CharacterCollectionResponse,
} from './character-collection.api-model';

const url = `${API_URL}/character`;

export const getCharacterCollection = async (): Promise<Character[]> => {
  const { data } = await axios.get<CharacterCollectionResponse>(url);

  return data.results;
};