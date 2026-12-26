import { fireEvent, render, screen } from '@testing-library/react';
import { SearchModal } from '../components/SearchModal';
import { SEARCH_INDEX } from '../data/searchIndex';

describe('SearchModal', () => {
  it('filters Vietnamese entries without tone marks and jumps to selected target', () => {
    const onNavigate = vi.fn();
    const onClose = vi.fn();

    render(
      <SearchModal
        isOpen={true}
        entries={SEARCH_INDEX}
        onNavigate={onNavigate}
        onClose={onClose}
      />
    );

    const input = screen.getByPlaceholderText(/Tìm kiếm địa danh/i);
    fireEvent.change(input, { target: { value: 'thap nghieng' } });

    const match = screen.getByText(/Pisa & Tháp Nghiêng Huyền Thoại/i);
    expect(match).toBeInTheDocument();

    fireEvent.click(match);
    expect(onNavigate).toHaveBeenCalledWith('landmarks', 'pisa-tower');
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
