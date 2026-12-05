import { css } from '@emotion/css';

export const root = css`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const collection = css`
  display: grid;
  grid-template-columns: repeat(
    auto-fit,
    minmax(min(100%, 280px), 1fr)
  );
  gap: 24px;
`;

export const pagination = css`
  display: flex;
  justify-content: center;
  margin-top: 24px;
`;
