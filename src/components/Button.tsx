type Props = {
  text: string;
};

export default function Button({ text }: Props) {
  return (
    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:scale-105 transition">
      {text}
    </button>
  );
}
