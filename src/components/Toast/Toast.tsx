type ToastProps = {
  message: string;
  type: "success" | "error";
  onClose: () => void;
};

const Toast = ({ message, type, onClose }: ToastProps) => {
  return (
    <div
      className={`fixed top-6 right-6 z-50 px-4 py-2 rounded-xl shadow-lg text-white ${
        type === "success" ? "bg-green-600" : "bg-red-600"
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm">{message}</span>
        <button
          onClick={onClose}
          className="text-lg font-bold leading-none hover:opacity-80"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default Toast;
