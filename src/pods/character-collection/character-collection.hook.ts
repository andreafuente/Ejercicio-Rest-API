import React from 'react';
import { getCharacterCollection } from './api';
import { Character } from './character-collection.vm';
import { mapCharacterCollectionFromApiToVm } from './character-collection.mapper';

export const useCharacterCollection = () => {
  const [characterCollection, setCharacterCollection] = React.useState<
    Character[]
  >([]);

  const [loading, setLoading] = React.useState(false);

  const [error, setError] = React.useState<string | null>(null);

  const [page, setPage] = React.useState(1);

  const [totalPages, setTotalPages] = React.useState(1);

  const [search, setSearch] = React.useState('');

  const [submittedSearch, setSubmittedSearch] = React.useState('');


  const handleSearch = (value: string) => {
    setSearch(value);
  };

  const handleSubmitSearch = () => {
    setSubmittedSearch(search);
    setPage(1);
  };

  React.useEffect(() => {
    let active = true;

    const loadCharacterCollection = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await getCharacterCollection(page, submittedSearch);

        const characters = mapCharacterCollectionFromApiToVm(data.results);

        if (active) {
          setCharacterCollection(characters);
          setTotalPages(data.info.pages);
        }
      } catch (error) {
        if (active) {
          setError('No se han podido cargar los personajes.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadCharacterCollection();

    return () => {
      active = false;
    };
  }, [page, submittedSearch]);

  return {
    characterCollection,
    loading,
    error,
    page,
    totalPages,
    setPage,
    search,
    handleSearch,
    handleSubmitSearch,
  };
};
