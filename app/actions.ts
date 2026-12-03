"use server";

import { neon } from "@neondatabase/serverless";
import { revalidatePath } from "next/cache";

const sql = neon(process.env.DATABASE_URL!);

export async function addAcronym(formData: FormData) {
    const acronym = (formData.get("acronym") as string)?.trim();
    const expansion = (formData.get("expansion") as string)?.trim();
    const category = (formData.get("category") as string)?.trim() || "Computing";
    const year = Number(formData.get("year")) || new Date().getFullYear();
    const description = (formData.get("description") as string)?.trim();

    if (!acronym || !expansion || !description) {
        return { error: "Please fill out all required fields." };
    }

    // Check if the expansion contains the acronym itself (direct recursion)
    const isDirect = expansion.toLowerCase().includes(acronym.toLowerCase());

    if (!isDirect) {
        return {
            error: `Not recursive: "${expansion}" must contain "${acronym}" in its definition.`,
        };
    }

    try {
        await sql`
      insert into acronyms (acronym, expansion, recursive_token, type, category, year, description)
      values (${acronym}, ${expansion}, ${acronym}, 'direct', ${category}, ${year}, ${description})
    `;

        // Tell Next.js to refresh the homepage data immediately
        revalidatePath("/");
        return { success: true };
    } catch (err: unknown) {
        const message = err instanceof Error ? err.message : "";
        if (message.includes("unique")) {
            return { error: `"${acronym}" is already in the dictionary.` };
        }
        return { error: "Failed to save acronym. Please try again." };
    }
}
