import "./Loading.css";

interface LoadingProps {
  message?: string;
}

function Loading({ message = "Carregando..." }: LoadingProps) {
  return (
    <div className="loading-container" role="status" aria-live="polite">
      <div className="loading-spinner" />
      <p>{message}</p>
    </div>
  );
}

export default Loading;