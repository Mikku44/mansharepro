import type { Route } from "./+types/admin.posts.delete.$slug";
import { redirect } from "react-router";
import { deletePost } from "~/blog/lib";

export async function action({ params }: Route.ActionArgs) {
  if (!params.slug) {
    throw new Response("Invalid post", { status: 400 });
  }

  await deletePost(params.slug);

  return redirect("/admin/posts");
}
