'use client';

import { useEffect, useState } from 'react';
import { getCategoryById, getRandomQuestion, type Question, type Category } from '@/lib/utils';

interface TestPageClientProps {
  category: Category;
}

export default function TestPageClient({ category }: TestPageClientProps) {
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [currentAnswer, setCurrentAnswer] = useState<string | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [usedIndices, setUsedIndices] = useState<number[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [questionNumber, setQuestionNumber] = useState(0);

  useEffect(() => {
    // 첫 질문 로드
    loadNextQuestion();
  }, []);

  const loadNextQuestion = () => {
    const { question, index } = getRandomQuestion(category.questions, usedIndices);

    if (question === null) {
      // 모든 질문 완료
      setIsFinished(true);
      return;
    }

    setCurrentQuestion(question);
    setCurrentAnswer(null);
    setShowAnswer(false);
    setUsedIndices([...usedIndices, index]);
    setQuestionNumber(questionNumber + 1);
  };

  const handleShowAnswer = () => {
    if (currentQuestion) {
      setCurrentAnswer(currentQuestion.a);
      setShowAnswer(true);
    }
  };

  const handleNextQuestion = () => {
    loadNextQuestion();
  };

  const handleFinish = () => {
    window.close();
  };

  if (isFinished) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-gray-50">
        <div className="text-center p-8 bg-white rounded-lg shadow-lg max-w-md w-full mx-4">
          <h2 className="text-3xl font-bold text-jeju-orange mb-4">
            시험 완료!
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            모든 질문을 완료하셨습니다.
            <br />
            수고하셨습니다!
          </p>
          <button
            onClick={handleFinish}
            className="
              bg-jeju-orange 
              text-white 
              px-8 
              py-3 
              rounded-lg 
              font-bold 
              text-lg 
              hover:bg-opacity-90 
              transition-all 
              duration-300
              shadow-md
              hover:shadow-lg
            "
          >
            시험 종료
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        {/* 헤더 */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-2xl font-bold text-gray-800">{category.name}</h2>
            <span className="text-sm text-gray-500">
              {questionNumber} / {category.questions.length}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-jeju-orange h-2 rounded-full transition-all duration-300"
              style={{
                width: `${(questionNumber / category.questions.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* 질문 카드 */}
        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-jeju-blue mb-4">질문</h3>
            <p className="text-xl text-gray-800 leading-relaxed">
              {currentQuestion?.q}
            </p>
          </div>

          {/* 정답 영역 */}
          {showAnswer && currentAnswer && (
            <div className="mt-6 pt-6 border-t-2 border-gray-200 animate-fadeIn">
              <h3 className="text-lg font-semibold text-jeju-orange mb-4">정답</h3>
              <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-line">
                {currentAnswer}
              </p>
            </div>
          )}
        </div>

        {/* 버튼 영역 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {!showAnswer ? (
            <button
              onClick={handleShowAnswer}
              className="
                bg-jeju-orange 
                text-white 
                px-8 
                py-4 
                rounded-lg 
                font-bold 
                text-lg 
                hover:bg-opacity-90 
                transition-all 
                duration-300
                shadow-md
                hover:shadow-lg
                flex-1
                sm:flex-none
              "
            >
              정답 보기
            </button>
          ) : (
            <button
              onClick={handleNextQuestion}
              className="
                bg-jeju-blue 
                text-white 
                px-8 
                py-4 
                rounded-lg 
                font-bold 
                text-lg 
                hover:bg-opacity-90 
                transition-all 
                duration-300
                shadow-md
                hover:shadow-lg
                flex-1
                sm:flex-none
              "
            >
              다음 질문
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

