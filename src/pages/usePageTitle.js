import { useEffect } from "react";

const SITE_NAME = "LangLocalHub";

// Sets the browser tab's title. Without a page name, it shows only the site name.
export function usePageTitle(pageName) {
  useEffect(() => {
    document.title = pageName ? `${pageName} | ${SITE_NAME}` : SITE_NAME;
  }, [pageName]);
}
