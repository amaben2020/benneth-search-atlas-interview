import { useRouter } from 'next/router';
import Layout from '@/components/Layout';
import { fetcher } from '@/utils/fetcher';
import useSWR, { mutate } from 'swr';
import router from 'next/router';
import { useEffect } from 'react';

interface Book {
  id: string;
  title: string;
  author: string;
  available: boolean;
}

export default function BookDetails() {
  const router = useRouter();
  const { id } = router.query;
  // const [book, setBook] = useState<Book | null>(null);

  const {
    data: book,
    isLoading,
    error,
  } = useSWR<Book>(`/api/books/${id}`, fetcher);

  const toggleAvailability = async () => {
    try {
      await fetch(`/api/books/${id}`, { method: 'PUT' });

      mutate(`/api/books/${id}`);
    } catch (error) {
      console.log(error);
      mutate(`/api/books/${id}`);
    }
  };

  useEffect(() => {
    if (book?.author === 'restricted-author') {
      router.push('/books');
    }
  }, [book?.author, router]);

  if (!book) return <p>Loading...</p>;

  return (
    <Layout>
      <div>
        <h2 className="text-2xl font-bold mb-4">{book.title}</h2>
        <p>{book.author}</p>
        <p className={book.available ? 'text-green-500' : 'text-red-500'}>
          {book.available ? 'Available' : 'Checked Out'}
        </p>
        <button
          onClick={toggleAvailability}
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
          disabled={isLoading}
        >
          {book.available ? 'Borrow' : 'Return'}
        </button>

        <p>{error && 'Something went wrong'}</p>
      </div>
    </Layout>
  );
}
