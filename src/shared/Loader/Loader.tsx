import {Spinner} from "@heroui/react";

export function Loader() {
  return (
    <div className="flex items-center gap-8 justify-center min-h-screen">
     
      <div className="flex flex-col items-center gap-2">
        <Spinner />
        <span className="text-xs text-muted">Loading</span>
      </div>
      
    </div>
  );
}