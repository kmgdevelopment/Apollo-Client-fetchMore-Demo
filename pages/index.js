import { useRouter } from 'next/router';
import RecipeEntriesList from '../components/recipe-entries-list/recipe-entries-list';

export default function Home() {
  const router = useRouter();
  const pageNum = Number(router.urlParams?.page) || 1;

  return <RecipeEntriesList pageNum={pageNum} />
}