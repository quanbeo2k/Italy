import { fireEvent, render, screen } from '@testing-library/react';
import { QuizSection } from '../components/QuizSection';
import { QUIZ_QUESTIONS } from '../data/quiz';

describe('QuizSection', () => {
  it('allows answering questions, shows explanation, and calculates final rank with retry', () => {
    render(<QuizSection questions={QUIZ_QUESTIONS.slice(0, 2)} />);

    fireEvent.click(screen.getByRole('button', { name: /60 di sản/i }));
    expect(
      screen.getByText(/Nước Ý đứng số 1 thế giới với 60 Di sản/i)
    ).toBeInTheDocument();

    // Double-clicking next must clamp to last question and never render a blank card
    const nextBtn = screen.getByRole('button', { name: /Câu tiếp theo/i });
    fireEvent.click(nextBtn);
    fireEvent.click(nextBtn);
    expect(screen.getByText(/Câu 2 \/ 2/i)).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: /Ba màu trên quốc kỳ nước Ý/i })
    );
    fireEvent.click(screen.getByRole('button', { name: /Xem kết quả/i }));

    expect(screen.getByText(/2 \/ 2/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Hướng dẫn viên danh dự nước Ý/i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Làm lại Quiz/i }));
    expect(screen.getByText(/Câu 1 \/ 2/i)).toBeInTheDocument();
  });
});
