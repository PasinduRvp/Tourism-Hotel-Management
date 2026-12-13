const CharCount = ({ value, max }: { value?: string; max: number }) => {
  const length = value?.length ?? 0;
  return (
    <p className={`mt-1 text-right text-xs ${length >= max ? "text-red-600" : "text-gray-500"}`} aria-live="polite">
      {length.toLocaleString()} / {max.toLocaleString()}
    </p>
  );
};

export default CharCount;
