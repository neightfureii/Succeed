import { Trash } from "lucide-react";

interface DeleteButtonProps {
    onDeleteButtonClick?: () => void;
    deleteButtonText?: string;
}

const DeleteButton = ({ onDeleteButtonClick, deleteButtonText }: DeleteButtonProps) => {
  return (
    <button
      type="button"
      className="inline-flex items-center gap-2 rounded-lg bg-delete-bg px-5 py-3 text-sm font-semibold text-white transition hover:brightness-95 cursor-pointer"
      onClick={onDeleteButtonClick}
    >
      <Trash aria-hidden="true" className="size-3.5" />
      {deleteButtonText || "Delete"}
    </button>
  );
};

export default DeleteButton;
