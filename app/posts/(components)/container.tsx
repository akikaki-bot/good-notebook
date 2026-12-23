export function Container({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center text-start gap-4 no-scrollbar w-full h-auto lg:h-screen overflow-y-auto overflow-x-hidden">
      {children}
    </div>
  );
}
