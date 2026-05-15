type AnimatedSectionProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

export default function AnimatedSection({
  children,
  className = ""
}: AnimatedSectionProps) {
  return <section className={className}>{children}</section>;
}
