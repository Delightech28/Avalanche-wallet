export default function ThemeScript() {
  const code = `(() => {
    try {
      const key = 'theme';
      const saved = localStorage.getItem(key);
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const enableDark = saved ? saved === 'dark' : prefersDark;
      const root = document.documentElement;
      if (enableDark) root.classList.add('dark'); else root.classList.remove('dark');
    } catch {}
  })();`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}


