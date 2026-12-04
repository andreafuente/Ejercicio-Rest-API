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
  const { character, loading, error, onBack, onChange, onSave, saving, success, saveError } = props;

  return (
    <Box>
      <Button onClick={onBack}>Back to characters</Button>

      {loading && <p role="status">Loading character...</p>}

      {error && <p role="alert">{error}</p>}

      {!loading && !error && character && (
        <Card sx={{ maxWidth: 600, margin: '2rem auto' }}>
          <CardMedia component="img" image={character.image} alt="" />

          <CardContent>
            <Typography variant="h4" component="h1">
              {character.name}
            </Typography>

            <Typography>Status: {character.status}</Typography>

            <Typography>Species: {character.species}</Typography>

            <Typography>Type: {character.type || 'Not specified'}</Typography>

            <Typography>Gender: {character.gender}</Typography>

            <Typography>Origin: {character.origin}</Typography>

            <Typography>Location: {character.location}</Typography>

            <Typography>
              Number of episodes: {character.episode.length}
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
                label="Best Sentence"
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
                {saving ? 'Saving...' : 'Save'}
              </Button>

              <Box role="status" aria-atomic="true">
  {saving && <p>Saving changes...</p>}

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
