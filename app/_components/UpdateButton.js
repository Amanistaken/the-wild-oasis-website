"use client";

import { useFormStatus } from "react-dom";

export default function UpdateButton() {
  const { pending } = useFormStatus();

  return (
    <button
      disabled={pending}
      className="bg-accent-500 px-8 py-4 font-semibold disabled:bg-gray-500"
    >
      {pending ? "Updating..." : "Update reservation"}
    </button>
  );
}
