import AddButton from "./AddButton";

interface PageHeaderProps {
  tag: string;
  title: string;
  subtitle: string;
  isAddButtonVisible?: boolean;
  addButtonText?: string;
  onAddButtonClick?: () => void;
}

const PageHeader = ({
  tag,
  title,
  subtitle,
  isAddButtonVisible,
  addButtonText,
  onAddButtonClick,
}: PageHeaderProps) => {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted">
          {tag}
        </p>
        <h1 className="mt-1 text-3xl font-semibold sm:text-4xl">{title}</h1>
        <p className="mt-1 text-sm text-muted">{subtitle}</p>
      </div>
      {isAddButtonVisible && addButtonText && (
        <AddButton
          addButtonText={addButtonText}
          onAddButtonClick={onAddButtonClick}
        />
      )}
    </header>
  );
};

export default PageHeader;
