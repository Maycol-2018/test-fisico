import "react-quill/dist/quill.snow.css";
import ReactQuill from "react-quill";

interface PreviewProps {
  value: string;
}

export const Preview = ({ value }: PreviewProps) => {
  return (
    <div className="bg-transparent">
      <ReactQuill theme="bubble" value={value} readOnly />
    </div>
  );
};