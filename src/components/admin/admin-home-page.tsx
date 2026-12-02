"use client";

import AdminTable from "@/components/admin/admin-table/admin-table";
import { useUser } from "@clerk/nextjs";
import FullscreenSpinner from "../fullscreen-spinner";
import Redirect from "../redirect";

export default function AdminHomePage() {
  const { isLoaded, isSignedIn, user } = useUser();

  if (!isLoaded) {
    return <FullscreenSpinner />;
  }
  if (!isSignedIn) {
    return <Redirect to="/sign-in" />;
  }
  if (!user?.publicMetadata?.admin) {
    return <Redirect to="/" />;
  }

  return (
    <main className="px-14 py-12 overflow-y-auto w-full">
      <div className="flex items-center justify-between">
        <div className="flex gap-x-6 items-center">
          <h1 className="font-bold text-2xl">Reimbursement/Payment Requests</h1>
        </div>
      </div>
      <AdminTable />
    </main>
  );
}
