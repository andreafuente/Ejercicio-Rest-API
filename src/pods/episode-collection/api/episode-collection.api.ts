import axios from 'axios';
import { API_URL } from '#core/api/api.config';
import {
  Episode,
  EpisodeCollectionResponse,
} from './episode-collection.api-model';

const episodeUrl = `${API_URL}/episode`;

export const getEpisodeCollection = async (
  page: number = 1,
  name: string = ''
): Promise<EpisodeCollectionResponse> => {
  const { data } = await axios.get<EpisodeCollectionResponse>(
    episodeUrl,
    {
      params: {
        page,
        name,
      },
    }
  );

  return data;
};