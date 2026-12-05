import * as apiModel from './api';
import * as viewModel from './location-collection.vm';

export const mapLocationFromApiToVm = (
  location: apiModel.Location
): viewModel.Location => ({
  id: location.id,
  name: location.name,
  type: location.type,
  dimension: location.dimension,
  residentsCount: location.residents.length,
});

export const mapLocationCollectionFromApiToVm = (
  locations: apiModel.Location[]
): viewModel.Location[] =>
  locations.map(mapLocationFromApiToVm);
