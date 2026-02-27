import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export async function checkAdminRole() {
    const user = await currentUser();

    if (!user) {
        redirect('/');
    }

    // Check if the user has the 'admin' role in their public metadata
    const role = user.publicMetadata?.role;

    if (role !== 'admin') {
        redirect('/');
    }
}
