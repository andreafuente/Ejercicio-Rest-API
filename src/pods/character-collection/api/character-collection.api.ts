import axios from 'axios';
import {
  Character,
  CharacterCollectionResponse,
} from './character-collection.api-model';

const url = 'https://rickandmortyapi.com/api/character';

export const getCharacterCollection = async (): Promise<Character[]> => {
  const { data } = await axios.get<CharacterCollectionResponse>(url);

  return data.results;
};