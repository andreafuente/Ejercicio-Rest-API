import * as React from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
  TextField,
  Alert
} from '@mui/material';
import { Character } from './character.vm';

interface Props {
  character: Character | null;
  loading: boolean;
  error: string | null;
  onBack: () => void;
  onChange: (bestSentence: string) => void;
  onSave: () => void;
  saving: boolean;
  success: string | null;
  saveError: string | null;

}

export const CharacterComponent: React.FunctionComponent<Props> = (props) => {
  const { character, loading, error, onBack, onChange, onSave, saving, success, saveError,  } = props;

  return (
    <Box>
      <Button onClick={onBack}>Volver a personajes</Button>

      {loading && <p role="status">Cargando personaje...</p>}

      {error && <p role="alert">Error: {error}</p>}

      {!loading && !error && character && (
        <Card sx={{ maxWidth: 600, margin: '2rem auto' }}>
          <CardMedia component="img" image={character.image} alt="" />

          <CardContent>
            <Typography variant="h4" component="h2">
              {character.name}
            </Typography>

            <Typography>Status: {character.status}</Typography>

            <Typography>Species: {character.species}</Typography>

            <Typography>Type: {character.type || 'No especificado'}</Typography>

            <Typography>Género: {character.gender}</Typography>

            <Typography>Origen: {character.origin}</Typography>

            <Typography>Ubicación: {character.location}</Typography>

            <Typography>
              Número de episodios: {character.episode.length}
            </Typography>
            <Box
              component="form"
              sx={{ marginTop: 3 }}
              onSubmit={(event) => {
                event.preventDefault();
                onSave();
              }}
            >
              <TextField
                label="Mejor frase"
                value={character.bestSentence || ''}
                onChange={(e) => onChange(e.target.value)}
                fullWidth
                margin="normal"
              />
              <Button
                onClick={onSave}
                disabled={saving}
                variant="contained"
                color="primary"
              >
                {saving ? 'Guardando...' : 'Guardar'}
              </Button>

              <Box role="status" aria-atomic="true">
  {saving && <p>Guardando cambios...</p>}

  {success && (
    <Alert
      severity="success"
      sx={{ marginTop: 2 }}
    >
      {success}
    </Alert>
  )}
</Box>

<Box role="alert" aria-atomic="true">
  {saveError && (
    <Alert
      severity="error"
      role="presentation"
      sx={{ marginTop: 2 }}
    >
      {saveError}
    </Alert>
  )}
</Box>
            </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};
