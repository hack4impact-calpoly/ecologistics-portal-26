import { verifyAdmin } from "@/lib/admin";
import { ErrorResponse } from "@/lib/error";
import { createErrorResponse, createSuccessResponse } from "@/lib/response";
import { User, clerkClient, currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export type GetUsersResponse = User[];

export async function GET(): Promise<NextResponse<GetUsersResponse | ErrorResponse>> {
  // Verify that the request user is an admin
  const user = await currentUser();
  if (!verifyAdmin(user)) {
    return createErrorResponse(null, "Unauthorized", 401);
  }
  try {
    const client = await clerkClient();
    const allUsers: User[] = [];
    let users: User[];
    while (
      (users = (
        await client.users.getUserList({
          limit: 500,
          offset: allUsers.length,
        })
      ).data).length > 0
    ) {
      allUsers.push(...users);
    }
    return createSuccessResponse(allUsers, 200);
  } catch (error) {
    return createErrorResponse(error, "Error fetching users", 404);
  }
}
