import { ArrowRight } from "lucide-react";

type BlogCardProps = {
  category: string;
  title: string;
  description: string;
  delay?: number;
};

export default function BlogCard({ category, title, description }: BlogCardProps) {
  return (
    <article
      className="group flex min-h-[310px] flex-col rounded-2xl border border-black/10 bg-white p-8 shadow-sm hover:shadow-premium"
    >
      <span className="w-fit rounded-full bg-brand px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white">
        {category}
      </span>
      <h3 className="mt-8 text-2xl font-bold leading-snug text-black">{title}</h3>
      <p className="mt-4 line-clamp-2 text-sm leading-7 text-secondary">{description}</p>
      <a
        href="#"
        className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold text-brand"
      >
        Read More
        <ArrowRight className="h-4 w-4" />
      </a>
    </article>
  );
}
