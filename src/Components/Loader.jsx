export default function Loader() {
  return (
    <div className="flex justify-center items-center mt-6">
      <div className="relative">
        {/* Outer rotating ring */}
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-300 border-t-blue-500"></div>
        {/* Inner small dot for focus */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-3 w-3 bg-blue-500 rounded-full"></div>
      </div>
    </div>
  );
}
