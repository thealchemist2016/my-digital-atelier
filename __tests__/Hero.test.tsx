import { render, screen } from '@testing-library/react';
import Hero from '../components/Hero';
import '@testing-library/jest-dom';

// Mock Framer Motion
// The previous mock was too simple and discarded the HTML tag (e.g., h1),
// which prevented testing-library from finding elements by their role.
// This improved mock preserves the tag and any props passed to it.
jest.mock('framer-motion', () => ({
  __esModule: true,
  motion: {
    h1: ({ children, ...props }) => <h1 {...props}>{children}</h1>,
    p: ({ children, ...props }) => <p {...props}>{children}</p>,
    a: ({ children, ...props }) => <a {...props}>{children}</a>,
    nav: ({ children, ...props }) => <nav {...props}>{children}</nav>,
  },
}));

describe('Hero Component', () => {
  it('renders the main heading', () => {
    render(<Hero />);

    const heading = screen.getByRole('heading', {
      name: /Crafting Digital Experiences/i,
    });

    expect(heading).toBeInTheDocument();
  });
});
