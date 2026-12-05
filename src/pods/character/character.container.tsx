import * as React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { linkRoutes } from '#core/router';
import { getCharacter, saveCharacter } from './api';
import { Character } from './character.vm';
import { mapCharacterFromApiToVm } from './character.mappers';
import { CharacterComponent } from './character.component';

export const CharacterContainer = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [saving, setSaving] = React.useState(false);
  const [success, setSuccess] = React.useState<string | null>(null);
  const [saveError, setSaveError] = React.useState<string | null>(null);
  const [page, setPage] = React.useState(1);
  const [totalPages, setTotalPages] = React.useState(1);

  const [character, setCharacter] = React.useState<Character | null>(null);

  const [loading, setLoading] = React.useState(true);

  const [error, setError] = React.useState<string | null>(null);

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

  const handleChange = (bestSentence: string) => {
    setCharacter((prev) => (prev ? { ...prev, bestSentence } : prev));
  };

  const handleSave = async () => {
    if (character) {
      setSaving(true);
      try {
        await saveCharacter(character.id, {
          bestSentence: character.bestSentence,
        });
        setSuccess('Personaje guardado con éxito.');
        setSaveError(null);
      } catch {
        setSaveError('No se ha podido guardar el personaje.');
        setSuccess(null);
      } finally {
        setSaving(false);
      }
    }
  };

  return (
    <CharacterComponent
      character={character}
      loading={loading}
      error={error}
      onBack={handleBack}
      onChange={handleChange}
      onSave={handleSave}
      saving={saving}
      success={success}
      saveError={saveError}
    />
  );
};
