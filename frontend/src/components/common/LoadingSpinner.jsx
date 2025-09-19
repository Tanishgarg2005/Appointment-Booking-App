const LoadingSpinner = () => {
    return (
        <div className="flex flex-col items-center justify-center gap-2">
            <div className="w-8 h-8 border-4 border-gray-300 border-t-[#111827] rounded-full animate-spin"></div>
            <p className="text-gray-600">Loading...</p>
        </div>
    );
};

export default LoadingSpinner;
