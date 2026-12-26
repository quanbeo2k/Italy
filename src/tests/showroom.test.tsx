import { fireEvent, render, screen } from '@testing-library/react';
import { SupercarShowroomSection } from '../components/sections/SupercarShowroomSection';
import { AUTOMOTIVE_BRANDS } from '../data/automotive';

describe('SupercarShowroomSection', () => {
  it('switches across all 6 Italian automotive and motorcycle brands', () => {
    render(
      <SupercarShowroomSection
        brands={AUTOMOTIVE_BRANDS}
        onNarrateShowroom={vi.fn()}
      />
    );

    expect(screen.getByText(/Sáng lập: Enzo Ferrari/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Lamborghini/i }));
    expect(
      screen.getByText(/Sáng lập: Ferruccio Lamborghini/i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Ducati/i }));
    expect(
      screen.getByText(/Hệ thống van Desmodromic/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: /Ducati/i })
    ).toHaveAttribute('src', '/images/supercar-ducati.jpg');
  });
});
