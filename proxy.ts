import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // /admin nằm ngoài phần đa ngôn ngữ nên không đi qua middleware của next-intl.
  matcher: "/((?!api|trpc|_next|_vercel|admin(?:/|$)|.*\\..*).*)",
};
