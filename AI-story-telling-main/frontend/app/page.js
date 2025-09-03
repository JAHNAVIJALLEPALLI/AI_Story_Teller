'use client';

import { useState, useEffect, createContext, useContext } from 'react';
import Head from 'next/head';

const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <ThemeContext.Provider value={{ isDark, setIsDark }}>
      {children}
    </ThemeContext.Provider>
  );
}

function ThemeToggle() {
  const { isDark, setIsDark } = useContext(ThemeContext);

  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 transition hover:bg-gray-300 dark:hover:bg-gray-600"
      aria-label="Toggle theme"
    >
      {isDark ? '🌞 Light' : '🌙 Dark'}
    </button>
  );
}

function Spinner() {
  return (
    <div className="flex justify-center items-center">
      <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-purple-700 dark:border-purple-300"></div>
    </div>
  );
}

export default function Home() {
  const [ageGroup, setAgeGroup] = useState('');
  const [genre, setGenre] = useState('');
  const [customGenre, setCustomGenre] = useState('');
  const [storyLength, setStoryLength] = useState('short');
  const [story, setStory] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!ageGroup) {
      setError('Please select an age group.');
      return;
    }
    setLoading(true);
    setStory('');
    setError('');
    try {
      const res = await fetch('http://localhost:8000/api/generate-story/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          age_group: ageGroup,
          genre: customGenre || genre,
          story_length: storyLength,
        }),
      });
      const data = await res.json();
      setLoading(false);
      if (data.story) setStory(data.story);
      else setError(data.error || 'Something went wrong.');
    } catch (err) {
      setLoading(false);
      setError('Failed to connect to backend.');
    }
  };

  const handleReset = () => {
    setAgeGroup('');
    setGenre('');
    setCustomGenre('');
    setStoryLength('short');
    setStory('');
    setError('');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My AI-Generated Story',
        text: story,
        url: window.location.href,
      }).catch((err) => console.error('Share failed:', err));
    } else {
      navigator.clipboard.writeText(story);
      alert('Story copied to clipboard!');
    }
  };

  const handleReadAloud = () => {
    if ('speechSynthesis' in window) {
      const msg = new SpeechSynthesisUtterance(story);
      msg.lang = 'en-US';
      msg.pitch = 1;
      msg.rate = 1;
      window.speechSynthesis.speak(msg);
    } else {
      setError('Text-to-speech is not supported in this browser.');
    }
  };

  return (
    <ThemeProvider>
      <Head>
        <title>AI Storytelling for Kids</title>
        <meta name="description" content="Generate fun stories for kids with AI!" />
      </Head>
      <div className="min-h-screen flex flex-col items-center justify-center p-4 transition-colors bg-gradient-to-br from-pink-100 via-purple-100 to-yellow-100 dark:bg-gradient-to-br dark:from-gray-900 dark:via-gray-800 dark:to-gray-700">
        <div className="w-full max-w-lg bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mt-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-extrabold text-purple-700 dark:text-purple-300 text-center">
              🌈 AI Storytelling for Kids
            </h1>
            <ThemeToggle />
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <label className="font-semibold text-purple-700 dark:text-purple-300">
              Select Age Group:
              <select
                className="block w-full mt-1 p-3 rounded border dark:bg-gray-700 dark:text-white dark:border-gray-600 focus:ring-2 focus:ring-purple-500"
                value={ageGroup}
                onChange={(e) => setAgeGroup(e.target.value)}
                required
              >
                <option value="">Choose...</option>
                <option value="5–7 years (Early Childhood)">5–7 years — Early Childhood</option>
                <option value="8–10 years (Middle Childhood)">8–10 years — Middle Childhood</option>
                <option value="11–12 years (Pre-Teen)">11–12 years — Pre-Teen</option>
                <option value="13–17 years (Teen)">13–17 years — Teen</option>
                <option value="18+ (Adult)">18+ — Adult</option>
              </select>
            </label>
            <label className="font-semibold text-purple-700 dark:text-purple-300">
              Choose Genre:
              <select
                className="block w-full mt-1 p-3 rounded border dark:bg-gray-700 dark:text-white dark:border-gray-600 focus:ring-2 focus:ring-purple-500"
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
              >
                <option value="">Choose...</option>
                <option value="Fantasy">Fantasy</option>
                <option value="Adventure">Adventure</option>
                <option value="Friendship">Friendship</option>
                <option value="Animal">Animal</option>
                <option value="Science Fiction">Science Fiction</option>
              </select>
            </label>
            <label className="font-semibold text-purple-700 dark:text-purple-300">
              Or Type Your Own Genre:
              <input
                className="block w-full mt-1 p-3 rounded border dark:bg-gray-700 dark:text-white dark:border-gray-600 focus:ring-2 focus:ring-purple-500"
                type="text"
                value={customGenre}
                onChange={(e) => setCustomGenre(e.target.value)}
                placeholder="Custom Genre (e.g., Mystery, Superhero)"
              />
            </label>
            <label className="font-semibold text-purple-700 dark:text-purple-300">
              Story Length:
              <select
                className="block w-full mt-1 p-3 rounded border dark:bg-gray-700 dark:text-white dark:border-gray-600 focus:ring-2 focus:ring-purple-500"
                value={storyLength}
                onChange={(e) => setStoryLength(e.target.value)}
              >
                <option value="short">Short (~200 words)</option>
                <option value="medium">Medium (~500 words)</option>
                <option value="long">Long (~1000 words)</option>
              </select>
            </label>
            <div className="flex gap-4">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-yellow-300 to-pink-300 dark:from-yellow-400 dark:to-pink-400 hover:from-yellow-400 hover:to-pink-400 dark:hover:from-yellow-500 dark:hover:to-pink-500 text-purple-900 font-bold py-3 px-4 rounded-xl transition disabled:opacity-50"
                disabled={loading}
              >
                {loading ? <Spinner /> : '✨ Generate Story ✨'}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="flex-1 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500 text-purple-900 dark:text-purple-300 font-bold py-3 px-4 rounded-xl transition"
              >
                🔄 Reset
              </button>
            </div>
          </form>
          {error && (
            <div className="mt-6 text-red-600 dark:text-red-400 text-center font-semibold animate-pulse">
              {error}
            </div>
          )}
          {story && (
            <div className="story-box bg-yellow-50 dark:bg-gray-700 border-2 border-dashed border-yellow-400 dark:border-yellow-300 rounded-xl p-6 mt-8 text-purple-900 dark:text-purple-100">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Your Story</h2>
                <div className="flex gap-2">
                  <button
                    onClick={handleReadAloud}
                    className="bg-purple-700 dark:bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-800 dark:hover:bg-purple-500 transition"
                  >
                    🔊 Read Aloud
                  </button>
                  <button
                    onClick={handleShare}
                    className="bg-green-700 dark:bg-green-600 text-white px-4 py-2 rounded hover:bg-green-800 dark:hover:bg-green-500 transition"
                  >
                    📤 Share
                  </button>
                </div>
              </div>
              <p className="mb-4 whitespace-pre-line">{story}</p>
            </div>
          )}
        </div>
        <footer className="mt-8 text-gray-500 dark:text-gray-400 text-sm">
          Made with <span className="text-pink-400 dark:text-pink-300">♥</span> using Next.js & Django
        </footer>
      </div>
    </ThemeProvider>
  );
}