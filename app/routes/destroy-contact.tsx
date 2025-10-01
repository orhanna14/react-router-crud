import { deleteContact, getContact } from "../data";
import type { Route } from "./+types/destroy-contact";
import { redirect } from "react-router";

export async function action({ params }: Route.ActionArgs) {
    const contact = await getContact(params.contactId);
    if (!contact) {
        throw new Response("Not Found", { status: 404 });
    }
    await deleteContact(contact.id);
    return redirect("/");
}

export default function DestroyContact() {
    return <p>Deleting...</p>;
}