import * as apiModel from './api/episode-collection.api-model';
import * as viewModel from './episode-collection.vm';

export const mapEpisodeFromApiToVm = (
  episode: apiModel.Episode
): viewModel.Episode => ({
  id: episode.id,
  name: episode.name,
  air_date: episode.air_date,
  episode: episode.episode,
  characters: episode.characters,
  url: episode.url,
  created: episode.created,
});

export const mapEpisodeCollectionFromApiToVm = (
  episodes: apiModel.Episode[]
): viewModel.Episode[] =>
  episodes.map(mapEpisodeFromApiToVm);