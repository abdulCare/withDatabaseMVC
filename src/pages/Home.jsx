import { useEffect, useMemo, useRef, useState } from "react";
import Header from "../components/Header";
import Layout from "../components/Layout";
import PostsList from "../components/PostsList";
import Sidebar from "../components/Sidebar";
import FooterPager from "../components/FooterPager";
import { getPosts } from "../services/api";
import useBlogShellData from "../hooks/useBlogShellData";

export default function Home() {
  const [activeTag, setActiveTag] = useState(null);
  const [page, setPage] = useState(1);
  const defaultAppliedRef = useRef(false);
  const { profile, tags, popularPosts, settings, loading: shellLoading, error: shellError } = useBlogShellData();
  const perPage = settings?.postsPerPage ?? 2;
  const [postsData, setPostsData] = useState([]);
  const [postsLoading, setPostsLoading] = useState(true);
  const [postsError, setPostsError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function loadPosts() {
      try {
        const data = await getPosts();
        if (!isMounted) return;
        setPostsData(data);
        setPostsError(null);
      } catch (err) {
        if (!isMounted) return;
        setPostsError(err.message || "Failed to load posts");
      } finally {
        if (isMounted) {
          setPostsLoading(false);
        }
      }
    }

    loadPosts();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (settings && !defaultAppliedRef.current) {
      setActiveTag(settings.defaultTag ?? null);
      defaultAppliedRef.current = true;
    }
  }, [settings]);

  const filteredPosts = useMemo(() => {
    if (!activeTag) return postsData;
    return postsData.filter((post) => Array.isArray(post.tags) && post.tags.includes(activeTag));
  }, [activeTag, postsData]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / perPage));
  const pagedPosts = filteredPosts.slice((page - 1) * perPage, page * perPage);

  const handleTagSelect = (tag) => {
    setActiveTag(tag);
    setPage(1);
  };

  const loading = shellLoading || postsLoading;
  const error = shellError || postsError;

  if (loading) {
    return <div className="page-state">Loading blog…</div>;
  }

  if (error) {
    return (
      <div className="page-state page-state--error">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <>
      <Header profile={profile} />
      <Layout
        left={<PostsList posts={pagedPosts} />}
        right={
          <Sidebar
            profile={profile}
            popularPosts={popularPosts}
            tags={tags}
            activeTag={activeTag}
            onTagSelect={(tag) => handleTagSelect(tag === activeTag ? null : tag)}
          />
        }
      />
      <FooterPager
        page={page}
        totalPages={totalPages}
        onPrev={() => setPage((p) => Math.max(1, p - 1))}
        onNext={() => setPage((p) => Math.min(totalPages, p + 1))}
      />
    </>
  );
}
