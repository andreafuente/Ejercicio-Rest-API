import axios from 'axios';
import { API_URL } from '#core/api/api.config';
import { Character, UpdateCharacter } from './character.api-model';

const url = `${API_URL}/character`;

export const getCharacter = async (
  id: string
): Promise<Character> => {
  const { data } = await axios.get<Character>(`${url}/${id}`);

  return data;
};

export const saveCharacter = async (
  id: number,
  character: UpdateCharacter
): Promise<void> => {
  await axios.put(`${url}/${id}`, character);
};