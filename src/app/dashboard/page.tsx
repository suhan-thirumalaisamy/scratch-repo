import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

async function getNews() {
  try {
    const response = await fetch(
      'https://newsapi.org/v2/top-headlines?country=us&pageSize=6',
      {
        headers: {
          'X-API-Key': process.env.NEWS_API_KEY || 'demo',
        },
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      return [];
    }

    const data = await response.json();
    return data.articles || [];
  } catch (error) {
    console.error('Failed to fetch news:', error);
    return [];
  }
}

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  const news = await getNews();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">
                Welcome, {session.user.name || session.user.email}
              </span>
              <form
                action={async () => {
                  'use server';
                  const { signOut } = await import('@/lib/auth');
                  await signOut({ redirectTo: '/login' });
                }}
              >
                <Button type="submit" variant="outline">
                  Logout
                </Button>
              </form>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="mb-4 text-xl font-semibold text-gray-900">
            Latest News
          </h2>
          {news.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {news.map((article: any, index: number) => (
                <Card key={index} className="flex flex-col overflow-hidden">
                  {article.urlToImage && (
                    <div className="relative h-48 w-full overflow-hidden bg-gray-200">
                      <img
                        src={article.urlToImage}
                        alt={article.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="line-clamp-2 text-base">
                      {article.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-grow flex-col">
                    <p className="mb-4 line-clamp-3 text-sm text-gray-600">
                      {article.description}
                    </p>
                    <div className="mt-auto">
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-blue-600 hover:underline"
                      >
                        Read more →
                      </a>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-8 text-center text-gray-600">
                Unable to load news at this time. Please try again later.
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
