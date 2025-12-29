"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createProduct(formData: FormData) {
    const supabase = createClient();

    const name = formData.get("name") as string;
    const slug = formData.get("slug") as string;
    const description = formData.get("description") as string;

    const { error } = await supabase.from("products").insert({
        name,
        slug,
        description,
        active: true,
    });

    if (error) {
        console.error("Error creating product:", error);
        return { message: "Failed to create product" };
    }

    revalidatePath("/products");
    redirect("/products");
}
