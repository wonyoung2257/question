'use client';

import { getCategories, openTestWindow } from '@/lib/utils';
import { useState } from 'react';

export default function CategoryList() {
  const categories = getCategories();
  const [isOpening, setIsOpening] = useState<number | null>(null);

  const handleCategoryClick = (categoryId: number) => {
    setIsOpening(categoryId);
    const testWindow = openTestWindow(categoryId);
    
    // 팝업이 차단되었는지 확인
    if (!testWindow || testWindow.closed || typeof testWindow.closed === 'undefined') {
      alert('팝업이 차단되었습니다. 브라우저 설정에서 팝업을 허용해주세요.');
    }
    
    setIsOpening(null);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => handleCategoryClick(category.id)}
            disabled={isOpening === category.id}
            className="
              group
              bg-white 
              border-2 
              border-jeju-orange 
              rounded-lg 
              p-6 
              text-left 
              hover:bg-jeju-orange 
              hover:text-white 
              transition-all 
              duration-300 
              shadow-md 
              hover:shadow-lg
              disabled:opacity-50
              disabled:cursor-not-allowed
              active:scale-95
            "
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">{category.name}</h3>
              <span className="text-sm font-medium text-jeju-blue group-hover:text-white">
                {category.questions.length}문제
              </span>
            </div>
            {isOpening === category.id && (
              <p className="text-sm mt-2">열리는 중...</p>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

