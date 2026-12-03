import * as apiModel from './api';
import * as viewModel from './character-collection.vm';

export const mapCharacterFromApiToVm = (
  character: apiModel.Character
): viewModel.Character => ({
  id: character.id,
  name: character.name,
  status: character.status,
  species: character.species,
  gender: character.gender,
  image: character.image,
});

export const mapCharacterCollectionFromApiToVm = (
  characterCollection: apiModel.Character[]
): viewModel.Character[] =>
  characterCollection.map(mapCharacterFromApiToVm);
