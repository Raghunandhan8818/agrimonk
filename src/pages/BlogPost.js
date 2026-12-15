import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';
import RevealSection from '../components/RevealSection';
import { getBlogPostBySlug, blogPosts } from '../data/blogPosts';

function Block({ block, index }) {
  if (block.h3) {
    return (
      <h2 key={index} className="text-2xl font-extrabold mt-10 mb-4">
        {block.h3}
      </h2>
    );
  }

  if (block.ul) {
    return (
      <ul key={index} className="list-disc list-outside pl-5 space-y-2 mb-5 text-gray-600 leading-relaxed">
        {block.ul.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    );
  }

  return (
    <p
      key={index}
      className={
        block.emphasis
          ? 'font-semibold text-primary leading-relaxed mb-5'
          : 'text-gray-600 leading-relaxed mb-5'
      }
    >
      {block.p}
    </p>
  );
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return <Navigate to="/#blog" replace />;
  }

  const otherPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <Navbar />

      <main className="bg-page-bg pt-24 sm:pt-36">
        <RevealSection className="max-w-3xl mx-auto px-6 py-12">
          <Link
            to="/#blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary mb-6"
          >
            <ArrowLeft size={16} />
            Back to Cool Agriculture
          </Link>

          <p className="text-accent text-xs font-semibold uppercase tracking-wide mb-2">
            {post.category} &middot; {post.date}
          </p>
          <h1 className="text-3xl lg:text-4xl font-extrabold leading-tight mb-6">{post.title}</h1>
          <p className="text-gray-500 font-medium mb-8">By Monish Gowda | Founder, Agri Monk India</p>

          <img
            src={post.image}
            alt={post.title}
            className="w-full h-64 sm:h-80 object-cover rounded-3xl shadow mb-10"
          />

          <article>
            {post.content.map((block, index) => (
              <Block block={block} index={index} key={index} />
            ))}
          </article>
        </RevealSection>

        <RevealSection className="bg-founder-bg py-16">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-2xl font-extrabold text-white mb-8">More from Cool Agriculture</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {otherPosts.map((p) => (
                <Link
                  key={p.slug}
                  to={`/blog/${p.slug}`}
                  className="bg-white/10 rounded-2xl overflow-hidden transition-transform hover:-translate-y-1"
                >
                  <img src={p.image} alt={p.title} className="w-full h-32 object-cover" />
                  <div className="p-4">
                    <p className="text-accent text-xs font-semibold mb-1">{p.category}</p>
                    <h3 className="text-white font-semibold text-sm leading-snug">{p.title}</h3>
                  </div>
                </Link>
              ))}
            </div>

            <div className="text-center mt-10">
              <Button as="link" to="/#contact" variant="primary">
                Talk to Agri Monk India
              </Button>
            </div>
          </div>
        </RevealSection>
      </main>

      <Footer />
    </>
  );
}
