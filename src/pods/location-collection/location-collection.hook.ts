import React from 'react';
import { getLocationCollection } from './api';
import { Location } from './location-collection.vm';
import { mapLocationCollectionFromApiToVm } from './location-collection.mapper';

export const useLocationCollection = () => {
  const [locationCollection, setLocationCollection] = React.useState<
    Location[]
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

    const loadLocationCollection = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await getLocationCollection(page, submittedSearch);

        const locations = mapLocationCollectionFromApiToVm(data.results);

        if (active) {
          setLocationCollection(locations);
          setTotalPages(data.info.pages);
        }
      } catch (error) {
        if (active) {
          setError('No se han podido cargar las ubicaciones.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadLocationCollection();

    return () => {
      active = false;
    };
  }, [page, submittedSearch]);

  return {
    locationCollection,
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
