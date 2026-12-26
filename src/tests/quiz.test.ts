import { calculateQuizResult, getTravelerRank } from '../lib/quiz';
import type { QuizQuestion } from '../types/italy';

const QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'Địa lý',
    question: 'Thủ đô của Ý là gì?',
    options: ['Milan', 'Rome', 'Venice', 'Naples'],
    correctIndex: 1,
    explanation: 'Rome là thủ đô nước Ý.',
  },
  {
    id: 'q2',
    topic: 'Siêu xe',
    question: 'Ferrari đặt trụ sở ở đâu?',
    options: ['Maranello', 'Turin', 'Milan', 'Pisa'],
    correctIndex: 0,
    explanation: 'Ferrari đặt trụ sở tại Maranello.',
  },
  {
    id: 'q3',
    topic: 'Ẩm thực',
    question: 'Tiramisu nghĩa là gì?',
    options: ['Món ngọt lạnh', 'Hãy nâng tôi lên', 'Bánh nướng', 'Cà phê sữa'],
    correctIndex: 1,
    explanation: 'Tiramisu nghĩa là Hãy nâng tôi lên.',
  },
  {
    id: 'q4',
    topic: 'Giáo dục',
    question: 'Đại học cổ nhất thế giới phương Tây tại Ý?',
    options: ['Padua', 'Bologna', 'Sapienza', 'Milan'],
    correctIndex: 1,
    explanation: 'Đại học Bologna thành lập năm 1088.',
  },
];

describe('Quiz scoring and Italian traveler rank', () => {
  it('computes exact score and percentage across answered questions', () => {
    const result = calculateQuizResult({ q1: 1, q2: 0, q3: 2 }, QUESTIONS);
    expect(result.score).toBe(2);
    expect(result.total).toBe(4);
    expect(result.percentage).toBe(50);
  });

  it('caps score at zero when no answers match', () => {
    const result = calculateQuizResult({ q1: 0, q2: 3 }, QUESTIONS);
    expect(result.score).toBe(0);
    expect(result.percentage).toBe(0);
    expect(getTravelerRank(0).rankTitle).toBe('Du khách tập sự');
  });

  it('awards top rank for high scores', () => {
    const result = calculateQuizResult(
      { q1: 1, q2: 0, q3: 1, q4: 1 },
      QUESTIONS
    );
    expect(result.score).toBe(4);
    expect(result.percentage).toBe(100);
    expect(result.rankTitle).toBe('Hướng dẫn viên danh dự nước Ý');
  });
});
