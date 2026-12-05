import { css } from '@emotion/css';

export const navigation = css`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 16px;
  list-style: none;
  padding: 8px 0;
  margin: 0;
`;

export const link = css`
  display: inline-block;
  padding: 8px 16px;
  color: #ffffff;
  text-decoration: none;
  border-radius: 4px;

  &:hover {
    text-decoration: underline;
  }

  &[aria-current='page'] {
    background-color: #ffffff;
    color: #174ea6;
    font-weight: bold;
  }

  &:focus-visible {
    outline: 3px solid #ffffff;
    outline-offset: 3px;
  }
`;