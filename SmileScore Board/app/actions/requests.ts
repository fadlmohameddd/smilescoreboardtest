"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createRequest(formData: FormData) {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        throw new Error("Not authenticated");
    }

    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const product_id = formData.get("product_id") as string;
    const priority = formData.get("priority") as string;
    const status = "Inbox"; // Default status

    const { error } = await supabase.from("requests").insert({
        title,
        description,
        product_id,
        user_id: user.id,
        status,
        priority,
    });

    if (error) {
        console.error("Error creating request:", error);
        return { message: "Failed to create request" };
    }

    revalidatePath("/requests");
    redirect("/requests");
}

export async function updateRequestStatus(id: string, status: string) {
    const supabase = createClient();
    const { error } = await supabase.from("requests").update({ status }).eq("id", id);
    if (error) throw error;
    revalidatePath("/requests");
    revalidatePath(`/requests/${id}`);
}

export async function updateRequestPriority(id: string, priority: string) {
    const supabase = createClient();
    const { error } = await supabase.from("requests").update({ priority }).eq("id", id);
    if (error) throw error;
    revalidatePath("/requests");
    revalidatePath(`/requests/${id}`);
}

export async function deleteRequest(id: string) {
    const supabase = createClient();
    const { error } = await supabase.from("requests").delete().eq("id", id);
    if (error) throw error;
    revalidatePath("/requests");
    redirect("/requests");
}
