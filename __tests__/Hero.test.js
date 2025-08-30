import { render, screen } from '@testing-library/react';
import Hero from '../components/Hero';
import '@testing-library/jest-dom';

// Mock Framer Motion
jest.mock('framer-motion', () => {
    const framerMotion = jest.requireActual('framer-motion');
    const motion = {
        ...framerMotion.motion,
        h1: ({ children, ...props }) => <h1 {...props}>{children}</h1>,
        h2: ({ children, ...props }) => <h2 {...props}>{children}</h2>,
        p: ({ children, ...props }) => <p {...props}>{children}</p>,
        a: ({ children, ...props }) => <a {...props}>{children}</a>,
        div: ({ children, ...props }) => <div {...props}>{children}</div>,
        span: ({ children, ...props }) => <span {...props}>{children}</span>,
        form: ({ children, ...props }) => <form {...props}>{children}</form>,
        button: ({ children, ...props }) => <button {...props}>{children}</button>,
        nav: ({ children, ...props }) => <nav {...props}>{children}</nav>,
    };

    // Filter out motion-specific props
    Object.keys(motion).forEach(key => {
        const original = motion[key];
        motion[key] = ({ children, initial, animate, transition, whileHover, whileTap, whileInView, viewport, ...props }) => {
            return original({ children, ...props });
        };
    });

    return {
        __esModule: true,
        ...framerMotion,
        motion,
    };
});

describe('Hero Component', () => {
  it('renders the main heading', () => {
    render(<Hero />);

    const heading = screen.getByRole('heading', {
      name: /Crafting Digital Experiences/i,
    });

    expect(heading).toBeInTheDocument();
  });
});
