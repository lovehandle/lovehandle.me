import { useEffect } from 'react';
import me from './me.jpg';

const LINES = [
  ['MY', 'NAME', 'IS'],
  ['RON', 'VON', 'CROSLER'],
  ['I', 'LIVE', 'IN'],
  ['BROOKLYN,', 'NY'],
];

const LINKS = [
  { name: 'das octocat', href: 'https://github.com/lovehandle' },
  { name: 'das bookshelf', href: 'https://goodreads.com/lovehandle' },
  { name: 'das kino', href: 'https://letterboxd.com/lovehandle/' },
  {
    name: 'das zuckerburg',
    href: '#',
    onClick: (e) => {
      e.preventDefault();
      alert('yeah, right! lolol');
    },
  },
  { name: 'das pubsomething', href: '/pub.asc' },
];

const MAX_SIZE = 120;

function useShrinkingBackground() {
  useEffect(() => {
    const { style } = document.body;
    let size = MAX_SIZE;
    style.backgroundImage = `url("${me}")`;

    const id = setInterval(() => {
      style.backgroundSize = `${size}px`;
      size = size <= 1 ? MAX_SIZE : size - 1;
    }, 200);

    return () => {
      clearInterval(id);
      style.backgroundImage = '';
      style.backgroundSize = '';
    };
  }, []);
}

export default function App() {
  useShrinkingBackground();

  return (
    <main className="container">
      <div className="write-here">
        {LINES.map((words) => (
          <p className="paragraph" key={words.join(' ')}>
            {words.map((word) => (
              <span className="word" key={word}>
                {word}
              </span>
            ))}
          </p>
        ))}
      </div>
      <ul className="links">
        {LINKS.map(({ name, href, onClick }) => (
          <li key={name}>
            <a href={href} onClick={onClick} className="bg-yellow">
              {name}
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
