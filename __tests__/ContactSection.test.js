import { render, screen } from '@testing-library/react';
import ContactSection from '../components/ContactSection';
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

describe('ContactSection Component', () => {
  it('renders the contact form', () => {
    render(<ContactSection />);

    const heading = screen.getByRole('heading', { name: /Get in Touch/i });
    const nameInput = screen.getByLabelText(/Name/i);
    const emailInput = screen.getByLabelText(/Email/i);
    const messageInput = screen.getByLabelText(/Message/i);
    const submitButton = screen.getByRole('button', { name: /Send Message/i });

    expect(heading).toBeInTheDocument();
    expect(nameInput).toBeInTheDocument();
    expect(emailInput).toBeInTheDocument();
    expect(messageInput).toBeInTheDocument();
    expect(submitButton).toBeInTheDocument();
  });
});
