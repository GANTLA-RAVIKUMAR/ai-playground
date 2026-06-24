type Props = {
  text: string;
};

export default function ChatBubble({ text }: Props) {
  return (
    <div className="bg-blue-600 text-white rounded-lg p-4 max-w-xs">
      {text}
    </div>
  );
}
