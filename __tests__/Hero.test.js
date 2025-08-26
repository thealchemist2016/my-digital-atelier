import { render, screen } from '@testing-library/react';
import Hero from '../components/Hero';

describe('Hero Component', () => {
  it('renders the main heading', () => {
    render(<Hero />);

    const heading = screen.getByRole('heading', {
      name: /i build beautiful and performant web applications./i,
    });

    expect(heading).toBeInTheDocument();
  });
});
