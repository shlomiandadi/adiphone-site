'use client';

import Link from 'next/link';

const technologies = [
  { name: 'React', iconId: 'react', color: 'text-blue-500' },
  { name: 'Next.js', iconId: 'nextjs', color: 'text-gray-900 dark:text-white' },
  { name: 'TypeScript', iconId: 'typescript', color: 'text-blue-600' },
  { name: 'Node.js', iconId: 'nodejs', color: 'text-green-600' },
  { name: 'Python', iconId: 'python', color: 'text-yellow-600' },
  { name: 'PHP', iconId: 'php', color: 'text-purple-600' },
  { name: 'Java', iconId: 'java', color: 'text-red-600' },
  { name: 'Angular', iconId: 'angular', color: 'text-red-500' },
  { name: 'Vue.js', iconId: 'vuejs', color: 'text-emerald-500' },
  { name: 'Laravel', iconId: 'laravel', color: 'text-red-500' },
  { name: 'WordPress', iconId: 'wordpress', color: 'text-blue-500' },
  { name: 'Docker', iconId: 'docker', color: 'text-blue-500' },
  { name: 'MongoDB', iconId: 'mongodb', color: 'text-green-500' },
  { name: 'PostgreSQL', iconId: 'postgresql', color: 'text-blue-400' },
  { name: 'MySQL', iconId: 'mysql', color: 'text-blue-600' },
  { name: 'Django', iconId: 'django', color: 'text-green-800' },
  { name: 'Spring', iconId: 'spring', color: 'text-green-500' },
  { name: 'NestJS', iconId: 'nestjs', color: 'text-red-600' },
];

export default function Technologies() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 dark:text-white">הטכנולוגיות שלנו</h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            אנחנו עובדים עם מגוון רחב של טכנולוגיות מתקדמות כדי להתאים את הפתרון המושלם עבור העסק שלך, כולל{' '}
            <Link href="/services/chatgpt-business-hub" className="font-semibold text-blue-700 underline dark:text-blue-400">
              נוכחות העסק ב-ChatGPT
            </Link>
            .
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8" data-reveal-stagger>
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="flex flex-col items-center justify-center p-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
            >
              <svg
                className={`w-12 h-12 ${tech.color} mb-3 transition-transform duration-300 group-hover:scale-110`}
                aria-hidden="true"
              >
                <use href={`/images/tech-sprite.svg#${tech.iconId}`} />
              </svg>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
