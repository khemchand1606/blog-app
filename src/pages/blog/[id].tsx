import { GetStaticProps, GetStaticPaths } from "next";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import {
  ExploreItem,
  TourGuideItem,
  CommentItem,
  CommentForm,
} from "@components/articles/index";
import {
  getArticleById,
  getAllArticleIds,
  Article,
} from "@constants/articles";

const exploreItems = [
  {
    imageSrc: "/assets/explore-more-1.svg",
    imageAlt: "Cardio",
    category: "Culinary",
    date: "13 Jun 2022",
    title: "Two women in local stand are chatting during morning...",
  },
  {
    imageSrc: "/assets/explore-more-2.svg",
    imageAlt: "Travel",
    category: "Travel",
    date: "22 Jul 2022",
    title: "Enjoying the sunset on Padar island together",
  },
  {
    imageSrc: "/assets/explore-more-3.svg",
    imageAlt: "Hiking",
    category: "Travel",
    date: "22 Jul 2022",
    title: "The lush green surroundings of the campgrounds create a..",
  },
];

const tourGuides = [
  {
    imageSrc: "/assets/tour-guide-miranda-rachel.svg",
    imageAlt: "Michele",
    name: "Miranda Rachel",
    location: "San Francisco, CA",
    rating: 4,
  },
  {
    imageSrc: "/assets/tour-guide-danielle-marsh.svg",
    imageAlt: "Dan",
    name: "Danielle Marsh",
    location: "Minneapolis, MN",
    rating: 4,
  },
  {
    imageSrc: "/assets/tour-guide-kang-haerin.svg",
    imageAlt: "Toby",
    name: "Kang Haerin",
    location: "Edinburgh, UK",
    rating: 5,
  },
];

const comments = [
  {
    imageSrc: "https://i.pravatar.cc/150?u=lucy",
    imageAlt: "Lucy",
    name: "Lucy Kostic",
    rating: 5,
    date: "22 Jan 2024",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo ligula eget dolor.",
  },
  {
    imageSrc: "https://i.pravatar.cc/150?u=ray",
    imageAlt: "Ray",
    name: "Ray Alachi",
    rating: 5,
    date: "23 Jan 2024",
    text: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
  },
];

interface BlogDetailsProps {
  article: Article;
}

export default function BlogDetails({ article }: BlogDetailsProps) {
  if (!article) {
    return (
      <div
        className="container"
        style={{ padding: "50px", textAlign: "center" }}
      >
        <h1>Article Not Found</h1>
        <p>The article you're looking for doesn't exist.</p>
        <Link href="/blog">Go back to articles</Link>
      </div>
    );
  }

  return (
    <>
      <header className="container page-header">
        <nav className="breadcrumbs">
          Home{" "}
          <Link
            href="/blog"
            style={{
              textDecoration: "none",
              color: "inherit",
              fontWeight: 400,
            }}
          >
            / Articles
          </Link>
        </nav>
        <h1 className="page-title">{article.title}</h1>
      </header>

      <div className="hero-section">
        <img
          src={article.heroImage || article.imageSrc}
          alt={article.imageAlt}
        />
      </div>

      <div className="container">
        <div className="main-content-wrapper">
          <main>
            <article>
              <div className="article-meta">
                <div className="author-info">
                  <img
                    src={article.authorAvatar}
                    alt={article.author}
                    className="author-avatar-small"
                  />
                  <span>{article.author.toUpperCase()}</span>
                </div>
                <span className="author-info">{article.date}</span>
              </div>

              <div className="article-body">
                <ReactMarkdown
                  components={{
                    p: ({ children }) => <p>{children}</p>,
                    blockquote: ({ children }) => (
                      <div className="quote-block">{children}</div>
                    ),
                    h2: ({ children }) => <h2>{children}</h2>,
                    h3: ({ children }) => <h3>{children}</h3>,
                    ul: ({ children }) => <ul>{children}</ul>,
                    ol: ({ children }) => <ol>{children}</ol>,
                    li: ({ children }) => <li>{children}</li>,
                    strong: ({ children }) => <strong>{children}</strong>,
                    em: ({ children }) => <em>{children}</em>,
                  }}
                >
                  {article.content}
                </ReactMarkdown>
              </div>

              <section className="about-author">
                <h4>About {article.author}</h4>
                <img src={article.authorAvatar} alt={article.author} />
                <p>{article.aboutAuthor || `About ${article.author}`}</p>
              </section>

              <nav className="post-navigation">
                {article.prevArticle ? (
                  <div className="nav-section prev-section">
                    <Link
                      href={`/blog/${article.prevArticle.id}`}
                      style={{ textDecoration: "none", color: "inherit" }}
                    >
                      <div className="nav-btn prev">
                        <i className="fas fa-arrow-circle-left"></i>
                        <span>Previous</span>
                      </div>
                    </Link>
                    <div className="nav-title">{article.prevArticle.title}</div>
                  </div>
                ) : (
                  <div></div>
                )}
                {article.nextArticle ? (
                  <div className="nav-section next-section">
                    <Link
                      href={`/blog/${article.nextArticle.id}`}
                      style={{ textDecoration: "none", color: "inherit" }}
                    >
                      <div className="nav-btn next">
                        <span>Next</span>
                        <i className="fas fa-arrow-circle-right"></i>
                      </div>
                    </Link>
                    <div className="nav-title">{article.nextArticle.title}</div>
                  </div>
                ) : (
                  <div></div>
                )}
              </nav>
            </article>
          </main>

          <aside className="sidebar">
            <h3>Explore more</h3>

            {exploreItems.map((item) => (
              <ExploreItem
                key={`${item.category}-${item.date}-${item.title}`}
                {...item}
              />
            ))}

            <div style={{ marginTop: "50px" }}>
              <h3 className="tour-guides-title">Tour Guides</h3>

              {tourGuides.map((guide) => (
                <TourGuideItem
                  key={`${guide.name}-${guide.location}`}
                  {...guide}
                />
              ))}
            </div>
          </aside>
        </div>
      </div>

      <div className="container">
        <section className="comments-section">
          <h3>Comments</h3>

          {comments.map((comment) => (
            <CommentItem
              key={`${comment.name}-${comment.date}`}
              {...comment}
            />
          ))}
        </section>

        <CommentForm />
      </div>
    </>
  );
}

// Generate all static paths at build time
export const getStaticPaths: GetStaticPaths = async () => {
  const articleIds = getAllArticleIds();

  const paths = articleIds.map((id) => ({
    params: { id },
  }));

  return {
    paths,
    fallback: false, // 404 for pages not generated at build time
  };
};

// Fetch article data at build time
export const getStaticProps: GetStaticProps = async ({ params }) => {
  const id = params?.id as string;
  const article = getArticleById(id);

  if (!article) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      article,
    },
  };
};
