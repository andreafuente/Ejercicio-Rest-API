import * as React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { linkRoutes } from '#core/router';
import { getCharacter } from './api';
import { Character } from './character.vm';
import { mapCharacterFromApiToVm } from './character.mappers';
import { CharacterComponent } from './character.component';

export const CharacterContainer = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [character, setCharacter] =
    React.useState<Character | null>(null);

  const [loading, setLoading] = React.useState(true);

  const [error, setError] =
    React.useState<string | null>(null);

  React.useEffect(() => {
    if (id) {
      loadCharacter(id);
    }
  }, [id]);

  const loadCharacter = async (id: string) => {
    setLoading(true);
    setError(null);

    try {
      const result = await getCharacter(id);

      setCharacter(mapCharacterFromApiToVm(result));
    } catch {
      setError('No se ha podido cargar el personaje.');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate(linkRoutes.characterCollection);
  };

  return (
    <CharacterComponent
      character={character}
      loading={loading}
      error={error}
      onBack={handleBack}
    />
  );
};