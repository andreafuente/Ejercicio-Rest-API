import * as React from 'react';
import { AppLayout } from '#layouts';
import { EpisodeCollectionContainer } from '#pods/episode-collection/index.js';

export const EpisodeCollectionScene = () => (
  <AppLayout>
    <EpisodeCollectionContainer />
  </AppLayout>
);
