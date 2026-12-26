import { render, screen } from '@testing-library/react';
import App from '../App';

describe('CIAO ITALIA smoke test', () => {
  it('renders the hero title and start journey button', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /CIAO ITALIA –\s*CHÀO MỪNG ĐẾN VỚI NƯỚC Ý/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /BẮT ĐẦU HÀNH TRÌNH/i })
    ).toBeInTheDocument();
  });
});
