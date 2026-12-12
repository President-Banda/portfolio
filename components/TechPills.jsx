export default function TechPills({ tags }) {
  if (!tags?.length) return null;

  return (
    <ul className="flex flex-wrap gap-1" aria-label="Technologies">
      {tags.map(tag => (
        <li key={tag} className="tech-pill text-xs bg-sakura text-gray-800 px-2 py-0.5 rounded-full">
          {tag}
        </li>
      ))}
    </ul>
  );
}
