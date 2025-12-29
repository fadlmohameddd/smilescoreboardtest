"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createDoc(formData: FormData) {
    const supabase = createClient();

    const title = formData.get("title") as string;
    const slug = formData.get("slug") as string;
    const content = formData.get("content") as string;
    const category = formData.get("category") as string;
    const visibility = formData.get("visibility") as string;
    const product_id = formData.get("product_id") as string || null;

    const { error } = await supabase.from("docs").insert({
        title,
        slug,
        content,
        category,
        visibility,
        product_id
    });

    if (error) {
        console.error("Error creating doc:", error);
        return { message: "Failed to create doc" };
    }

    revalidatePath("/docs");
    redirect(`/docs/${slug}`);
}

export async function updateDoc(id: string, formData: FormData) {
    const supabase = createClient();

    const title = formData.get("title") as string;
    const content = formData.get("content") as string;
    const category = formData.get("category") as string;
    const visibility = formData.get("visibility") as string;

    const { error } = await supabase.from("docs").update({
        title,
        content,
        category,
        visibility
    }).eq("id", id);

    if (error) throw error;

    revalidatePath("/docs");
    // We assume slug doesn't change for simplicity, or we would need to handle redirect
}

export async function deleteDoc(id: string) {
    const supabase = createClient();
    const { error } = await supabase.from("docs").delete().eq("id", id);
    if (error) throw error;
    revalidatePath("/docs");
    redirect("/docs");
}
