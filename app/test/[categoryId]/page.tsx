import { getCategoryById, getCategories } from '@/lib/utils';
import TestPageClient from '@/components/TestPageClient';

// 정적 경로 생성을 위한 함수 (빌드 시 실행)
export function generateStaticParams() {
  const categories = getCategories();
  return categories.map((category) => ({
    categoryId: category.id.toString(),
  }));
}

interface PageProps {
  params: {
    categoryId: string;
  };
}

export default function TestPage({ params }: PageProps) {
  const categoryId = Number(params.categoryId);
  const category = getCategoryById(categoryId);

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-600">카테고리를 찾을 수 없습니다.</p>
      </div>
    );
  }

  return <TestPageClient category={category} />;
}
