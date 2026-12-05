import React from 'react';
import { getEpisodeCollection } from './api';
import { Episode } from './episode-collection.vm';
import { mapEpisodeCollectionFromApiToVm } from './episode-collection.mapper';

export const useEpisodeCollection = () => {
  const [episodeCollection, setEpisodeCollection] = React.useState<
    Episode[]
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

    const loadEpisodeCollection = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await getEpisodeCollection(page, submittedSearch);

        const episodes = mapEpisodeCollectionFromApiToVm(data.results);

        if (active) {
          setEpisodeCollection(episodes);
          setTotalPages(data.info.pages);
        }
      } catch (error) {
        if (active) {
          setError('No se han podido cargar los episodios.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadEpisodeCollection();

    return () => {
      active = false;
    };
  }, [page, submittedSearch]);

  return {
    episodeCollection,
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
