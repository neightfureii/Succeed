import { Plus } from "lucide-react";

interface AddButtonProps {
    onAddButtonClick?: () => void;
    addButtonText?: string;
}

const AddButton = ({ onAddButtonClick, addButtonText }: AddButtonProps) => {
  return (
    <button
      type="button"
      className="inline-flex items-center gap-2 rounded-lg bg-main-hover px-5 py-3 text-sm font-semibold text-ink transition hover:brightness-95 cursor-pointer"
      onClick={onAddButtonClick}
    >
      <Plus aria-hidden="true" className="size-3.5" />
      {addButtonText || "Add"}
    </button>
  );
};

export default AddButton;
