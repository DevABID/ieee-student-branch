import { defineMiddleware } from "astro:middleware";
import { createClient } from "./lib/supabase";

export const onRequest = defineMiddleware(
  async (context, next) => {

    const supabase = createClient({
      request: context.request,
      cookies: context.cookies,
    });

    const {
      data: { user },
    } = await supabase.auth.getUser();

    /*
     * Protect /admin
     */
    if (
      context.url.pathname.startsWith("/admin") &&
      context.url.pathname !== "/admin/login"
    ) {
      if (!user) {
        return context.redirect("/admin/login");
      }
    }

    return next();
  }
);