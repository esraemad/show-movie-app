import { useEffect } from "react";

function useKey(key, action) {
  useEffect(() => {
    function callback(event) {
      if (event.code === key) {
        action();
      }
    }
    document.addEventListener("keydown", callback);

    return () => {
      document.removeEventListener("keydown", callback);
    };
  }, [key, action]);
  return <div>useKey</div>;
}

export default useKey;
