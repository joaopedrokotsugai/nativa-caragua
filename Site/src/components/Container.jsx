
function Container({ children, className = "" }) {
  return (
    <div
      className={`box-border mx-auto w-full min-w-0 max-w-7xl px-5 sm:px-8 lg:px-16 ${className}`}
    >
      {children}
    </div>
  );
}

export default Container;
