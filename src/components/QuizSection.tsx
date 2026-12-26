import { useState } from 'react';
import { Award, CheckCircle2, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { calculateQuizResult } from '../lib/quiz';
import { playQuizFeedback } from '../lib/soundEffects';
import type { QuizQuestion } from '../types/italy';

interface QuizSectionProps {
  questions: QuizQuestion[];
}

export function QuizSection({ questions }: QuizSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showSummary, setShowSummary] = useState(false);

  const currentQuestion = questions[currentIndex];
  const selectedOption = currentQuestion ? answers[currentQuestion.id] : undefined;
  const hasAnsweredCurrent = selectedOption !== undefined;

  const result = calculateQuizResult(answers, questions);

  const handleSelectOption = (optionIndex: number) => {
    if (!currentQuestion || hasAnsweredCurrent) return;
    playQuizFeedback(optionIndex === currentQuestion.correctIndex);
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleNext = () => {
    if (questions.length === 0) return;
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => Math.min(i + 1, questions.length - 1));
    } else {
      setShowSummary(true);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentIndex(0);
    setShowSummary(false);
  };

  return (
    <section
      id="quiz"
      className="border-b border-stone-200 bg-white py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CD212A]/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#CD212A] uppercase">
            <Trophy className="h-3.5 w-3.5" />
            Thử thách kiến thức nước Ý
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold text-[#1A1A1A] sm:text-4xl">
            Quiz Khám phá CIAO ITALIA
          </h2>
          <p className="mt-2 text-sm text-stone-600">
            Kiểm tra nhanh kiến thức lịch sử, văn hóa, ẩm thực, siêu xe và khoa
            học nước Ý sau chuyến hành trình.
          </p>
        </div>

        <div className="mt-10 rounded-3xl border border-stone-200 bg-[#FAF8F5] p-6 shadow-md sm:p-8">
          {questions.length === 0 ? (
            <p className="text-center text-sm text-stone-600">
              Chưa có câu hỏi nào trong bộ Quiz.
            </p>
          ) : showSummary ? (
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C9A84C]/25 text-[#8F6D19]">
                <Award className="h-8 w-8" />
              </div>

              <p className="mt-4 text-xs font-bold tracking-widest text-[#008C45] uppercase">
                Kết quả hành trình
              </p>
              <h3 className="font-display mt-1 text-3xl font-bold text-[#1A1A1A]">
                {result.score} / {result.total} ({result.percentage}%)
              </h3>
              <p className="mt-2 inline-block rounded-full bg-[#1A1A1A] px-4 py-1 text-sm font-semibold text-[#E8D59B]">
                Danh hiệu: {result.rankTitle}
              </p>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-stone-600">
                {result.rankDescription}
              </p>

              <button
                type="button"
                onClick={handleReset}
                className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#008C45] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#007439]"
              >
                <RotateCcw className="h-4 w-4" />
                Làm lại Quiz
              </button>
            </div>
          ) : (
            currentQuestion && (
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-stone-200 pb-4">
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#008C45]">
                    {currentQuestion.topic}
                  </span>
                  <span className="text-xs font-semibold text-stone-500">
                    Câu {currentIndex + 1} / {questions.length}
                  </span>
                </div>

                <h3 className="font-display mt-5 text-xl font-bold text-[#1A1A1A] sm:text-2xl">
                  {currentQuestion.question}
                </h3>

                <div className="mt-5 grid gap-3">
                  {currentQuestion.options.map((opt, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrect = idx === currentQuestion.correctIndex;

                    let cardStyle =
                      'border-stone-200 bg-white hover:border-[#C9A84C]';
                    if (hasAnsweredCurrent) {
                      if (isCorrect) {
                        cardStyle =
                          'border-[#008C45] bg-[#008C45]/10 text-[#005B2C]';
                      } else if (isSelected) {
                        cardStyle =
                          'border-[#CD212A] bg-[#CD212A]/10 text-[#8B1218]';
                      } else {
                        cardStyle = 'border-stone-200 bg-white/70 opacity-75';
                      }
                    }

                    return (
                      <button
                        key={`${currentQuestion.id}-${idx}`}
                        type="button"
                        disabled={hasAnsweredCurrent}
                        onClick={() => handleSelectOption(idx)}
                        className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border p-4 text-left text-sm font-medium transition-colors disabled:cursor-default ${cardStyle}`}
                      >
                        <span>{opt}</span>
                        {hasAnsweredCurrent && isCorrect && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#008C45]">
                            <CheckCircle2 className="h-5 w-5 shrink-0" />
                            <span className="sr-only">Đáp án đúng</span>
                          </span>
                        )}
                        {hasAnsweredCurrent && isSelected && !isCorrect && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#CD212A]">
                            <XCircle className="h-5 w-5 shrink-0" />
                            <span className="sr-only">Đáp án chưa đúng</span>
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {hasAnsweredCurrent && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-5 rounded-2xl border border-[#C9A84C]/40 bg-[#FAF3E0] p-4"
                  >
                    <p className="text-xs font-bold tracking-wider text-[#8F6D19] uppercase">
                      Giải thích từ Hướng dẫn viên
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-stone-700">
                      {currentQuestion.explanation}
                    </p>
                  </div>
                )}

                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    disabled={!hasAnsweredCurrent}
                    onClick={handleNext}
                    className="cursor-pointer rounded-xl bg-[#1A1A1A] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {currentIndex < questions.length - 1
                      ? 'Câu tiếp theo'
                      : 'Xem kết quả'}
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
