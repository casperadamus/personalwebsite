import { render, screen } from '@testing-library/react';
import App from './App';
import { site } from './content';

test('renders the header and main navigation', () => {
  render(<App />);
  expect(screen.getByRole('link', { name: site.name })).toBeInTheDocument();
  const nav = screen.getByRole('navigation', { name: 'Main' });
  ['home', 'about', 'projects', 'contact'].forEach((label) => {
    expect(nav).toHaveTextContent(label);
  });
});

test('starts in dark mode', () => {
  localStorage.clear();
  render(<App />);
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
});
