'use client';

import { useRouter } from 'next/navigation';
import { IoIosArrowBack } from 'react-icons/io';
import { IoIosArrowForward } from 'react-icons/io';

type Props = {
  page: number;
  total: number;
};

export default function Pagination({ page, total }: Props) {
  const router = useRouter();

  function go(p: number) {
    router.push(`/?page=${p}`);
    console.log('p', p);
  }
  console.log('Page', page);
  return (
    <div className="flex justify-center items-center gap-2 mt-10">
      <button
        disabled={page === 1}
        onClick={() => go(page - 1)}
        className="px-3 py-1 rounded-full disabled:opacity-40"
      >
        <IoIosArrowBack className="text-lg" />
      </button>

      {Array.from({ length: total }).map((_, i) => {
        const p = i + 1;
        return (
          <button
            key={p}
            onClick={() => go(p)}
            className={`px-3 py-1  rounded-full ${
              p === page ? 'bg-black text-white' : 'bg-gray-200'
            }`}
          >
            {p}
          </button>
        );
      })}

      <button
        disabled={page === total}
        onClick={() => go(page + 1)}
        className="px-3 py-1  rounded-full disabled:opacity-40"
      >
        <IoIosArrowForward className="text-lg" />
      </button>
    </div>
  );
}
