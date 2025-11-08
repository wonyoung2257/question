'use client';

import Image from 'next/image';
import CategoryList from '@/components/CategoryList';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* 로고 영역 */}
        <div className="flex justify-center mb-8">
          <div className="relative w-48 h-16">
            <Image
              src="/jejuaire.png"
              alt="JEJUair Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* 제목 영역 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            구술 준비
          </h1>
          <p className="text-lg text-gray-600">
            카테고리를 선택하여 모의 테스트를 시작하세요
          </p>
        </div>

        {/* 카테고리 리스트 */}
        <div className="flex justify-center">
          <CategoryList />
        </div>
      </div>
    </main>
  );
}

