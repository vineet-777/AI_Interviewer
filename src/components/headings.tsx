interface HeadingsProps {
  title: string;
  description?: string;
  isSubHeading?: boolean;
}

export const Headings = ({ title, description, isSubHeading = false }: HeadingsProps) => {
  return (
    <div className="space-y-1">
      <h1 className={isSubHeading ? "text-xl font-semibold text-white" : "text-2xl font-bold text-white"}>
        {title}
      </h1>
      {description && <p className="text-muted-foreground text-sm">{description}</p>}
    </div>
  );
};
