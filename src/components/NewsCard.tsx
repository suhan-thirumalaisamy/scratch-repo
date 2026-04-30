interface NewsCardProps {
  title: string;
  description: string;
  image: string;
  url: string;
  source: string;
  publishedAt: string;
}

export default function NewsCard({
  title,
  description,
  image,
  url,
  source,
  publishedAt,
}: NewsCardProps) {
  const date = new Date(publishedAt).toLocaleDateString();

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-md transition-shadow hover:shadow-lg">
      {image && (
        <img
          src={image}
          alt={title}
          className="h-48 w-full object-cover"
        />
      )}
      <div className="p-4">
        <p className="text-xs font-semibold text-gray-500 uppercase">{source}</p>
        <h3 className="mt-2 line-clamp-2 text-lg font-bold text-gray-900">
          {title}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm text-gray-600">
          {description}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs text-gray-500">{date}</span>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-blue-600 hover:text-blue-800"
          >
            Read More →
          </a>
        </div>
      </div>
    </div>
  );
}
