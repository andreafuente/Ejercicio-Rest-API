import * as React from 'react';
import {  Character } from './character-collection.vm';
import { getCharacterCollection } from './api';
import {
  mapCharacterCollectionFromApiToVm,
} from './character-collection.mapper';

export const useCharacterCollection = () => {
  const [characterCollection, setCharacterCollection] =
    React.useState<Character[]>([]);

  const [loading, setLoading] = React.useState(false);

  const [error, setError] = React.useState<string | null>(null);

  const loadCharacterCollection = async () => {
  setLoading(true);
  setError(null);

  console.log('1. Iniciando petición');

  try {
    const result = await getCharacterCollection();

    console.log('2. Respuesta de la API:', result);

    const characters = mapCharacterCollectionFromApiToVm(result);

    console.log('3. Personajes transformados:', characters);

    setCharacterCollection(characters);

  } catch (error) {
    console.error('4. Error:', error);

    setError('No se han podido cargar los personajes.');

  } finally {
    console.log('5. Finalizando carga');

    setLoading(false);
  }
};
  return {
    characterCollection,
    loadCharacterCollection,
    loading,
    error,
  };
};