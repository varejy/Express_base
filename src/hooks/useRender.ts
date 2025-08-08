import { isUndefined } from "lodash";
import { useState, useCallback } from "react";

export default function useRender() {
  const [, render] = useState<object>();

  return useCallback((immediately: boolean = false) => {
    if (immediately)
      return render((value) => isUndefined(value) ? {} : undefined)
    
    process.nextTick(() => render((value) => isUndefined(value) ? {} : undefined))
  }, [render]);
}
