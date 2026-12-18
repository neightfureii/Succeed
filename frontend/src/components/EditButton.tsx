import { Pen } from "lucide-react";

interface EditButtonProps {
    onEditButtonClick?: () => void;
    editButtonText?: string;
}

const EditButton = ({ onEditButtonClick, editButtonText }: EditButtonProps) => {
  return (
    <button
      type="button"
      className="inline-flex items-center gap-2 rounded-lg bg-edit-bg px-5 py-3 text-sm font-semibold text-white transition hover:brightness-95 cursor-pointer"
      onClick={onEditButtonClick}
    >
      <Pen aria-hidden="true" className="size-3.5" />
      {editButtonText || "Edit"}
    </button>
  );
};

export default EditButton;
