// import ArticleList component
import ArticleList from '../../components/ArticleList';

import Button from '../../components/Button';

import { useEffect, useState } from 'react';

import { fetchArticles } from '../../services/ArticleService';

const ArticleListPage = () => {

    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadArticles();
    }, []);

    const loadArticles = async () => {
        try {

            const { data } = await fetchArticles();

            console.log(data);

            setArticles(data.articles);

        } catch (error) {

            console.error(
                'Error fetching articles:',
                error
            );

        } finally {

            setLoading(false);

        }
    };

    if (loading) {
        return <p>Loading articles...</p>;
    }

    return (
        <div className="flex w-full flex-col gap-6">

            <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">

                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
                    Articles
                </p>

                <h1 className="max-w-xl text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl">
                    2026 Formula 1 Season Preview: Teams, Drivers, and Key Storylines to Watch
                </h1>

                <p className="mt-4 max-w-lg text-sm leading-7 text-zinc-600 sm:text-base">
                    Get ready for an exhilarating 2026 Formula 1 season as teams gear up with new regulations, driver line-up changes, and cutting-edge technology.
                </p>

                <div className="mt-6">
                    <Button to="/">Back Home</Button>
                </div>

            </section>

            <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">

                <div className="mb-6">

                    <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
                        Featured Articles
                    </p>

                    <h2 className="mt-2 text-2xl font-semibold text-zinc-900">
                        Formula 1 Guide
                    </h2>

                </div>

                {/* IMPORTANT */}
                <ArticleList articles={articles} />

            </section>

        </div>
    );
};

export default ArticleListPage;