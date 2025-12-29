"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createChangelog(formData: FormData) {
    const supabase = createClient();

    const title = formData.get("title") as string;
    const summary = formData.get("summary") as string;
    const product_id = formData.get("product_id") as string;
    const visibility = formData.get("visibility") as string;
    const release_date = formData.get("release_date") as string || new Date().toISOString();

    const { error } = await supabase.from("changelogs").insert({
        title,
        summary,
        product_id,
        visibility,
        release_date
    });

    if (error) {
        console.error("Error creating changelog:", error);
        return { message: "Failed to create changelog" };
    }

    revalidatePath("/changelog");
    redirect("/changelog");
}
