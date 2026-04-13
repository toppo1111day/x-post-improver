type LoadingStateProps = {
  text?: string;
};

export function LoadingState({ text = "Loading..." }: LoadingStateProps) {
  return (
    <div className="flex items-center gap-2 text-sm text-gray-600" role="status" aria-live="polite">
      <span className="inline-block size-3 animate-pulse rounded-full bg-gray-500" />
      <span>{text}</span>
    </div>
  );
}
