import type { QuizQuestion, QuizResult } from '../types/italy';

export function getTravelerRank(percentage: number): Pick<
  QuizResult,
  'rankTitle' | 'rankDescription'
> {
  if (percentage >= 90) {
    return {
      rankTitle: 'Hướng dẫn viên danh dự nước Ý',
      rankDescription:
        'Xuất sắc! Bạn am hiểu sâu sắc từ lịch sử La Mã, ẩm thực Napoli đến siêu xe Maranello.',
    };
  }
  if (percentage >= 70) {
    return {
      rankTitle: 'Nhà thám hiểm Phục Hưng',
      rankDescription:
        'Tuyệt vời! Bạn đã nắm vững tinh hoa văn hóa, nghệ thuật và công nghệ của đất nước hình chiếc ủng.',
    };
  }
  if (percentage >= 40) {
    return {
      rankTitle: 'Lữ khách say mê nước Ý',
      rankDescription:
        'Khởi đầu ấn tượng! Hãy dạo thêm một vòng bản đồ và bật Tour Guide Mode để khám phá sâu hơn.',
    };
  }
  return {
    rankTitle: 'Du khách tập sự',
    rankDescription:
      'Chuyến hành trình mới chỉ bắt đầu! Hãy nhấn "Bắt đầu hành trình" để nghe hướng dẫn viên kể chuyện nhé.',
  };
}

export function calculateQuizResult(
  answers: Record<string, number>,
  questions: QuizQuestion[]
): QuizResult {
  const total = questions.length;
  if (total === 0) {
    const rank = getTravelerRank(0);
    return { score: 0, total: 0, percentage: 0, ...rank };
  }

  let score = 0;
  for (const question of questions) {
    if (answers[question.id] === question.correctIndex) {
      score += 1;
    }
  }

  const percentage = Math.round((score / total) * 100);
  const rank = getTravelerRank(percentage);

  return {
    score,
    total,
    percentage,
    ...rank,
  };
}
