import styled from 'styled-components'

export const Page = styled.main`
  max-width: 760px;
  margin: 32px auto;
  padding: 0 16px;
  font: 16px/1.5 system-ui;
  color: #172c40;

  nav,
  form,
  article {
    padding: 18px;
    border-radius: 12px;
    margin: 14px 0;
  }

  nav {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 16px;
    background: #123449;
    color: white;
  }

  nav a {
    color: white;
  }

  form,
  article {
    border: 1px solid #cbd5e1;
    overflow-wrap: anywhere;
  }

  label {
    display: block;
    margin-bottom: 12px;
  }

  input {
    display: block;
    width: 100%;
    box-sizing: border-box;
    padding: 10px;
  }

  button {
    background: #086858;
    color: white;
    border: 0;
    padding: 9px 15px;
    border-radius: 6px;
    margin-right: 8px;
    cursor: pointer;
  }

  button:hover {
    background: #054c41;
  }

  article h2 {
    margin: 0;
  }

  a {
    color: #075b83;
  }

  [role="status"] {
    background: #dcfce7;
    padding: 12px;
  }

  [role="alert"] {
    background: #fee2e2;
    color: #991b1b;
    padding: 12px;
  }
`