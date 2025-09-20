export default function Error({ message }) {
  return (
    <div className="flex justify-center mt-4">
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg max-w-md w-full shadow-md">
        <strong className="font-semibold">Oops! </strong>
        <span className="block sm:inline">{message}</span>
      </div>
    </div>
  );
}
